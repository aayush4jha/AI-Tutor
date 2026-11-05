#!/usr/bin/env python3
"""
Local neural narration for GURUKUL lectures.

Runs Veena (maya-research/Veena, Apache-2.0: Indian voices for Hindi, English and code-mixed Hinglish) on Apple
Silicon with MLX, decoding its SNAC audio codes to 24 kHz speech. The Node app starts one worker and keeps it
alive; requests and replies are JSON lines on stdin/stdout:

  -> {"id": "1", "text": "...", "speaker": "agastya", "out": "/tmp/x.wav"}
  <- {"id": "1", "ok": true, "seconds": 4.2, "chunks": 2, "retries": 0}

Long narration is split into sentence-sized pieces (the model is reliable on short spans), and a piece whose
length is implausible for its text (a known failure mode of LLM-based TTS: early stops, babble) is regenerated
with a new seed.
"""

import json
import os
import re
import sys
import time

import mlx.core as mx
import numpy as np
import soundfile as sf
import torch
from mlx_lm import load
from mlx_lm.generate import generate_step
from mlx_lm.sample_utils import make_logits_processors, make_sampler
from snac import SNAC

SOS, EOS = 128257, 128258
START_HUMAN, END_HUMAN, START_AI, END_AI = 128259, 128260, 128261, 128262
AUDIO_BASE = 128266
CODEBOOK = 4096
SAMPLE_RATE = 24_000
SPEAKERS = {"kavya", "agastya", "maitri", "vinaya"}

SENTENCE_PAUSE_S = 0.24
CLAUSE_PAUSE_S = 0.12
MAX_PIECE_CHARS = 170
MAX_RETRIES = 3


def log(*parts):
    print(*parts, file=sys.stderr, flush=True)


def split_pieces(text):
    """Sentences (English or Hindi danda), with over-long sentences split at commas/semicolons."""
    sentences = [s.strip() for s in re.split(r"(?<=[.!?।])\s+", text.strip()) if s.strip()]
    pieces = []
    for sentence in sentences:
        if len(sentence) <= MAX_PIECE_CHARS:
            pieces.append((sentence, SENTENCE_PAUSE_S))
            continue
        clauses = [c.strip() for c in re.split(r"(?<=[,;:])\s+", sentence) if c.strip()]
        buffer = ""
        for clause in clauses:
            if buffer and len(buffer) + len(clause) + 1 > MAX_PIECE_CHARS:
                pieces.append((buffer, CLAUSE_PAUSE_S))
                buffer = clause
            else:
                buffer = f"{buffer} {clause}".strip()
        if buffer:
            pieces.append((buffer, SENTENCE_PAUSE_S))
    return pieces


def expected_seconds(text):
    """Rough speaking time: Devanagari text carries more sound per character than Latin text."""
    devanagari = len(re.findall(r"[ऀ-ॿ]", text))
    other = len(re.sub(r"\s", "", text)) - devanagari
    return devanagari / 11.0 + other / 13.0


class Narrator:
    def __init__(self, model_path):
        started = time.time()
        self.model, self.tokenizer = load(model_path)
        self.snac = SNAC.from_pretrained("hubertsiuzdak/snac_24khz").eval()
        log(f"veena: loaded in {time.time() - started:.1f}s")

    def codes(self, text, speaker, seed, temperature=0.4, top_p=0.9):
        mx.random.seed(seed)
        prompt = self.tokenizer.encode(f"<spk_{speaker}> {text}", add_special_tokens=False)
        ids = [START_HUMAN, *prompt, END_HUMAN, START_AI, SOS]
        max_new = min(int(len(text) * 1.3) * 7 + 21, 1400)
        sampler = make_sampler(temp=temperature, top_p=top_p)
        processors = make_logits_processors(repetition_penalty=1.05)
        out = []
        finished = False
        for token, _ in generate_step(mx.array(ids), self.model, max_tokens=max_new, sampler=sampler, logits_processors=processors):
            t = int(token)
            if t in (EOS, END_AI):
                finished = True
                break
            if AUDIO_BASE <= t < AUDIO_BASE + 7 * CODEBOOK:
                out.append(t)
        return out, finished

    def decode(self, codes):
        frames = len(codes) // 7
        levels = [[], [], []]
        for f in range(frames):
            c = [codes[f * 7 + i] - (AUDIO_BASE + i * CODEBOOK) for i in range(7)]
            if any(v < 0 or v >= CODEBOOK for v in c):
                continue  # a malformed frame: skip rather than decode noise
            levels[0].append(c[0])
            levels[1] += [c[1], c[4]]
            levels[2] += [c[2], c[3], c[5], c[6]]
        if not levels[0]:
            return np.zeros(0, dtype=np.float32)
        tensors = [torch.tensor(level, dtype=torch.int32).unsqueeze(0) for level in levels]
        with torch.inference_mode():
            audio = self.snac.decode(tensors)
        return audio.squeeze().clamp(-1, 1).cpu().numpy().astype(np.float32)

    def piece(self, text, speaker, base_seed):
        target = expected_seconds(text)
        best = None
        for attempt in range(MAX_RETRIES + 1):
            codes, finished = self.codes(text, speaker, seed=base_seed + attempt * 7919)
            audio = trim_silence(self.decode(codes))
            seconds = len(audio) / SAMPLE_RATE
            plausible = finished and 0.45 * target <= seconds <= 2.2 * target + 0.6
            if best is None or abs(seconds - target) < abs(best[1] - target):
                best = (audio, seconds)
            if plausible:
                return audio, attempt
        log(f"veena: kept best of {MAX_RETRIES + 1} attempts ({best[1]:.1f}s for ~{target:.1f}s): {text[:60]}")
        return best[0], MAX_RETRIES

    def narrate(self, text, speaker, seed=1):
        if speaker not in SPEAKERS:
            raise ValueError(f"Unknown speaker {speaker!r}; choose one of {sorted(SPEAKERS)}")
        parts = []
        retries = 0
        pieces = split_pieces(text)
        for index, (piece, pause) in enumerate(pieces):
            audio, tries = self.piece(piece, speaker, seed + index * 104729)
            retries += tries
            parts.append(audio)
            if index < len(pieces) - 1:
                parts.append(np.zeros(int(pause * SAMPLE_RATE), dtype=np.float32))
        audio = np.concatenate(parts) if parts else np.zeros(0, dtype=np.float32)
        return audio, len(pieces), retries


def trim_silence(audio, threshold=0.012, margin_s=0.05):
    """Drop leading/trailing near-silence so the app's own pauses are the only gaps between cues."""
    if audio.size == 0:
        return audio
    loud = np.flatnonzero(np.abs(audio) > threshold)
    if loud.size == 0:
        return audio[:0]
    margin = int(margin_s * SAMPLE_RATE)
    return audio[max(0, loud[0] - margin) : min(audio.size, loud[-1] + margin)]


def main():
    model_path = os.environ.get("VEENA_MODEL", os.path.join(os.path.dirname(__file__), "..", "..", ".data", "tts-models", "veena-mlx-4bit"))
    narrator = Narrator(model_path)
    print(json.dumps({"ready": True}), flush=True)
    for line in sys.stdin:
        if not line.strip():
            continue
        request = {}
        try:
            request = json.loads(line)
            started = time.time()
            audio, chunks, retries = narrator.narrate(request["text"], request.get("speaker", "kavya"), int(request.get("seed", 1)))
            if audio.size == 0:
                raise RuntimeError("no audio generated")
            sf.write(request["out"], audio, SAMPLE_RATE, subtype="PCM_16")
            seconds = len(audio) / SAMPLE_RATE
            log(f"veena: {seconds:.1f}s audio in {time.time() - started:.1f}s ({chunks} pieces, {retries} retries)")
            print(json.dumps({"id": request.get("id"), "ok": True, "seconds": round(seconds, 3), "chunks": chunks, "retries": retries}), flush=True)
        except Exception as error:  # report and keep serving
            print(json.dumps({"id": request.get("id"), "ok": False, "error": str(error)}), flush=True)


if __name__ == "__main__":
    main()
