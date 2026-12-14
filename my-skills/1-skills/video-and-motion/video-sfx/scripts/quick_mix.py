#!/usr/bin/env python3
"""Mix UI SFX cues onto a video (or render a standalone SFX track) from a JSON timeline.

Timeline JSON:
{
  "pack": "cinematic",            # default pack for every event
  "gain_db": 6,                   # global boost (UI files peak around -7 dBFS)
  "video_gain_db": 0,             # gain for the original video audio
  "events": [
    {"t": 0.5, "cue": "open"},
    {"t": 1.2, "cue": "typing", "repeat": 8, "every": 0.07},
    {"t": 3.0, "cue": "success", "pack": "glass", "gain_db": 3},
    {"t": 4.0, "cue": "processing", "until": 6.5}      # loop cue held until 6.5s
  ]
}

Usage:
  quick_mix.py timeline.json --video in.mp4 --out out.mp4
  quick_mix.py timeline.json --out sfx.wav --duration 10      # audio track only
  quick_mix.py --list                                         # packs and cues
"""
import argparse, json, os, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "vendor", "node_modules", "uisfx")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from search import _ensure_sounds  # unpacks sounds.pack on first use
from pathlib import Path
ROOT = str(_ensure_sounds(Path(ROOT)))
SOUNDS = os.path.join(ROOT, "sounds")
MANIFEST = json.load(open(os.path.join(ROOT, "manifest.json")))
PACKS = [p["name"] for p in MANIFEST["packs"]]
CUES = {c["name"]: c for c in MANIFEST["cues"]}


def probe_duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", path], capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def has_audio(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a",
                          "-show_entries", "stream=index", "-of", "csv=p=0", path],
                         capture_output=True, text=True)
    return bool(out.stdout.strip())


def expand(events, default_pack):
    flat = []
    for e in events:
        cue = e["cue"]
        if cue not in CUES:
            sys.exit(f"unknown cue '{cue}'. Run --list.")
        pack = e.get("pack", default_pack)
        if pack not in PACKS:
            sys.exit(f"unknown pack '{pack}'. Packs: {', '.join(PACKS)}")
        n, every = int(e.get("repeat", 1)), float(e.get("every", 0.1))
        for i in range(n):
            flat.append({**e, "pack": pack, "t": float(e["t"]) + i * every})
    return flat


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("timeline", nargs="?")
    ap.add_argument("--video")
    ap.add_argument("--out")
    ap.add_argument("--duration", type=float, help="length of audio-only output")
    ap.add_argument("--list", action="store_true")
    a = ap.parse_args()

    if a.list:
        print("Packs:", ", ".join(PACKS))
        cats = {}
        for c in MANIFEST["cues"]:
            cats.setdefault(c["category"], []).append(c["name"] + (" [loop]" if c["loop"] else ""))
        for k, v in cats.items():
            print(f"  {k:14} {', '.join(v)}")
        return
    if not a.timeline or not a.out:
        ap.error("timeline and --out are required")

    tl = json.load(open(a.timeline))
    events = expand(tl["events"], tl.get("pack", "minimal"))
    g_all = float(tl.get("gain_db", 6))
    total = probe_duration(a.video) if a.video else (a.duration or max(
        e.get("until", e["t"] + 2) for e in events) + 0.5)

    inputs, filters, labels = [], [], []
    idx = 1 if a.video else 0
    for e in events:
        f = os.path.join(SOUNDS, e["pack"], e["cue"] + ".mp3")
        delay_ms = int(round(e["t"] * 1000))
        gain = g_all + float(e.get("gain_db", 0))
        if CUES[e["cue"]]["loop"]:
            hold = float(e.get("until", e["t"] + 3)) - e["t"]
            inputs += ["-stream_loop", "-1", "-i", f]
            chain = f"atrim=0:{hold:.3f},afade=t=out:st={max(hold-0.15,0):.3f}:d=0.15,"
        else:
            inputs += ["-i", f]
            chain = ""
        lab = f"s{len(labels)}"
        filters.append(f"[{idx}:a]aresample=48000,{chain}volume={gain}dB,"
                       f"adelay={delay_ms}:all=1,apad[{lab}]")
        labels.append(f"[{lab}]")
        idx += 1

    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    if a.video:
        cmd += ["-i", a.video]
    cmd += inputs
    mix_in = "".join(labels)
    n = len(labels)
    if a.video and has_audio(a.video):
        vg = float(tl.get("video_gain_db", 0))
        filters.append(f"[0:a]aresample=48000,volume={vg}dB[va]")
        mix_in = "[va]" + mix_in
        n += 1
    # normalize=0 keeps each cue at its set level; limiter prevents clipping.
    filters.append(f"{mix_in}amix=inputs={n}:normalize=0:duration=longest,"
                   f"alimiter=limit=0.79:level=false,atrim=0:{total:.3f}[mix]")
    cmd += ["-filter_complex", ";".join(filters)]
    if a.video:
        cmd += ["-map", "0:v", "-map", "[mix]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                "-shortest", a.out]
    else:
        cmd += ["-map", "[mix]", a.out]
    subprocess.run(cmd, check=True)
    print(f"wrote {a.out}  ({len(events)} sfx hits, {total:.2f}s)")


if __name__ == "__main__":
    main()
