"""Turns narration lines into one audio track with exact timings.

VOICE=clone speaks in the voice added with the clone-voice command. VOICE=af_heart
(or any other Kokoro voice) is a ready-made voice. Both run on this computer: no
account, no fee, no limit. VOICE=edge:en-NG-AbeoNeural uses Microsoft Edge's online
read-aloud service, which has Nigerian voices but no agreement for this use.
"""
import hashlib
import re
import subprocess
import urllib.request
import wave

import numpy as np

from .script import spoken

RATE = 24000
LINE_GAP = 0.26
SCENE_GAP = 0.7  # room for the swipe between scenes
MODEL_BASE = "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/1939ad2a8e416c0acfeecc08a694d14ef25f2231"
MODEL_SHA256 = "8fbea51ea711f2af382e88c833d9e288c6dc82ce5e98421ea61c058ce21a34cb"


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def _download(url, target, sha256=None):
    target.parent.mkdir(parents=True, exist_ok=True)
    part = target.with_suffix(target.suffix + ".part")
    digest = hashlib.sha256()
    with urllib.request.urlopen(url, timeout=60) as reply, open(part, "wb") as file:
        while chunk := reply.read(1 << 20):
            digest.update(chunk)
            file.write(chunk)
    if sha256 and digest.hexdigest() != sha256:
        part.unlink()
        raise RuntimeError(f"The download of {target.name} was damaged. Try again.")
    part.replace(target)


class KokoroVoice:
    def __init__(self, name, speed, folder):
        from kokoro_onnx import Kokoro
        if not re.fullmatch(r"[ab][fm]_[a-z]+", name):
            raise SystemExit(f"VOICE={name} is not an English Kokoro voice. Examples: af_heart, bf_emma, am_michael, bm_george.")
        model, style = folder / "kokoro-v1.onnx", folder / f"{name}.bin"
        if not model.exists():
            print("Downloading the voice (about 330 MB, once only)...", flush=True)
            _download(f"{MODEL_BASE}/onnx/model.onnx", model, MODEL_SHA256)
        if not style.exists():
            _download(f"{MODEL_BASE}/voices/{name}.bin", style)
        packed = folder / f"{name}.npz"
        if not packed.exists():
            np.savez(packed, **{name: np.fromfile(style, dtype=np.float32).reshape(-1, 1, 256)})
        self.engine = Kokoro(str(model), str(packed))
        self.name, self.speed = name, speed
        self.language = "en-gb" if name.startswith("b") else "en-us"

    def __call__(self, text):
        audio, rate = self.engine.create(text, voice=self.name, speed=self.speed, lang=self.language)
        assert rate == RATE
        return np.asarray(audio, dtype=np.float32).reshape(-1)


class EdgeVoice:
    def __init__(self, name, speed):
        self.name, self.rate = name, f"{round((speed - 1) * 100):+d}%"

    def __call__(self, text):
        import edge_tts
        mp3 = b"".join(part["data"] for part in edge_tts.Communicate(text, self.name, rate=self.rate).stream_sync()
                       if part["type"] == "audio")
        raw = subprocess.run([ffmpeg(), "-v", "error", "-i", "pipe:0", "-f", "f32le", "-ac", "1", "-ar", str(RATE), "pipe:1"],
                             input=mp3, capture_output=True, check=True).stdout
        return np.frombuffer(raw, dtype=np.float32)


def open_voice(settings):
    if settings.voice == "clone":
        from .clone import CloneVoice
        return CloneVoice(settings.data_dir / "voice", settings.workers)
    if settings.voice.startswith("edge:"):
        return EdgeVoice(settings.voice[5:], settings.speed)
    return KokoroVoice(settings.voice, settings.speed, settings.data_dir / "voice")


def _trim(audio, floor=0.006, keep=0.04):
    loud = np.flatnonzero(np.abs(audio) > floor)
    if not loud.size:
        raise RuntimeError("The voice returned silence.")
    margin = int(keep * RATE)
    start = max(0, loud[0] - margin)
    return audio[start: loud[-1] + margin], start / RATE


def narrate(lines, speak, target_seconds):
    """Speak the lines and return (timed lines, audio).

    Every required line is kept. Optional teaching lines are added until the
    video is as close to the target as it can be.
    """
    clips, beats = {}, {}

    def words(index):
        return spoken(lines[index]["text"], respell=getattr(speak, "respell", True))

    def seconds(index):
        if index not in clips:
            text = words(index)
            clips[index], cut = _trim(speak(text))
            beats[index] = [(share, max(0, second - cut)) for share, second in getattr(speak, "beats", {}).get(text, [])]
        return len(clips[index]) / RATE + LINE_GAP

    chosen = {i for i, line in enumerate(lines) if "order" not in line}
    scenes = len({line["scene"] for line in lines})
    if hasattr(speak, "prepare"):
        # Guess which optional lines will fit, so that they can be spoken at the same time.
        room, likely = target_seconds - sum(len(lines[i]["text"]) / 14 + LINE_GAP for i in chosen), []
        for i in sorted((i for i, line in enumerate(lines) if "order" in line), key=lambda i: lines[i]["order"]):
            room -= len(lines[i]["text"]) / 14 + LINE_GAP
            if room > 0:
                likely.append(i)
        speak.prepare([words(i) for i in (*sorted(chosen), *likely)])
    total = sum(seconds(i) for i in sorted(chosen)) + scenes * SCENE_GAP + 1.2 + sum(line.get("wait", 0) for line in lines)
    closed = set()  # a paragraph stops at the first sentence that does not fit
    for i in sorted((i for i, line in enumerate(lines) if "order" in line), key=lambda i: lines[i]["order"]):
        mark = lines[i]["mark"]
        opening = lines[i]["order"] < 10  # every paragraph gets its first sentence
        if mark in closed:
            continue
        if not opening and total + seconds(i) / 2 > target_seconds:
            closed.add(mark)
            continue
        total += seconds(i)
        chosen.add(i)

    timed, pieces, clock, scene = [], [], 0.0, None

    def pause(length):
        nonlocal clock
        samples = int(length * RATE)
        pieces.append(np.zeros(samples, dtype=np.float32))
        clock += samples / RATE

    pause(0.4)
    for i in sorted(chosen):
        line = lines[i]
        if scene is not None:
            pause((SCENE_GAP if line["scene"] != scene else LINE_GAP) + line.get("wait", 0))
        scene = line["scene"]
        start = clock
        pieces.append(clips[i])
        clock += len(clips[i]) / RATE
        timed.append({**line, "start": round(start, 3), "end": round(clock, 3), "beats": beats[i]})
    pause(1.2)
    return timed, np.concatenate(pieces)


def save_wav(audio, path):
    with wave.open(str(path), "wb") as file:
        file.setnchannels(1)
        file.setsampwidth(2)
        file.setframerate(RATE)
        file.writeframes((np.clip(audio, -1, 1) * 32767).astype("<i2").tobytes())


# --------------------------------------------------------------------- captions

def _chunks(text, width):
    """Cut a line into captions of similar length, preferring a cut after punctuation."""
    words, chunks = text.split(), []
    while words:
        left = len(" ".join(words))
        ideal = left / -(-left // width)
        best, cut, length = None, len(words), 0
        for n, word in enumerate(words, 1):
            length += len(word) + (n > 1)
            if length > width and n > 1 and best is not None:
                break
            score = abs(length - ideal) - (12 if word[-1] in ";:—.?!" else 5 if word[-1] == "," else 0) + (min(15, width) if 0 < left - length < width * 0.4 else 0) + (6 if length < 4 else 0)
            if best is None or score < best:
                best, cut = score, n
        chunks.append(" ".join(words[:cut]))
        words = words[cut:]
    return chunks


def _word_starts(line):
    """When each word of a line is said: from the voice's own beats, or else by length."""
    words = line["text"].split()
    sizes = [len(re.sub(r"\W", "", spoken(word, respell=False))) for word in words]
    if not line.get("beats"):
        sizes = [size + 1 for size in sizes]
    total, length, count, starts = sum(sizes) or 1, line["end"] - line["start"], 0, []
    shares, seconds = zip(*line["beats"]) if line.get("beats") else ((0, 1), (0, length))
    for size in sizes:
        # Just inside the word, so that a pause before it is not counted as part of it.
        inside = np.interp((count + 0.01 * size) / total, shares, seconds)
        starts.append(line["start"] + float(min(length, inside)))
        count += size
    return words, starts


def captions(timed, width=44):
    """Split each line into short captions, with the moment each word is said."""
    result = []
    for line in timed:
        words, starts = _word_starts(line)
        first, items = 0, []
        for chunk in _chunks(line["text"], width):
            last = first + len(chunk.split())
            items.append({"text": chunk, "start": round(starts[first] if first else line["start"], 3),
                          "words": [[word, round(start, 3)] for word, start in zip(words[first:last], starts[first:last])]})
            first = last
        for item, following in zip(items, [*items[1:], {"start": line["end"]}]):
            item["end"] = following["start"]
        result += items
    return result


def srt(items):
    def stamp(value):
        ms = round(value * 1000)
        return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"
    return "\n".join(f"{n}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n" for n, c in enumerate(items, 1))
