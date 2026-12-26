"""Synthesise narration. Called by `npm run course narrate`, not directly.

Reads a job from stdin: {"voice", "speed", "outDir", "beats": [{"id", "words": [spoken, ...]}]}
Writes one WAV per beat and prints one JSON line per beat with its length and word times.
"""

import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

MODELS = Path(__file__).parent / "models"
SENTENCE_PAUSE = 0.38
CLAUSE_PAUSE = 0.10
PEAK_CEILING = 0.44  # leaves room to raise speech to the target loudness without clipping
SILENT = set(" .,:;!?—…\"()“”")


def limit_peaks(audio: np.ndarray, rate: int) -> np.ndarray:
    """Turn down short spikes, such as a hard "p", over a few milliseconds.

    The gain is the lowest one needed nearby, then smoothed over the same width,
    so no sample can end up above the ceiling and nothing is cut off abruptly.
    """
    half = int(0.004 * rate)
    width = 2 * half + 1
    padded = np.pad(np.abs(audio), 2 * half)
    loudest = np.lib.stride_tricks.sliding_window_view(padded, width).max(axis=1)
    needed = np.minimum(1.0, PEAK_CEILING / np.maximum(loudest, 1e-9))
    window = np.hanning(width + 2)[1:-1]
    gain = np.convolve(needed, window / window.sum(), mode="valid")
    return (audio * gain).astype(np.float32)


def spoken_groups(timings) -> list[tuple[int, float, float]]:
    """Join phoneme timings into space-separated groups: (length, start, end)."""
    groups, current = [], []
    for t in [*timings, None]:
        if t is None or t.phoneme == " ":
            sounds = [c for c in current if c.phoneme not in SILENT]
            if sounds:
                groups.append((len(sounds), sounds[0].start, sounds[-1].end))
            current = []
        else:
            current.append(t)
    return groups


def align(lengths: list[int], groups: list[tuple[int, float, float]]) -> list[tuple[float, float]]:
    """Match words to phoneme groups in order.

    The phonemiser sometimes merges words ("of the") or splits one ("3.14"), so
    the cheapest in-order matching of up to 4 words to 1 group, or 1 word to up
    to 6 groups, is found with dynamic programming.
    """
    n, m = len(lengths), len(groups)
    cost = np.full((n + 1, m + 1), np.inf)
    cost[0, 0] = 0
    back: dict[tuple[int, int], tuple[int, int]] = {}
    moves = [(1, 1), (2, 1), (3, 1), (4, 1), *((1, k) for k in range(2, 7))]
    for i in range(n + 1):
        for j in range(m + 1):
            for a, b in moves:
                if i < a or j < b or cost[i - a, j - b] == np.inf:
                    continue
                gap = abs(sum(lengths[i - a : i]) - sum(g[0] for g in groups[j - b : j]))
                total = cost[i - a, j - b] + gap + 0.5 * (a + b - 2)
                if total < cost[i, j]:
                    cost[i, j] = total
                    back[i, j] = (a, b)
    if cost[n, m] == np.inf:
        raise ValueError(f"cannot align {n} words with {m} phoneme groups")

    times: list[tuple[float, float]] = []
    i, j = n, m
    while i:
        a, b = back[i, j]
        start, end = groups[j - b][1], groups[j - 1][2]
        weights = np.cumsum([0, *(max(1, x) for x in lengths[i - a : i])])
        edges = start + (end - start) * weights / weights[-1]
        times[:0] = [(float(edges[k]), float(edges[k + 1])) for k in range(a)]
        i, j = i - a, j - b
    return times


def main() -> None:
    job = json.load(sys.stdin)
    kokoro = Kokoro(str(MODELS / "kokoro-timed.onnx"), str(MODELS / "voices-v1.0.bin"))
    out = Path(job["outDir"])
    out.mkdir(parents=True, exist_ok=True)

    for beat in job["beats"]:
        words = beat["words"]
        audio, rate, timings = kokoro.create_timed(
            " ".join(words),
            job["voice"],
            speed=job["speed"],
            sentence_pause=SENTENCE_PAUSE,
            clause_pause=CLAUSE_PAUSE,
        )
        audio = limit_peaks(audio, rate)
        lengths = [
            sum(c not in SILENT for c in kokoro.tokenizer.phonemize(w, "en-us")) for w in words
        ]
        times = align(lengths, spoken_groups(timings))
        sf.write(out / f"{beat['id']}.wav", audio, rate, subtype="PCM_16")
        result = {"id": beat["id"], "durationSec": len(audio) / rate, "times": times}
        print(json.dumps(result), flush=True)


if __name__ == "__main__":
    main()
