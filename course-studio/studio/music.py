"""Your own background music: makes any song calm enough to sit under a voice.

Put sound files in data/music. A file may hold several songs with silence between
them. Each song is cut out, evened out so that nothing jumps, and made softer in
the range where speech is, so that every word stays clear.
"""
import subprocess
from functools import lru_cache

import numpy as np

from .recorder import ffmpeg
from .sound import RATE

KINDS = {".mp3", ".m4a", ".aac", ".wav", ".ogg", ".flac", ".mp4"}
SHORTEST = 40  # seconds; anything shorter would repeat too often
JOIN = 3  # seconds of overlap where a song starts again


def _read(path):
    run = subprocess.run([ffmpeg(), "-v", "error", "-i", str(path), "-vn", "-ac", "2", "-ar", str(RATE), "-f", "f32le", "-"], capture_output=True)
    if run.returncode:
        raise RuntimeError(f"Could not read the music file {path.name}: {run.stderr.decode(errors='replace').strip()[:200]}")
    return np.frombuffer(run.stdout, dtype="<f4").reshape(-1, 2)


def _levels(audio, step):
    """Loudness of each short step."""
    count = len(audio) // step
    return np.sqrt(np.mean(audio[:count * step].reshape(count, -1) ** 2, axis=1)) + 1e-9


def songs(audio):
    """(start, end) samples of each song in a recording, without the silence between them."""
    step = RATE // 4
    levels = _levels(audio, step)
    loud = levels > np.percentile(levels, 90) * 0.03
    found, start = [], None
    for index, on in enumerate([*loud, *[False] * 4]):
        if on and start is None:
            start = index
        elif start is not None and not loud[index:index + 4].any():
            found.append((start * step, min(index * step, len(audio))))
            start = None
    return [(a, b) for a, b in found if b - a >= SHORTEST * RATE]


def _smooth(values, width):
    kernel = np.hanning(width + 2)[1:-1]
    padded = np.pad(values, width // 2, mode="edge")
    return np.convolve(padded, kernel / kernel.sum(), "same")[width // 2:width // 2 + len(values)]


def calm(audio):
    """Shape a song for use under a voice. The result has an average level of 1."""
    spectrum = np.fft.rfft(audio, axis=0)
    hertz = np.fft.rfftfreq(len(audio), 1 / RATE)
    booms = 1 / np.sqrt(1 + (110 / np.maximum(hertz, 1)) ** 4)  # less rumble
    speech = 10 ** (-7 / 20 * np.exp(-(np.log2(np.maximum(hertz, 1) / 2000) / 1.1) ** 2))  # room for the words
    audio = np.fft.irfft(spectrum * (booms * speech)[:, None], len(audio), axis=0)
    # Even out slow changes first, then hold back sudden hits.
    step = RATE // 20
    for width, strength in ((80, 0.9), (6, 0.6)):
        levels = _levels(audio, step)
        slow = _smooth(levels, width)
        gain = np.clip((np.median(slow) / slow) ** strength, 0.2, 4)
        audio = audio * np.interp(np.arange(len(audio)), (np.arange(len(gain)) + 0.5) * step, gain)[:, None]
    # Overlap the end with the start, so a repeat has no gap.
    join = JOIN * RATE
    up = np.sin(np.linspace(0, np.pi / 2, join))[:, None]
    body = audio[:-join].copy()
    body[:join] = body[:join] * up + audio[-join:] * up[::-1]
    return (body / np.sqrt(np.mean(body ** 2))).astype("f4")


@lru_cache(maxsize=2)
def _ready(path, changed, start, end):
    return calm(_read(path)[start:end])


@lru_cache(maxsize=32)
def _songs(path, changed):
    return songs(_read(path))


def choose(folder, course_id):
    """The song for this course, or None when the folder holds no music. A course always keeps its song."""
    files = sorted(p for p in folder.glob("*") if p.suffix.lower() in KINDS) if folder.is_dir() else []
    found = [(path, path.stat().st_mtime, a, b) for path in files for a, b in _songs(path, path.stat().st_mtime)]
    return _ready(*found[sum(map(ord, course_id)) % len(found)]) if found else None
