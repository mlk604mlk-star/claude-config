---
name: "sfx-maker"
description: "Generate original sound effects (whoosh, pop, click, tick, ding, impact, riser) as WAV files for motion graphics and ads. Use when a video needs sound effects or an SFX pack."
---

# SFX Maker

Synthesizes sound effects from scratch with Python and numpy: no samples, no accounts, no API.

## Steps

1. Save the script below as `make_sfx.py` and run `python make_sfx.py public/sfx` in the `my-video` project, or run it in the chat workspace and send the files. Existing files are kept, never overwritten.
2. Check the files exist and their peak levels. The user judges the sound by ear.
3. Cues at 30 fps: start `whoosh` 8 frames before the middle of a transition and `whoosh_fast` 5 frames before; `pop` on the frame an element lands; `click` and `tick` for UI and counters; `ding` on a confirmation or call to action; `impact` on the logo or price lock; start `riser` 45 frames before the reveal.
4. Realistic foley (paper, coins, camera shutter) is weak when synthesized: take it from a library whose license allows commercial ads (Mixkit, Pixabay, Sonniss GDC) and put it in the same folder.

## Script

```python
"""Original synthesized sound effects for motion graphics. Needs only numpy.
Usage: python make_sfx.py [output_folder]"""
import os
import sys
import wave

import numpy as np

SR = 48000
rng = np.random.default_rng(7)


def timeline(dur):
    return np.arange(int(SR * dur)) / SR


def bandpass(x, cutoff, q):
    """State-variable band-pass with a per-sample cutoff in Hz."""
    f = 2 * np.sin(np.pi * np.minimum(cutoff, SR / 7) / SR)
    low = band = 0.0
    out = np.empty_like(x)
    for i in range(len(x)):
        low += f[i] * band
        high = x[i] - low - band / q
        band += f[i] * high
        out[i] = band
    return out


def chirp(freq):
    """Sine wave following a per-sample frequency curve."""
    return np.sin(2 * np.pi * np.cumsum(freq) / SR)


def whoosh(dur):
    p = timeline(dur) / dur
    peak = 0.6
    shape = np.where(p < peak, (p / peak) ** 2.2,
                     (np.maximum(0, 1 - p) / (1 - peak)) ** 1.6)
    return bandpass(rng.standard_normal(len(p)), 350 + 3800 * shape, 1.6) * shape


def pop():
    t = timeline(0.12)
    return chirp(240 + 560 * (1 - np.exp(-t / 0.012))) * np.exp(-t / 0.028)


def click():
    t = timeline(0.04)
    noise = np.diff(rng.standard_normal(len(t) + 1))
    return (0.5 * noise + np.sin(2 * np.pi * 2600 * t)) * np.exp(-t / 0.005)


def tick():
    t = timeline(0.03)
    return np.sin(2 * np.pi * 1850 * t) * np.exp(-t / 0.004)


def ding():
    t = timeline(1.0)
    out = np.zeros_like(t)
    for start, f0 in ((0.0, 1318.5), (0.09, 1760.0)):
        s = np.clip(t - start, 0, None)
        for ratio, amp, decay in ((1, 1.0, 0.28), (2.76, 0.3, 0.12), (5.4, 0.1, 0.05)):
            attack = np.minimum(s / 0.003, 1)
            out += attack * amp * np.sin(2 * np.pi * f0 * ratio * s) * np.exp(-s / decay)
    return out


def impact():
    t = timeline(1.1)
    body = chirp(40 + 90 * np.exp(-t / 0.09)) * np.exp(-t / 0.3)
    hit = bandpass(rng.standard_normal(len(t)), np.full(len(t), 900.0), 0.8)
    release = np.minimum((1.1 - t) / 0.35, 1)
    return np.tanh(1.8 * (body + 0.6 * hit * np.exp(-t / 0.035))) * release


def riser():
    p = timeline(1.5) / 1.5
    air = bandpass(rng.standard_normal(len(p)), 250 * 24 ** p, 3.0)
    air /= np.max(np.abs(air))
    return (air + 0.25 * chirp(180 * 6 ** p)) * p ** 2


# name: (generator, peak level in dBFS)
SOUNDS = {
    "whoosh": (lambda: whoosh(0.45), -6),
    "whoosh_fast": (lambda: whoosh(0.26), -6),
    "pop": (pop, -6),
    "click": (click, -10),
    "tick": (tick, -12),
    "ding": (ding, -8),
    "impact": (impact, -2),
    "riser": (riser, -5),
}


def save(path, x, peak_db):
    head, tail = int(SR * 0.002), int(SR * 0.008)
    x = x.copy()
    x[:head] *= np.linspace(0, 1, head)
    x[-tail:] *= np.linspace(1, 0, tail)
    x *= 10 ** (peak_db / 20) / np.max(np.abs(x))
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else "sfx"
    os.makedirs(out, exist_ok=True)
    for name, (make, peak_db) in SOUNDS.items():
        path = os.path.join(out, name + ".wav")
        if os.path.exists(path):
            print("kept existing:", path)
            continue
        save(path, make(), peak_db)
        print("created:", path)


if __name__ == "__main__":
    main()
```