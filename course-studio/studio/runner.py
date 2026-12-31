"""The part that never stops: picks the next lesson, makes the video, waits, repeats."""
import logging
import shutil
import threading
import time
from collections import deque

from . import produce as producer
from . import voice, youtube
from .catalog import episodes
from .recorder import CourseChanged, SiteUnavailable
from .store import Store

log = logging.getLogger("studio")
MAX_ATTEMPTS = 3
MIN_FREE_BYTES = 2 << 30


class Runner:
    def __init__(self, settings, produce=producer.produce, open_voice=voice.open_voice, upload=youtube.upload):
        self.settings, self._produce, self._open_voice, self._upload = settings, produce, open_voice, upload
        self.store = Store(settings.data_dir / "studio.db")
        self.queue = episodes(settings)
        self.by_id = {episode.id: episode for episode in self.queue}
        self.requests = deque()
        self.wake, self.stopping = threading.Event(), threading.Event()
        self.now = None      # the video being made: {id, step, share}
        self.message = ""    # why nothing is being made
        self.speak = None
        self.site_failures = 0
        self._recover()

    def _recover(self):
        """Tidy up after a power cut or restart."""
        for leftover in self.settings.videos_dir.glob(".making-*"):
            shutil.rmtree(leftover, ignore_errors=True)
        for video_id, row in self.store.all().items():
            if row["status"] == "publishing":
                self.store.set(video_id, "ready", "The upload was interrupted. Check your channel before you publish this again.")

    # ------------------------------------------------------------ what to do next

    @property
    def paused(self):
        return self.store.recall("paused") == "yes"

    def pause(self, paused):
        self.store.remember("paused", "yes" if paused else "no")
        self.wake.set()

    @property
    def next_due(self):
        return float(self.store.recall("next_due", "0"))

    def next_episode(self):
        rows = self.store.all()
        return next((e for e in self.queue if e.id not in rows or rows[e.id]["status"] == "retry"), None)

    def _blocked(self):
        """The reason not to start an automatic video now, or an empty string."""
        if self.paused:
            return "Paused."
        waiting = sum(row["status"] == "ready" for row in self.store.all().values())
        if waiting >= self.settings.max_waiting:
            return f"{waiting} videos are waiting for you. Publish or discard some and recording continues."
        if not self.next_episode():
            return "Every lesson has a video. New lessons are picked up after export_catalog.js and a restart."
        if time.time() < self.next_due:
            return "Waiting for the next video."
        return ""

    def request(self, video_id):
        """Make one video now, ahead of the queue."""
        if video_id not in self.by_id:
            raise ValueError("There is no such lesson.")
        row = self.store.get(video_id)
        if row and row["status"] in ("published", "publishing"):
            raise ValueError("This video is already on YouTube.")
        if video_id not in self.requests and not (self.now and self.now["id"] == video_id):
            self.requests.append(video_id)
        self.wake.set()

    # --------------------------------------------------------------------- making

    def make(self, episode):
        """Make one video and record the outcome. Returns True when it worked."""
        def progress(step, share):
            self.now = {"id": episode.id, "step": step, "share": round(share, 3)}

        progress("Starting", 0)
        log.info("Making %s", episode.id)
        try:
            self.settings.videos_dir.mkdir(parents=True, exist_ok=True)
            if shutil.disk_usage(self.settings.videos_dir).free < MIN_FREE_BYTES:
                raise SiteUnavailable("Less than 2 GB of disk space is left.")
            self.speak = self.speak or self._open_voice(self.settings)
            self._produce(self.settings, episode, self.speak, progress)
        except SiteUnavailable as error:
            # Not the lesson's fault, so it keeps its place in the queue.
            self.site_failures += 1
            log.warning("%s: %s", episode.id, error)
            self.message = str(error)
            return False
        except CourseChanged as error:
            log.error("%s: %s", episode.id, error)
            self.store.set(episode.id, "failed", str(error))
        except Exception as error:  # one bad lesson must not stop the others
            log.exception("%s failed", episode.id)
            attempts = (self.store.get(episode.id) or {}).get("attempts", 0) + 1
            self.store.set(episode.id, "failed" if attempts >= MAX_ATTEMPTS else "retry", str(error)[:500], attempts)
        else:
            log.info("Finished %s", episode.id)
            self.store.set(episode.id, "ready")
            self.site_failures = 0
            if self.settings.publish == "auto":
                self.publish(episode.id)
            return True
        finally:
            self.now = None
        self.site_failures = 0
        return False

    def step(self):
        """Do one piece of work if any is due. Returns the seconds to wait before looking again."""
        if self.requests:
            self.make(self.by_id[self.requests.popleft()])
            return 0
        self.message = self._blocked()
        if self.message:
            return 30
        started = time.time()
        if self.make(self.next_episode()):
            self.store.remember("next_due", started + self.settings.every_hours * 3600)
        else:
            # Site down: 2, 4, 8 ... up to 60 minutes. A failed lesson: move on after 2 minutes.
            self.store.remember("next_due", time.time() + 60 * min(60, 2 ** max(1, min(self.site_failures, 6))))
        return 0

    def run(self):
        while not self.stopping.is_set():
            try:
                wait = self.step()
            except Exception:  # a full disk or a locked database can pass; keep going
                log.exception("Unexpected problem")
                wait = 60
            self.wake.wait(wait)
            self.wake.clear()

    def stop(self):
        self.stopping.set()
        self.wake.set()

    # ----------------------------------------------------------------- publishing

    def folder(self, video_id):
        return self.settings.videos_dir / video_id

    def publish(self, video_id):
        if not self.store.claim(video_id, "ready", "publishing"):
            raise ValueError("This video is not waiting to be published.")
        log.info("Publishing %s", video_id)
        try:
            youtube_id, note = self._upload(self.settings, self.folder(video_id))
        except Exception as error:
            log.exception("Could not publish %s", video_id)
            self.store.set(video_id, "ready", f"Not published: {error}"[:500])
            return False
        self.store.set(video_id, "published", note, youtube_id=youtube_id)
        return True

    def discard(self, video_id):
        if not (self.store.claim(video_id, "ready", "discarded") or self.store.claim(video_id, "failed", "discarded")):
            raise ValueError("Only a video that is waiting can be discarded.")
        shutil.rmtree(self.folder(video_id), ignore_errors=True)
