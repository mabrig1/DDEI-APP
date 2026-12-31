"""Speaks in a voice copied from a short recording, on this computer.

Uses Chatterbox Turbo (Resemble AI, MIT licence). The recording never leaves the
computer. Only copy a voice whose owner has agreed to it.
"""
import difflib
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor

import numpy as np

from .voice import RATE, _download, ffmpeg

MODEL_BASE = "https://huggingface.co/ResembleAI/chatterbox-turbo-ONNX/resolve/d21799bd0354adb85e348b8a0442a8405110a2cf"
# name: SHA-256. The small versions sounded as close to the speaker as the full ones and are faster.
FILES = {
    "tokenizer.json": "3f04e34bea22f9144d1a19151154095bc9ce0430bf421304f5797e716288a906",
    "onnx/speech_encoder_q4.onnx": "37956c20b67bed85a0da4bc83509d67b5969a1b257d1c546516a5236a17ad71e",
    "onnx/speech_encoder_q4.onnx_data": "58956db217c6443e49c91bdd54d7cf76b4a243f225c748b7bf746459fc27bc7d",
    "onnx/embed_tokens_fp16.onnx": "f7a7a83e91337e10add2fad054544421f9080e27b72af1aef27f339a1a66776c",
    "onnx/embed_tokens_fp16.onnx_data": "cdda886a9e58ad39059fe8f6cf5a3a628994a1a2dfc1a8b58502c252fec70327",
    "onnx/language_model_q4.onnx": "b39d03d3f8b943b9e60c6fce3fb41191dbc1df4589f913291db1e214eef669b1",
    "onnx/language_model_q4.onnx_data": "2c029dc0acf48752473d8c74c72b5ceaaad76b9886fe106eaf2022142d5b5d5e",
    "onnx/conditional_decoder_fp16.onnx": "cbdc0281548eb90a02fa2430647237df63fa0cb695e42b91c10b860b9b6d2230",
    "onnx/conditional_decoder_fp16.onnx_data": "c6c3e79e6ff86bc41f77381a3d67b8edaa16b13e43a2700ca8159d0894bd594a",
}
# A small speech recogniser (MIT licence), used to check the words and time the captions.
EARS_BASE = "https://huggingface.co/Systran/faster-whisper-base.en/resolve/3d3d5dee26484f91867d81cb899cfcf72b96be6c"
EARS = {
    "config.json": "f3bc3821e9fc76a27bae538e11ae5b677dcdd352b4600429ce7951d398569aeb",
    "model.bin": "2a166925539a16005f14ff328359f9b9adb9dc4fb631bb3b227526862e93e2ef",
    "tokenizer.json": "929c5252409436dce1b38a75d1abbcb5e132d170d8e324e4e04ed915fa2d22df",
    "vocabulary.txt": "ff77588746d3a2595d32ab5b69ffd7b95ce2441ac57533cb66fc3eb575a115cf",
}
START, STOP, SILENCE = 6561, 6562, 4299
TOKENS_PER_SECOND = 25
TEMPERATURE, TOP_P, REPEAT = 0.7, 0.95, 1.2
LOUDNESS = 0.09
TRIES, WRONG_LETTERS = 6, 2  # how often to try a line, and how many letters may differ
NUMBERS = "zero one two three four five six seven eight nine ten eleven twelve".split()


def _letters(text):
    text = re.sub(r"\d+", lambda m: NUMBERS[int(m[0])] if int(m[0]) < len(NUMBERS) else m[0], text.lower())
    text = re.sub(r"is(e|ed|es|ing)\b", r"iz\1", text)  # the recogniser writes American English
    return re.sub(r"[^a-z0-9]", "", text)


def _fetch(folder):
    files = [(f"{MODEL_BASE}/{name}", folder / "clone" / name, digest) for name, digest in FILES.items()]
    files += [(f"{EARS_BASE}/{name}", folder / "clone/ears" / name, digest) for name, digest in EARS.items()]
    missing = [item for item in files if not item[1].exists()]
    if missing:
        print("Downloading the voice copying model (about 1.1 GB, once only)...", flush=True)
    for item in missing:
        _download(*item)


def _session(folder, name):
    import onnxruntime
    options = onnxruntime.SessionOptions()
    options.log_severity_level = 3
    options.intra_op_num_threads = 1  # several lines at once is faster than one line on several cores
    return onnxruntime.InferenceSession(str(folder / "clone/onnx" / f"{name}.onnx"), options, providers=["CPUExecutionProvider"])


def add_voice(recording, start, seconds, folder):
    """Learn a voice from a few seconds of a sound or video file. One speaker, no music."""
    _fetch(folder)
    raw = subprocess.run([ffmpeg(), "-v", "error", "-ss", str(start), "-t", str(seconds), "-i", str(recording),
                          "-vn", "-ac", "1", "-ar", str(RATE), "-f", "f32le", "pipe:1"], capture_output=True)
    sample = np.frombuffer(raw.stdout, dtype=np.float32)
    if raw.returncode or len(sample) < 6 * RATE:
        raise SystemExit("At least 6 seconds of clear speech are needed. 12 to 15 is best.")
    condition, prompt, speaker, features = _session(folder, "speech_encoder_q4").run(None, {"audio_values": sample[None]})
    np.savez(folder / "my-voice.npz", condition=condition, prompt=prompt, speaker=speaker, features=features)


class CloneVoice:
    respell = False

    def __init__(self, folder, workers=1):
        from faster_whisper import WhisperModel
        from tokenizers import Tokenizer
        if not (folder / "my-voice.npz").exists():
            raise SystemExit("VOICE=clone needs a voice first. Run the clone-voice command in the README.")
        _fetch(folder)
        self.said, self.beats = {}, {}
        self.voice = dict(np.load(folder / "my-voice.npz"))
        self.tokenizer = Tokenizer.from_file(str(folder / "clone/tokenizer.json"))
        self.embed, self.model, self.decoder = (
            _session(folder, name) for name in ("embed_tokens_fp16", "language_model_q4", "conditional_decoder_fp16"))
        self.ears = WhisperModel(str(folder / "clone/ears"), device="cpu", compute_type="int8", cpu_threads=1, num_workers=workers)
        self.workers = workers
        self.caches = [(i.name, np.float16 if "float16" in i.type else np.float32) for i in self.model.get_inputs() if "past_key_values" in i.name]

    def __call__(self, text):
        self.prepare([text])
        return self.said[text]

    def prepare(self, texts):
        """Speak several lines at the same time and remember them. The wide and
        tall videos of a lesson follow each other and share their words."""
        new = [text for text in dict.fromkeys(texts) if text not in self.said]
        if len(self.said) > 100 and new:
            self.said = {text: self.said[text] for text in texts if text in self.said}
            self.beats = {text: self.beats[text] for text in self.said}
        with ThreadPoolExecutor(self.workers) as pool:
            for text, (audio, beats) in zip(new, pool.map(self._best, new)):
                self.said[text], self.beats[text] = audio, beats

    def _best(self, text):
        # The voice is a little different on every try and sometimes slurs a
        # word, so listen to each try and keep the one with the right words.
        best, beats, right = None, [], -1
        for seed in range(TRIES):
            audio, finished = self._speak(text, seed)
            share, heard = self._heard(audio, text)
            share -= 0 if finished else 0.5
            if share > right:
                best, beats, right = audio, heard, share
            if right >= 1 - WRONG_LETTERS / max(20, len(_letters(text))):
                break
        loud = np.abs(best) > 0.01
        level = np.sqrt(np.mean(best[loud] ** 2)) if loud.any() else 1
        return np.clip(best * min(4, LOUDNESS / level), -0.98, 0.98), beats

    def _heard(self, audio, text):
        """How much of the text can be understood, from 0 to 1, and its beats: at
        which second each share of the letters has been said."""
        moments = np.arange(0, len(audio), RATE / 16000)
        parts, _ = self.ears.transcribe(np.interp(moments, np.arange(len(audio)), audio).astype(np.float32), language="en", beam_size=1,
                                        condition_on_previous_text=False, word_timestamps=True)
        words = [word for part in parts for word in part.words]
        share = difflib.SequenceMatcher(None, _letters("".join(word.word for word in words)), _letters(text), autojunk=False).ratio()
        total, count, beats = sum(len(_letters(word.word)) for word in words) or 1, 0, []
        for word in words:
            beats.append((count / total, word.start))
            count += len(_letters(word.word))
            beats.append((count / total, word.end))
        return share, beats

    def _embed(self, ids):
        return self.embed.run(None, {"input_ids": np.asarray([ids], dtype=np.int64)})[0].astype(np.float32)

    def _speak(self, text, seed):
        random = np.random.default_rng(seed)
        inputs = np.concatenate([self.voice["condition"], self._embed(self.tokenizer.encode(text).ids)], axis=1)
        cache = {name: np.zeros((1, 16, 0, 64), dtype=kind) for name, kind in self.caches}
        length, made, finished = inputs.shape[1], [START], False
        position = np.arange(length, dtype=np.int64)[None]
        for _ in range(int(TOKENS_PER_SECOND * (3 + len(text) / 8))):
            logits, *fresh = self.model.run(None, {"inputs_embeds": inputs, "attention_mask": np.ones((1, length), dtype=np.int64),
                                                   "position_ids": position, **cache})
            token = self._pick(logits[0, -1].astype(np.float64), made, random)
            if token == STOP:
                finished = True
                break
            made.append(token)
            cache = dict(zip(cache, fresh))
            inputs, position, length = self._embed([token]), np.array([[length]], dtype=np.int64), length + 1
        tokens = np.concatenate([self.voice["prompt"], np.array([made[1:] + [SILENCE] * 3], dtype=np.int64)], axis=1)
        audio = self.decoder.run(None, {"speech_tokens": tokens, "speaker_embeddings": self.voice["speaker"],
                                        "speaker_features": self.voice["features"]})[0]
        return audio.reshape(-1).astype(np.float32), finished

    @staticmethod
    def _pick(scores, made, random):
        seen = np.unique(made)
        scores[seen] = np.where(scores[seen] < 0, scores[seen] * REPEAT, scores[seen] / REPEAT)
        order = np.argsort(-scores)[:1000]
        chance = np.exp((scores[order] - scores[order[0]]) / TEMPERATURE)
        chance /= chance.sum()
        keep = np.cumsum(chance) - chance < TOP_P
        return int(order[keep][random.choice(keep.sum(), p=chance[keep] / chance[keep].sum())])
