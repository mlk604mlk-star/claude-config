---
name: video-production
description: Use for making, editing, or critiquing a video - promos, product demos, shorts, explainers, video ads. Runs treatment, script, audio, build, render, analysis and QA with video-director, scriptwriter, sound-designer, video-analyst and quality-reviewer.
---

# Video production

## 1. Brief and references
- Collect: objective, platform(s), aspect ratio, duration, deadline, brand assets, CTA.
- If there are reference videos, send them to `video-analyst` first (beat map + specs).

## 2. Direction
- `video-director` writes the treatment, shot list, route and briefs.
- **Checkpoint**: show the user the treatment + shot list. Get approval and spend approval.

## 3. Script and sound (parallel)
- `scriptwriter` → timed script and on-screen text.
- `sound-designer` → cue sheet; after script lock, voiceover + SFX + music.

## 4. Build
Pick per the director's route:
- **Remotion**: `remotion:remotion-create`, `remotion:remotion-best-practices`,
  `video-shotcraft` for cinematic product shots; render with `remotion:remotion-render`.
- **HyperFrames (HeyGen)**: hosted project via the HyperFrames MCP (`compose`, then
  `render_video`). From a CLI agent, `compose`/`render_video` may be refused; use the local
  HyperFrames skills or Remotion instead.
- **Generated clips/images**: ElevenLabs `creative_generate_video` / `creative_generate_image`;
  poll `creative_get_flow_run_status`, never re-submit to retry.
- **Assembly / encode**: ffmpeg (`ffmpeg-llm:ffmpeg-command`).

Default social export: H.264 High, yuv420p, 30 fps, AAC 48 kHz, -14 LUFS, `+faststart`.

## 5. Captions
- Transcribe with WhisperAI MCP or `remotion:remotion-captions`; proofread every line.
- Keep text out of platform UI zones (bottom ~20% and right edge on vertical video).

## 6. Review
- `video-analyst` reviews the cut → prioritised fix list. Apply must-fixes.
- `quality-reviewer` gives the verdict.

## 7. Deliver
- Final files + specs table (ffprobe) + measured loudness + list of all asset sources and
  licences. Write a handoff if the project continues.
