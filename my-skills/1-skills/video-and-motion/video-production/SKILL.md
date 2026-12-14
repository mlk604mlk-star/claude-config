---
name: video-production
description: Use when the user asks for a video, motion graphic, advertisement or storyboard. Runs the video team (director, message reviewer, scriptwriter, storyboard planner, motion analyst, sound designer, tool operator, continuity and final QA) with verified tools and the user's brand and production rules.
---

# Video production

## 0. Pre-production (video-director)
Inspect brand assets, references and previous production instructions in the project first.
Confirm or default (and record): aspect ratio · duration · scene count · style · typography/brand assets ·
voiceover (language, dialect, voice) · **music allowed?** · SFX · generation tools actually connected
(check the live tool list, then `~/.claude/reports/integration-audit.md`) · continuity rules.
**Checkpoint:** Arabic summary of direction + paid generation count/cost → user approval.

## 1. Message
`marketing-message-reviewer` → approved message points and claims.

## 2. Script and storyboard
`scriptwriter` → `storyboard-planner` (sequential: storyboard needs the script timings).
In parallel with the storyboard: `motion-graphics-analyst` on references (if any); `sound-designer` cue sheet.
For every video task, load `motion-graphics-sound-design` for motion language, typography, transitions and sound-to-motion sync. Keep this as a specialist layer; do not add tools or dependencies unless needed and approved.

## 3. Production
`production-tool-operator` executes only verified tools: Remotion (`remotion:*`, `video-shotcraft`), HyperFrames MCP, ElevenLabs
(`creative_generate_*`; estimate paid runs first, poll status; never resubmit to retry), searchable SFX library if connected, ffmpeg. Every output listed with ffprobe.

## 4. Review
`visual-continuity-reviewer` and `motion-graphics-analyst` (our render) in parallel → apply MUST FIX →
`final-video-quality-reviewer` on the **actual rendered file**. Max 2 fix rounds, then report remaining issues.
Check visual quality and audio sync, voice masking, clipping and measured loudness.

## 5. Deliver
Arabic summary, file paths, specs table, measured loudness (or NOT MEASURED), asset sources/licences, generations used.

Never add music when prohibited. Never call a video complete without a rendered file that passed final QA.
