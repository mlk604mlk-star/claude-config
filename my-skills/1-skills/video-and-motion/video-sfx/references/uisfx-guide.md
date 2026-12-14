# UI SFX guide for video: packs, event-to-cue map, quick mixer

The user's standing rule: **every video uses sound effects from this library**, not random downloads or new synthesis. Audio is CC0 (free for commercial use, no attribution needed).

## Files

- `vendor/node_modules/uisfx/sounds.pack` (unpacks itself to `sounds/{pack}/{cue}.mp3` on first use; 44.1 kHz mono).
- `manifest.json`: duration, loop flag, default volume per cue.
- `scripts/quick_mix.py`: mixes cues onto a video, or renders an SFX-only track.

## Levels

Files are mastered quiet for UI: peaks between -5 and -11 dBFS, medians around -20 dB.
For video start at **+6 dB** (`gain_db: 6`). Zen and mechanical packs need +8 to +10.
With voice-over keep SFX 6 to 10 dB under the voice. The script ends with a limiter, so it never clips.

## Pick a pack per video style

| Video style | Pack |
| --- | --- |
| SaaS / product demo, clean UI walkthrough | `minimal`, `studio` |
| Premium promo, launch trailer, dramatic reveal | `cinematic` |
| Finance, luxury, media, Apple-like polish | `glass` |
| AI tool, tech, futuristic | `scifi` |
| Game, gamified learning, rewards | `arcade` |
| Kids, playful, casual mobile | `rubber`, `organic` |
| Wellness, calm, reading, focus | `zen`, `soft`, `dreamy` |
| Dev tools, hardware, keyboard-heavy | `mechanical` |

One main pack per video keeps it coherent. Mix a second pack only for an accent (for example `arcade` level-up at the finale).

## Video event -> cue

| On-screen event | Cue |
| --- | --- |
| Scene cut, slide-in, whoosh transition | `swipe`, `forward` (back transition: `back`) |
| Panel / card / modal appears | `open`, `expand` |
| Element disappears | `close`, `collapse` |
| Cursor click on a button | `press` (+ `release`), or `select` |
| Cursor hovers a highlight | `hover` (quiet) |
| Text typed character by character | `typing` with `repeat` + `every` (0.05 to 0.09 s) |
| Text / title pops in | `select`, `snap`, `reaction` |
| Item lands in place, grid aligns | `drop`, `snap`, `reorder` |
| Toggle switches | `toggle-on` / `toggle-off` |
| Checklist ticks | `check` |
| Chat bubble sent / received | `send` / `receive` |
| Notification badge, callout | `notification`, `mention` |
| Loading / AI thinking / rendering | `loading`, `processing`, `scanning` loops (stop with `until`) |
| Recording indicator | `recording` loop |
| Step 1, 2, 3 of a process | `progress-step`, `checkpoint` |
| Result revealed, task done | `success`, `complete` |
| Big finale, CTA, logo reveal | `achievement`, `level-up`, `bonus` |
| Stat or number counter hits target | `reward`, `streak` |
| Error, wrong way, before/after "bad" | `error`, `blocked`, `warning` |
| Price, buy, cart, discount | `add-to-cart`, `checkout`, `purchase`, `coupon` |
| Play / pause a clip inside the video | `play`, `pause`, `seek` |
| Lock / unlock, security feature | `lock`, `unlock` |
| Connect integration, device | `connect`, `disconnect` |
| Intro power-on, outro power-off | `wake`, `sleep` |

Do not stack more than 2 to 3 hits in the same 150 ms. Leave silence between beats; fewer, well-timed hits sound more premium.

## Mixing with ffmpeg (any video)

```bash
python3 scripts/quick_mix.py --list
python3 scripts/quick_mix.py timeline.json --video in.mp4 --out out.mp4
python3 scripts/quick_mix.py timeline.json --out sfx.wav --duration 30
```

```json
{
  "pack": "cinematic",
  "gain_db": 6,
  "video_gain_db": 0,
  "events": [
    {"t": 0.3, "cue": "open"},
    {"t": 1.0, "cue": "typing", "pack": "mechanical", "repeat": 8, "every": 0.08},
    {"t": 2.0, "cue": "processing", "until": 4.0},
    {"t": 4.0, "cue": "success"},
    {"t": 5.0, "cue": "level-up", "pack": "arcade", "gain_db": -2}
  ]
}
```

`t` is seconds. Loop cues hold until `until` and fade out over 150 ms. Video stream is copied untouched.

## Remotion

Copy the needed files into `public/sfx/` and place them with `<Sequence from={frame}><Audio src={staticFile('sfx/cinematic/success.mp3')} volume={2} /></Sequence>` (volume 2 is about +6 dB). For loops use `<Loop>` around the `<Audio>` inside a `<Sequence durationInFrames>` that matches the visible state. Alternatively render `sfx.wav` with the script and add it as one `<Audio>` track.

## HyperFrames / HTML compositions

Add `<audio>` elements pointing to the copied files, triggered at the same timestamps as the animation beats.
