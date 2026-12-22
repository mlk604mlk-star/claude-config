---
name: video-production
description: Use when the user asks for a video, motion graphic, advertisement or storyboard. Takes the brief, gets the script and a voice sample approved, builds with verified tools and ready-made assets, checks the rendered file and delivers a phone copy.
---

# Video production

Runs in the main session. Load `motion-graphics-sound-design` for motion, typography, transitions and sound sync.

## 1. Brief
Look at brand assets, references and earlier production notes first. Then ask in ONE short Arabic message for whatever is missing:
goal · platform and aspect ratio · duration · dialect and voice · **music allowed?** · reference the user likes.
Check which tools are really connected. State the paid generation count and cost.

## 2. Script and voice sample (gate)
Write the script with timings. Check every claim, name, place and number with the user.
Make one short voice sample (5-7 s) in the requested dialect. **Do not build scenes before the user approves both.**

## 3. Storyboard and assets
Scene list timed to the approved voice. For each scene pick assets before building:
- 3D: ready-made realistic models from free licensed libraries. Never model from scratch.
- SFX: real recorded sounds. Never synthesize them; do not use `sfx-maker`.
- Transitions: ready-made presets.
If a library is not reachable, tell the user which one to allow instead of building a substitute. Record source and licence.

## 4. Production
Use only verified tools (Remotion, HyperFrames, ElevenLabs, ffmpeg). Estimate paid runs first; never resubmit to retry.
Show one key scene before rendering the full video when the style is new.
Mix: voice first, SFX ducked under speech (sidechain), about -14 LUFS for social.

## 5. Check the rendered file
Look at frames across the whole file: Arabic text joined and correct, nothing overlapping or clipping (for example wheels
inside a car body), lights that really light the scene. Check sync, voice clarity and measured loudness.
Fix, then re-check. Max 2 rounds, then report what remains.

## 6. Deliver
- Master file plus a phone copy: H.264, yuv420p, `+faststart`, about 20 MB or less. Send it as a file card.
- Short Arabic summary: specs, measured loudness (or NOT MEASURED), asset sources and licences, credits used.
- Small edits change only what was asked; keep everything else identical.

Never add music when prohibited. Never call a video complete without a rendered file that was checked.
