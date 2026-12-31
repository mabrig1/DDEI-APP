"""Makes one finished video: narration, recording, captions and the text for YouTube."""
import json
import re
import shutil
import tempfile
from pathlib import Path

from . import recorder, script, voice
from .catalog import COLLECTION_2027, short_title

CHAPTERS = {"hook": "The question", "find": "Finding the course", "course": "What the course covers",
            "teach": "The lesson", "answer": "The answer", "close": "Where to continue"}

NARRATION = "The narration is an AI copy of the presenter's own voice, made with their permission."
STANDARD = "The narration uses a computer-generated voice."


def _clip(text, limit):
    return text if len(text) <= limit else text[:limit - 1].rsplit(" ", 1)[0].rstrip(",;:—- ") + "…"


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
    title = course["title"] if episode.promo else f"{lesson['title']} | {name}"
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


def build_show(episode, timed, duration, presented_by=""):
    """Everything the page needs to draw the video."""
    course = episode.course
    is_2027 = course["collection"] == COLLECTION_2027
    return {
        "format": episode.format, "duration": duration, "lines": [{k: v for k, v in line.items() if k != "beats"} for line in timed],
        "captions": voice.captions(timed, 30 if episode.format == "wide" else 19),
        "poster": next(line["start"] for line in timed if line.get("mark") == "question") + 0.6,
        "lesson": {**episode.lesson, "title": short_title(course)} if episode.promo else episode.lesson, "presentedBy": presented_by,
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
        voice.save_wav(audio, work / "voice.wav")
        progress("Recording the screen", 0)
        parts = recorder.record(settings, show, work, lambda share: progress("Recording the screen", share))
        progress("Joining picture and voice", 1)
        recorder.assemble(parts, work / "voice.wav", work / "video.mp4", work)
        (work / "captions.srt").write_text(voice.srt(voice.captions(timed)), encoding="utf-8")
        (work / "details.json").write_text(json.dumps(details, indent=2, ensure_ascii=False), encoding="utf-8")
        for spare in (*parts, work / "parts.txt", work / "voice.wav"):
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
