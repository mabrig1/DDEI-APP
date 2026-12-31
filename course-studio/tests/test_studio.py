"""Run from the course-studio folder:  python -m pytest tests"""
import json
import sys
import time
from dataclasses import replace
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from studio import catalog, config, music, produce, script, sound, voice, web, youtube  # noqa: E402
from studio.recorder import CourseChanged, SiteUnavailable  # noqa: E402
from studio.runner import MAX_ATTEMPTS, Runner  # noqa: E402


@pytest.fixture
def settings(tmp_path):
    return replace(config.load(tmp_path / "none.env"), data_dir=tmp_path, formats=["wide", "tall"], courses="all", publish="review",
                   max_waiting=3, every_hours=4, target_seconds=120, port=8027, voice="af_heart", presented_by="Mabrig Research System", promos=True)


def quiet_voice(text):
    return np.full(int(voice.RATE * max(0.5, len(text) / 15)), 0.1, dtype=np.float32)


def fake_produce(settings, episode, speak, progress):
    folder = settings.videos_dir / episode.id
    folder.mkdir(parents=True)
    (folder / "video.mp4").write_bytes(b"0123456789")
    (folder / "thumbnail.jpg").write_bytes(b"jpg")
    (folder / "details.json").write_text(json.dumps({"title": "T", "description": "D", "tags": ["a"], "format": episode.format, "seconds": 90}))


def make_runner(settings, produce=fake_produce, **extra):
    return Runner(settings, produce=produce, open_voice=lambda s: quiet_voice, **extra)


# ---------------------------------------------------------------- the words

def test_every_lesson_makes_a_complete_show(settings):
    long, short = [], []
    for episode in catalog.episodes(settings):
        lines = script.write(episode.course, episode.lesson, settings.presented_by, episode.promo)
        timed, audio = voice.narrate(lines, quiet_voice, settings.target_seconds)
        show = produce.build_show(episode, timed, len(audio) / voice.RATE, settings.presented_by)
        scenes = {"hook", "find", "course", "outline", "close"} | (set() if episode.promo else {"teach", "answer"})
        assert {line["scene"] for line in timed} == scenes
        assert all(a["end"] <= b["start"] for a, b in zip(timed, timed[1:]))
        assert "ddei.online" in produce.youtube_text(episode, timed, "https://ddei.online", settings)["post"]
        assert " ".join(c["text"] for c in show["captions"]) == " ".join(" ".join(line["text"].split()) for line in timed)
        assert not any(sign in script.spoken(line["text"]) for line in timed for sign in "₦$%&=→×")
        text = produce.youtube_text(episode, timed, "https://ddei.online", settings)
        assert len(text["title"]) <= 100 and len(text["description"]) <= 4900 and not set("<>") & set(text["title"] + text["description"])
        assert sum(len(tag) + 3 for tag in text["tags"]) < 500
        (short if episode.promo else long).append(show["duration"])
    assert len(long) > 900 and len(short) == 110
    assert 112 < np.median(long) < 126 and max(short) < 60, (np.median(long), max(short))


def test_ids_are_unique_and_neighbours_differ(settings):
    queue = catalog.episodes(settings)
    assert len({e.id for e in queue}) == len(queue)
    assert queue[0].course["id"] == queue[1].course["id"] != queue[2].course["id"]


def test_pronunciation():
    assert script.spoken("Pay ₦10,000 in Aba at ddei.online.") == "Pay 10,000 nyrah in Ahba at D D E I dot online."
    assert script.spoken("Pay ₦10,000 in Aba.", respell=False) == "Pay 10,000 naira in Aba."
    assert script.spoken("5–10% of $20") == "5 to 10 percent of 20 dollars"


def test_captions_keep_the_words_and_the_time():
    line = {"text": "Stop: no real bank, employer or relative is harmed by a ten-minute delay.", "start": 2.0, "end": 7.0}
    items = voice.captions([line], 34)
    assert " ".join(item["text"] for item in items) == line["text"]
    assert items[0]["start"] == 2.0 and abs(items[-1]["end"] - 7.0) < 0.01 and all(len(item["text"]) <= 34 for item in items)
    assert [word for item in items for word, _ in item["words"]] == line["text"].split()
    spoken_late = voice.captions([{**line, "beats": [(0, 0.0), (0.07, 0.4), (0.07, 3.0), (1, 5.0)]}], 34)
    assert spoken_late[0]["words"][0][1] < 2.1 and spoken_late[0]["words"][1][1] > 4.9  # "Stop:" then a long pause
    assert voice.srt(items).startswith("1\n00:00:02,000 --> ")


def test_music_and_effects_stay_under_the_voice(settings):
    episode = catalog.episodes(settings)[0]
    timed, audio = voice.narrate(script.write(episode.course, episode.lesson, "", episode.promo), quiet_voice, 120)
    show = produce.build_show(episode, timed, len(audio) / voice.RATE)
    assert len(show["swipes"]) >= 4 and len(show["countdown"]) == 3
    best = next(line for line in timed if line.get("mark") == "best")
    assert show["countdown"][-1] + 0.7 < best["start"]  # the countdown ends before the answer is said
    alone = sound.mix(audio, voice.RATE, show, 0, 0)
    music = sound.mix(audio, voice.RATE, show, 1, 0) - alone
    line = max(timed, key=lambda item: item["end"] - item["start"])
    during = slice(int((line["start"] + 0.5) * sound.RATE), int((line["end"] - 0.5) * sound.RATE))
    level = lambda signal: 20 * np.log10(np.sqrt(np.mean(signal[during] ** 2)))
    assert -24 < level(music) - level(alone) < -10
    assert np.abs(sound.mix(audio, voice.RATE, show)).max() <= 1


# ------------------------------------------------------------- the 24/7 loop

def test_makes_one_then_waits_and_never_repeats(settings):
    runner = make_runner(settings)
    first = runner.next_episode()
    assert runner.step() == 0 and runner.store.get(first.id)["status"] == "ready"
    assert runner.step() > 0 and runner.message == "Waiting for the next video."
    assert 3.9 * 3600 < runner.next_due - time.time() <= 4 * 3600
    again = make_runner(settings)  # after a restart
    assert again.next_episode().id == runner.queue[1].id and again.step() > 0


def test_stops_when_enough_videos_wait(settings):
    runner = make_runner(replace(settings, every_hours=0))
    for _ in range(3):
        assert runner.step() == 0
    assert runner.step() > 0 and "3 videos are waiting" in runner.message
    runner.discard(runner.queue[0].id)
    assert not runner.folder(runner.queue[0].id).exists()
    assert runner.step() == 0 and runner.store.get(runner.queue[3].id)["status"] == "ready"


def test_site_down_costs_no_attempt(settings):
    def down(*_):
        raise SiteUnavailable("down")
    runner = make_runner(settings, produce=down)
    waits = []
    for _ in range(8):
        runner.store.remember("next_due", 0)
        runner.step()
        waits.append(round((runner.next_due - time.time()) / 60))
    assert waits == [2, 4, 8, 16, 32, 60, 60, 60] and runner.store.all() == {}


def test_a_bad_lesson_is_retried_then_left(settings):
    def broken(*_):
        raise RuntimeError("boom")
    runner = make_runner(settings, produce=broken)
    first = runner.next_episode().id
    for n in range(MAX_ATTEMPTS):
        assert runner.next_episode().id == first
        runner.store.remember("next_due", 0)
        runner.step()
    assert runner.store.get(first)["status"] == "failed" and runner.next_episode().id != first


def test_changed_course_is_reported(settings):
    def changed(*_):
        raise CourseChanged("title differs")
    runner = make_runner(settings, produce=changed)
    first = runner.next_episode().id
    runner.step()
    assert runner.store.get(first)["status"] == "failed" and runner.store.get(first)["note"] == "title differs"


def test_restart_cleans_up_and_never_uploads_twice(settings):
    runner = make_runner(settings)
    runner.step()
    video = runner.queue[0].id
    runner.store.claim(video, "ready", "publishing")
    (settings.videos_dir / ".making-x").mkdir()
    again = make_runner(settings)
    assert not (settings.videos_dir / ".making-x").exists()
    assert again.store.get(video)["status"] == "ready" and "Check your channel" in again.store.get(video)["note"]


def test_auto_publish(settings):
    sent = []
    runner = make_runner(replace(settings, publish="auto"), upload=lambda s, folder: (sent.append(folder.name), ("yt1", ""))[1])
    runner.step()
    assert sent == [runner.queue[0].id] and runner.store.get(sent[0])["youtube_id"] == "yt1"
    with pytest.raises(ValueError):
        runner.publish(sent[0])


def test_failed_upload_keeps_the_video(settings):
    def refuse(*_):
        raise RuntimeError("quota")
    runner = make_runner(settings, upload=refuse)
    runner.step()
    assert runner.publish(runner.queue[0].id) is False
    row = runner.store.get(runner.queue[0].id)
    assert row["status"] == "ready" and "quota" in row["note"] and runner.folder(row["id"]).exists()


# ------------------------------------------------------------------- YouTube

def test_youtube_request(settings, tmp_path):
    from googleapiclient.discovery import build
    from googleapiclient.http import HttpMockSequence
    episode = catalog.episodes(settings)[0]
    fake_produce(settings, episode, None, None)
    folder = settings.videos_dir / episode.id
    details = json.loads((folder / "details.json").read_text()) | {"copied_voice": True}
    (folder / "details.json").write_text(json.dumps(details))
    http = HttpMockSequence([({"status": "200", "location": "https://upload.example/1"}, ""), ({"status": "200"}, '{"id": "abc"}'), ({"status": "403"}, "{}")])
    service = build("youtube", "v3", http=http, developerKey="x", static_discovery=True)
    video_id, note = youtube.upload(replace(settings, privacy="unlisted"), folder, service)
    body = json.loads(http.request_sequence[0][2])
    assert video_id == "abc" and "thumbnail" in note
    assert body["status"] == {"privacyStatus": "unlisted", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}
    assert body["snippet"]["categoryId"] == "27"


# ------------------------------------------------------------- control panel

def test_control_panel(settings):
    runner = make_runner(settings)
    client = web.create_app(runner).test_client()
    here, press = {"base_url": "http://localhost:8027"}, {"X-Studio": "1"}
    assert client.get("/", **here).status_code == 200
    course = client.get("/api/lessons", **here).json[0]
    assert list(course["lessons"]) == [runner.queue[0].name, "Short promo of the course", *(lesson["title"] for lesson in runner.queue[0].course["lessons"][1:])]
    video = runner.queue[5].id
    assert client.post("/api/make", json={"id": video}, headers=press, **here).status_code == 200
    runner.step()
    state = client.get("/api/state", **here).json
    assert state["videos"][0]["id"] == video and state["videos"][0]["title"] == "T"
    part = client.get(f"/files/{video}/video.mp4", headers={"Range": "bytes=2-4"}, **here)
    assert part.status_code == 206 and part.data == b"234"
    assert "not connected" in client.post(f"/api/videos/{video}/publish", json={}, headers=press, **here).json["message"]
    assert client.post("/api/make", json={"id": "nope"}, headers=press, **here).status_code == 409


def test_other_websites_cannot_use_the_panel(settings):
    client = web.create_app(make_runner(settings)).test_client()
    assert client.get("/api/state", base_url="http://evil.example").status_code == 403
    assert client.post("/api/pause", json={"paused": True}, base_url="http://localhost:8027").status_code == 403
    for path in ("/files/../studio.db/video.mp4", "/files/x/video.mp4", "/files/x/details.json"):
        assert client.get(path, base_url="http://localhost:8027").status_code == 404


def test_own_music_is_cut_out_evened_and_stays_low(settings, tmp_path):
    rng, second = np.random.default_rng(1), sound.RATE
    def song(length):
        beat = 0.05 + 0.4 * (np.arange(length * second) // (5 * second) % 2)  # jumps between quiet and loud
        return (np.stack([np.sin(np.arange(length * second) * 0.03)] * 2, 1) + 0.3 * rng.normal(size=(length * second, 2))) * beat[:, None]
    recording = np.concatenate([song(45), np.zeros((5 * second, 2)), song(50), np.zeros((4 * second, 2)), song(10)]).astype("f4")
    found = music.songs(recording)
    assert [round((b - a) / second) for a, b in found] == [45, 50]  # the short one is left out
    calm = music.calm(recording[found[0][0]:found[0][1]])
    levels = 20 * np.log10(music._levels(calm, second))
    assert levels.max() - levels.min() < 8 and abs(np.sqrt(np.mean(calm ** 2)) - 1) < 0.01

    assert music.choose(tmp_path / "none", "any") is None
    episode = catalog.episodes(settings)[0]
    timed, audio = voice.narrate(script.write(episode.course, episode.lesson), lambda text: np.random.default_rng(1).normal(0, 0.1, int(voice.RATE * len(text) / 16)).astype("f4"), 120)
    show = produce.build_show(episode, timed, len(audio) / voice.RATE)
    alone = sound.mix(audio, voice.RATE, show, 0, 0)
    bed = sound.mix(audio, voice.RATE, show, 1, 0, calm) - alone
    line = show["lines"][6]
    part = slice(int(line["start"] * second), int(line["end"] * second))
    ratio = 20 * np.log10(np.sqrt(np.mean(bed[part] ** 2)) / np.sqrt(np.mean(alone[part] ** 2)))
    assert -19 < ratio < -9


def test_every_first_lesson_has_a_hook_that_fits(settings):
    first = {}
    for episode in catalog.episodes(settings):
        if not episode.promo:
            first.setdefault(episode.course["id"], episode)
        words = produce.hook(episode)
        assert words["title"] and words["top"]
    assert all(episode.lesson["id"] in produce.HOOKS for episode in first.values())
    for words in produce.HOOKS.values():
        assert len(words["title"]) <= 70 and max(len(words["top"]), len(words["bottom"])) <= 17


def test_a_photo_becomes_the_cover(settings):
    episodes = {episode.id: episode for episode in catalog.episodes(settings)}
    names = {path.stem for path in produce.COVERS.glob("*.jpg")}
    assert names and names <= episodes.keys()  # a misspelt name would never be used
    for name in ("ecommerce-and-dropshipping-m1-l1-wide", "scam-and-deepfake-protection-m1-l1-wide"):
        episode = episodes[name]
        timed, audio = voice.narrate(script.write(episode.course, episode.lesson), quiet_voice, 90)
        assert bool(produce.build_show(episode, timed, len(audio) / voice.RATE)["photo"]) == (name in names)
