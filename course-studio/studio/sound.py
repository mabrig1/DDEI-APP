"""Background music and sound effects, made here from plain mathematics.

Nothing is sampled or downloaded, so no one else can claim the music on YouTube,
TikTok or Facebook. Each course gets its own tune. The music drops under the
voice, and the first beat lands on the first swipe.
"""
import wave
from functools import lru_cache

import numpy as np

RATE = 48000
CHORDS = {"I": (0, 4, 7), "ii": (2, 5, 9), "iii": (4, 7, 11), "IV": (5, 9, 12), "V": (7, 11, 14), "vi": (9, 12, 16)}
SONGS = (("I", "V", "vi", "IV"), ("vi", "IV", "I", "V"), ("I", "vi", "IV", "V"), ("IV", "I", "V", "vi"))
TUNES = ((0, 3, 6, 8, 11, 14), (0, 2, 3, 6, 10, 12), (0, 3, 4, 7, 10, 14), (2, 4, 7, 8, 11, 14))
BEATS = ({"kick": (0, 4, 8, 12), "rim": (3, 6, 11, 14), "clap": ()}, {"kick": (0, 6, 8), "rim": (3, 10), "clap": (4, 12)},
         {"kick": (0, 7, 8, 14), "rim": (6, 11), "clap": (4, 12)})
# How loud each group of instruments is in each scene.
SCENES = {"hook": (0.35, 1.2, 0.0), "find": (1.0, 1.0, 1.0), "course": (0.8, 1.0, 0.8), "teach": (0.75, 1.0, 0.7),
          "answer": (0.9, 0.7, 0.4), "best": (1.0, 1.0, 1.0), "close": (1.0, 1.0, 1.0)}
UNDER_VOICE, ALONE = -14, -6  # music, in decibels compared with the voice
OWN_UNDER_VOICE, OWN_ALONE = -20, -13  # your own music, compared with the voice


def _time(seconds):
    return np.arange(int(seconds * RATE)) / RATE


def _noise(seconds, seed=1):
    return np.random.default_rng(seed).uniform(-1, 1, int(seconds * RATE))


def _band(signal, low, high):
    """Keep only the frequencies between low and high."""
    spectrum, hertz = np.fft.rfft(signal), np.fft.rfftfreq(len(signal), 1 / RATE)
    keep = 1 / (1 + (low / np.maximum(hertz, 1)) ** 6) / (1 + (hertz / high) ** 6)
    return np.fft.irfft(spectrum * keep, len(signal))


def _soft_ends(signal, start=0.002, end=0.01):
    a, b = int(start * RATE), int(end * RATE)
    signal[:a] *= np.linspace(0, 1, a)
    signal[-b:] *= np.linspace(1, 0, b)
    return signal


def _glide(high, low, speed, seconds, fade):
    t = _time(seconds)
    phase = 2 * np.pi * (low * t + (high - low) * (1 - np.exp(-t * speed)) / speed)
    return _soft_ends(np.sin(phase) * np.exp(-t * fade), 0.001)


def _hertz(note):
    return 440 * 2 ** ((note - 69) / 12)


def _marimba(note, seconds=0.6):
    t, f = _time(seconds), _hertz(note)
    return _soft_ends(np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.3 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 22) + 0.1 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 9))


def _bell(note, seconds=1.4):
    t, f = _time(seconds), _hertz(note)
    return _soft_ends(sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d) for k, a, d in ((1, 1, 3.5), (2.0, .5, 5), (3.01, .25, 8), (5.4, .12, 14))))


def _pad(notes, seconds):
    t = _time(seconds)
    voice = sum(np.sin(2 * np.pi * _hertz(n) * d * t + n) + 0.35 * np.sin(4 * np.pi * _hertz(n) * d * t) for n in notes for d in (0.997, 1.003))
    return _soft_ends(voice / len(notes), 0.12, 0.12)


def _bass(note, seconds):
    t = _time(seconds)
    f = _hertz(note) * (1 + 0.5 * np.exp(-t * 45))  # falls onto the note, like a log drum
    return _soft_ends(np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / RATE)) * np.exp(-t * 4.5), 0.002, 0.02)


@lru_cache(maxsize=4)
def _loop(seed):
    """Eight bars of (drums, tune, bass), each in stereo."""
    step = 60 / (100 + seed % 5 * 3) / 4
    song, tune, beat = SONGS[seed % 4], TUNES[seed // 4 % 4], BEATS[seed // 3 % 3]
    root = 57 + seed // 7 % 6
    size = int(round(step * 128 * RATE))
    drums, melody, bass = (np.zeros((size, 2)) for _ in range(3))
    rng = np.random.default_rng(seed)

    def put(track, sound, at, level, pan=0.0):
        places = (int(at * step * RATE) + np.arange(len(sound))) % size
        track[places, 0] += sound * level * (1 - max(0, pan))
        track[places, 1] += sound * level * (1 + min(0, pan))

    kick = _glide(150, 48, 28, 0.28, 11)
    rim = _band(_noise(0.07, 2), 1500, 5000) * np.exp(-_time(0.07) * 70) + 0.6 * _glide(900, 820, 40, 0.07, 60)
    clap = _band(_noise(0.2, 3), 900, 6000) * (np.exp(-_time(0.2) * 22) + (_time(0.2) % 0.011 < 0.004) * (_time(0.2) < 0.03))
    shaker = _soft_ends(_band(_noise(0.06, 4), 6000, 14000) * np.exp(-_time(0.06) * 50), 0.008)
    for bar in range(8):
        chord = [root + n for n in CHORDS[song[bar % 4]]]
        first = bar * 16
        for s in beat["kick"]:
            put(drums, kick, first + s, 0.45)
        for s in beat["rim"]:
            put(drums, rim, first + s, 1.0, 0.25)
        for s in beat["clap"]:
            put(drums, clap, first + s, 0.9)
        for s in range(16):
            put(drums, shaker, first + s, 1.3 if s % 4 == 2 else 0.6, -0.35)
        if bar % 4 == 3:  # a small roll into the next part
            for s, level in ((13, 0.6), (14, 0.8), (15, 1.1)):
                put(drums, rim, first + s, level, 0.4)
        put(melody, _pad([chord[0], chord[1], chord[2]], step * 16), first, 0.2)
        for n, s in enumerate(tune):
            note = chord[(n + bar) % 3] + (12 if (n + bar // 2) % 3 else 24)
            put(melody, _marimba(note), first + s, 0.62 + 0.12 * rng.random(), 0.3 * (-1) ** n)
        low = root - 24 + (CHORDS[song[bar % 4]][0] if CHORDS[song[bar % 4]][0] < 7 else CHORDS[song[bar % 4]][0] - 12)
        for s, length in ((0, 3), (3, 3), (6, 4), (11, 2), (14, 2)):
            put(bass, _bass(low + 12, step * length), first + s, 0.2 if s else 0.28)
    return drums, melody, bass


# --------------------------------------------------------------------- effects

@lru_cache(maxsize=1)
def _whoosh():
    """Rushing air that passes from one side to the other. Loudest in the middle."""
    length, block = 0.9, 1024
    noise, window = _noise(length, 5), np.hanning(2 * block)
    out, hertz = np.zeros(len(noise) + 2 * block), np.fft.rfftfreq(2 * block, 1 / RATE)
    for start in range(0, len(noise) - 2 * block, block):
        x = (start + block) / len(noise)
        centre = 500 * 9 ** np.sin(np.pi * x)
        shape = np.exp(-(np.log(np.maximum(hertz, 20) / centre) / 0.55) ** 2)
        out[start:start + 2 * block] += np.fft.irfft(np.fft.rfft(noise[start:start + 2 * block] * window) * shape)
    out = out[:len(noise)]
    x = np.linspace(0, 1, len(out))
    out *= np.sin(np.pi * x) ** 3
    out /= np.abs(out).max()
    return np.stack([out * (1 - 0.75 * x), out * (0.25 + 0.75 * x)], 1)


def _pop(step=0):
    return _glide(300 * 1.12 ** step, 760 * 1.12 ** step, 45, 0.13, 26)


def _boom():
    return _glide(160, 42, 9, 1.0, 4.5) + 0.25 * _band(_noise(1.0, 6), 200, 3000) * np.exp(-_time(1.0) * 14)


def _click():
    return _soft_ends(_band(_noise(0.03, 7), 1500, 9000) * np.exp(-_time(0.03) * 160), 0.0005, 0.005)


def _tick(high=False):
    return _marimba(88 if high else 81, 0.25) + 0.5 * np.pad(_click(), (0, int(0.25 * RATE) - len(_click())))


def _chime(notes, gap):
    out = np.zeros(int((1.4 + gap * len(notes)) * RATE))
    for n, note in enumerate(notes):
        bell = _bell(note)
        start = int(n * gap * RATE)
        out[start:start + len(bell)] += bell / 1.6
    return out


def cues(show):
    """Every effect as (second it starts, sound, level). Follows what stage.js shows."""
    at, marks = show["at"], {}
    for line in show["lines"]:
        marks.setdefault(line.get("mark"), line["start"])
    found = [(0.0, _boom(), 0.7)]
    found += [(swipe["at"] - 0.45, _whoosh(), 0.75) for swipe in show["swipes"]]
    found += [(at["click"], _click(), 0.8), (at["click"] + 0.05, _pop(2), 0.45)]
    for n in range(len(show["lesson"]["takeaways"])):
        if f"point{n}" in marks:
            found.append((marks[f"point{n}"] if n else at["teach"] + 0.3, _pop(2 * n), 0.45))
    for n in range(len(show["lesson"]["challenge"]["choices"])):
        if f"choice{n}" in marks:
            found.append((marks[f"choice{n}"], _pop(2 * n), 0.45))
    found += [(second, _tick(n == 2), 0.6) for n, second in enumerate(show["countdown"])]
    if show["countdown"]:
        found.append((at["best"], _chime((76, 81, 85, 88), 0.07), 0.6))
    found += [(at["close"] + 0.5 + n * 1.4, _pop(n), 0.25) for n in range(len(show["gains"]))]
    found.append((marks["link"], _chime((81, 88), 0.09), 0.4))
    return [(max(0, second), sound, level) for second, sound, level in found]


# ------------------------------------------------------------------------- mix

def _curve(points, count):
    """A smooth line through (second, value) steps, one value for each sample."""
    seconds, values = [], []
    for second, value in points:
        if values:
            seconds.append(max(seconds[-1], second - 0.12))
            values.append(values[-1])
        seconds.append(max(second + 0.12, seconds[-1] if seconds else 0))
        values.append(value)
    return np.interp(np.arange(count) / RATE, seconds, values)


def _own(tune, count, show):
    """Your own music at one low, steady level, a little higher only while the viewer thinks."""
    points = [(0, OWN_UNDER_VOICE)]
    if show["countdown"]:
        points += [(show["countdown"][0], OWN_ALONE), (show["countdown"][-1] + 0.9, OWN_UNDER_VOICE)]
    level = 10 ** (_curve(points, count) / 20)
    seconds = np.arange(count) / RATE
    level *= np.clip(seconds / 1.0, 0, 1) * np.clip((show["duration"] - seconds) / 2.0, 0, 1)
    return tune[np.arange(count) % len(tune)] * level[:, None]


def mix(voice, rate, show, music=1.0, effects=1.0, tune=None):
    """The voice with music under it and effects on top: stereo, at 48 kHz. `tune` is your own music, ready to play."""
    count = int(len(voice) * RATE / rate)
    spectrum = np.fft.rfft(voice)
    full = np.zeros(count // 2 + 1, dtype=complex)
    full[:len(spectrum)] = spectrum[:len(full)]
    speech = np.fft.irfft(full, count) * (count / len(voice))
    loud = np.sqrt(np.mean(np.concatenate([voice[int(l["start"] * rate):int(l["end"] * rate)] for l in show["lines"]]) ** 2))
    out = np.stack([speech, speech], 1)

    if music and tune is not None:
        out += _own(tune, count, show) * (loud * music)
    elif music:
        at, seed = show["at"], sum(map(ord, show["course"]["id"]))
        layers = _loop(seed)
        size = len(layers[0])
        order = sorted((max(0, at[name]), name) for name in SCENES if at.get(name, 1e9) < 1e8)
        # Before the first line of a line's run and after it the music comes up.
        duck = [(0, ALONE)]
        for line, following in zip(show["lines"], [*show["lines"][1:], {"start": show["duration"] + 9}]):
            if duck[-1][1] != UNDER_VOICE:
                duck.append((line["start"] - 0.1, UNDER_VOICE))
            if following["start"] - line["end"] > 0.6:
                duck.append((line["end"] + 0.1, ALONE))
        places = (np.arange(count) - int(at["find"] * RATE)) % size
        level = loud * 10 ** (_curve(duck, count) / 20)
        level *= np.clip((show["duration"] - np.arange(count) / RATE) / 1.5, 0, 1)  # fade out at the end
        bed = sum(track[places] * _curve([(second, SCENES[name][n]) for second, name in order], count)[:, None] for n, track in enumerate(layers))
        bed /= np.sqrt(np.mean(sum(layers) ** 2))
        out += bed * (level * music)[:, None]

    if effects:
        for second, sound, strength in cues(show):
            start = int(second * RATE)
            sound = sound if sound.ndim == 2 else np.stack([sound, sound], 1)
            part = sound[:max(0, count - start)]
            out[start:start + len(part)] += part / np.abs(sound).max() * strength * loud * 3.2 * effects
    return out / max(1, np.abs(out).max() / 0.98)


def save(audio, path):
    with wave.open(str(path), "wb") as file:
        file.setnchannels(2)
        file.setsampwidth(2)
        file.setframerate(RATE)
        file.writeframes((np.clip(audio, -1, 1) * 32767).astype("<i2").tobytes())
