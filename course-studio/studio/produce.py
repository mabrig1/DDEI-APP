"""Makes one finished video: narration, recording, captions and the text for YouTube."""
import base64
import json
import re
import shutil
import tempfile
from pathlib import Path

from . import music, recorder, script, sound, voice
from .catalog import COLLECTION_2027, short_title

CHAPTERS = {"hook": "The question", "find": "Finding the course", "course": "What the course covers",
            "teach": "The lesson", "answer": "The answer", "close": "Where to continue"}

COVERS = Path(__file__).parent / "covers"  # a photo for the cover: <video id>.jpg
HOOKS = json.loads((Path(__file__).parent / "hooks.json").read_text(encoding="utf-8"))

NARRATION = "The narration is an AI copy of the presenter's own voice, made with their permission."
STANDARD = "The narration uses a computer-generated voice."


def _clip(text, limit):
    return text if len(text) <= limit else text[:limit - 1].rsplit(" ", 1)[0].rstrip(",;:—- ") + "…"


def hook(episode):
    """The words that make people stop: a title, and two short lines for the thumbnail."""
    lesson = episode.lesson
    if lesson["id"] in HOOKS:
        return HOOKS[lesson["id"]]
    words, question = lesson["title"].split(), lesson["challenge"]["question"]
    half = max(1, (len(words) + 1) // 2)
    title = question if len(question) <= 70 else f"{lesson['title']} | {short_title(episode.course)}"
    return {"title": title, "top": " ".join(words[:half]), "bottom": " ".join(words[half:]), "emoji": "💡"}


def _chapters(timed):
    """YouTube needs at least three chapters, each ten seconds or longer, starting at 0:00."""
    starts = {}
    for line in timed:
        starts.setdefault("course" if line["scene"] == "outline" else line["scene"], line["start"])
    kept = []
    for scene, start in starts.items():
        if not kept or start - kept[-1][1] >= 10:
            kept.append((scene, start if kept else 0))
    if len(kept) < 3:
        return ""
    return "Chapters\n" + "\n".join(f"{int(start) // 60}:{int(start) % 60:02} {CHAPTERS[scene]}" for scene, start in kept) + "\n\n"


def youtube_text(episode, timed, site_url, settings):
    course, lesson = episode.course, episode.lesson
    name = short_title(course)
    title = course["title"] if episode.promo else hook(episode)["title"]
    if len(title) > 100:
        title = _clip(name if episode.promo else lesson["title"], 100)
    path = f"/course/{course['id']}" if course["collection"] == COLLECTION_2027 else f"/?course={course['id']}"
    joiner = "&" if "?" in path else "?"
    link = f"{site_url}{path}{joiner}utm_source=youtube&utm_medium=video&utm_content={episode.id}"
    points = "" if episode.promo else "In this lesson:\n" + "\n".join(f"• {text}" for text in lesson["takeaways"]) + "\n\n"
    words = [name, course["category"], "Destiny Skills Bridge", "DDEI", "online course Nigeria", "digital skills", *([] if episode.promo else [lesson["title"]])]
    credit = f"Presented by {settings.presented_by}. " if settings.presented_by else ""
    description = (
        f"{lesson['challenge']['question']}\n\nTake this course: {link}\n\n{points}"
        f"About the course\n{name}. {course['description']}\n"
        f"{course['lessonCount']} lessons, about {course['hours']} hours, at your own pace.\n\n"
        f"{_chapters(timed)}{credit}{NARRATION if settings.voice == 'clone' else STANDARD}\n\n"
        f"#DigitalSkills #OnlineCourse #Nigeria{' #Shorts' if episode.format == 'tall' else ''}")
    # For Reels, TikTok, WhatsApp and Facebook, where links in the text cannot be clicked.
    tag = re.sub(r"\W", "", course["category"].title())
    lines = [lesson["challenge"]["question"] + " 👇", "",
             "The answer is inside this course." if episode.promo else "Watch to the end for the answer, then tell us what you chose in the comments.", ""]
    if not episode.promo:
        lines += [f"✅ {text}" for text in lesson["takeaways"]] + [""]
    lines += [f"Learn it step by step in “{name}”. Start today at ddei.online 🚀", "Know someone who needs this? Share it with them.", "",
              f"#{tag} #DigitalSkills #DestinySkillsBridge #LearnOnline #Nigeria"]
    # YouTube refuses < and > in these fields.
    clean = {"title": title, "description": description[:4900], "tags": [_clip(re.sub(r"[,\"]", "", w), 60) for w in words],
             "post": "\n".join(lines)}
    return {key: [v.translate({60: None, 62: None}) for v in value] if isinstance(value, list) else value.translate({60: None, 62: None})
            for key, value in clean.items()}


def _times(timed, is_2027):
    """When things happen on screen. stage.js draws from these, and sound.py plays from them."""
    scenes, marks = {}, {}
    for line in timed:
        scenes.setdefault(line["scene"], line["start"])
        marks.setdefault(line.get("mark"), line)
    never = 1e9
    at = {scene: round(scenes[scene] - 0.35, 3) if scene in scenes else never for scene in ("hook", "find", "course", "outline", "teach", "answer", "close")}
    at |= {"open": marks["open"]["start"], "click": marks["open"]["start"] + 1.1, "best": marks["best"]["start"] + 0.9 if "best" in marks else never,
           "link": marks["link"]["start"], "end": min(at["teach"], at["close"])}
    # The 2027 courses show their outline in the course window, so there is no cut before it.
    labels = {"find": "Let’s go!", **({} if is_2027 else {"outline": "What’s inside?"}), "teach": "Lesson time!", "answer": "Quiz time!", "close": "Your turn!"}
    swipes = [{"at": at[scene], "label": label} for scene, label in labels.items() if at[scene] < never]
    thinking = [line["end"] for line in timed if line.get("mark") == "think"]
    countdown = [round(thinking[-1] + 0.2 + n * 0.8, 3) for n in range(3)] if thinking else []
    return at, swipes, countdown


def build_show(episode, timed, duration, presented_by=""):
    """Everything the page needs to draw the video."""
    course = episode.course
    is_2027 = course["collection"] == COLLECTION_2027
    at, swipes, countdown = _times(timed, is_2027)
    gains = (["A worked example in every lesson", "Step-by-step instructions and a task", "An AI guide that gives you feedback", "A final project and a certificate"] if is_2027
             else [f"{course['lessonCount']} lessons at your own pace", "A quiz in every module", *(["A certificate"] if course["certified"] else [])])
    photo = COVERS / f"{episode.id}.jpg"
    return {
        "photo": f"data:image/jpeg;base64,{base64.b64encode(photo.read_bytes()).decode()}" if photo.exists() else None,
        "at": at, "swipes": swipes, "countdown": countdown, "gains": gains,
        "format": episode.format, "duration": duration, "lines": [{k: v for k, v in line.items() if k != "beats"} for line in timed],
        "captions": voice.captions(timed, 22 if episode.format == "wide" else 14),
        "poster": next(line["start"] for line in timed if line.get("mark") == "question") + 0.6,
        "lesson": {**episode.lesson, "title": short_title(course)} if episode.promo else episode.lesson, "presentedBy": presented_by, "hook": hook(episode), "promo": episode.promo,
        "course": {**{k: v for k, v in course.items() if k != "lessons"}, "short": short_title(course), "is2027": is_2027,
                   "cover": f"/course-covers/{course['id']}.webp" if is_2027 else None},
    }


def produce(settings, episode, speak, progress=lambda step, share: None):
    """Returns the folder that holds video.mp4, captions.srt, thumbnail.jpg and details.json."""
    course, lesson = episode.course, episode.lesson
    progress("Recording the voice", 0)
    timed, audio = voice.narrate(script.write(course, lesson, settings.presented_by, episode.promo), speak, settings.target_seconds)
    show = build_show(episode, timed, len(audio) / voice.RATE, settings.presented_by)
    details = {"id": episode.id, "course": course["title"], "lesson": episode.name, "format": episode.format,
               "seconds": round(show["duration"], 1), **youtube_text(episode, timed, "https://ddei.online", settings), "copied_voice": settings.voice == "clone"}

    settings.videos_dir.mkdir(parents=True, exist_ok=True)
    # Work beside the final folder and move it at the end, so a folder that exists is always complete.
    work = Path(tempfile.mkdtemp(prefix=".making-", dir=settings.videos_dir))
    try:
        sound.save(sound.mix(audio, voice.RATE, show, settings.music, settings.effects, music.choose(settings.music_dir, course["id"])), work / "sound.wav")
        progress("Recording the screen", 0)
        parts = recorder.record(settings, show, work, lambda share: progress("Recording the screen", share))
        progress("Joining picture and sound", 1)
        recorder.assemble(parts, work / "sound.wav", work / "video.mp4", work)
        (work / "captions.srt").write_text(voice.srt(voice.captions(timed)), encoding="utf-8")
        (work / "details.json").write_text(json.dumps(details, indent=2, ensure_ascii=False), encoding="utf-8")
        for spare in (*parts, work / "parts.txt", work / "sound.wav"):
            spare.unlink()
        final = settings.videos_dir / episode.id
        if final.exists():
            shutil.rmtree(final)
        work.chmod(0o755)
        work.rename(final)
        return final, details
    except BaseException:
        shutil.rmtree(work, ignore_errors=True)
        raise
