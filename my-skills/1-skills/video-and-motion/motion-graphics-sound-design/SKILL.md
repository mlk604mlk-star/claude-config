---
name: motion-graphics-sound-design
description: Use inside video-production for professional 2D/2.5D motion graphics direction, animation timing, typography, transitions, sound-effect design, audio cue sheets and motion/audio quality review. Tool-agnostic; prefers lightweight workflows and verified connected tools.
---

# Motion Graphics & Sound Design

This skill is a specialist layer called by `video-production`. It does not replace the director, storyboard, production operator or final QA agents. Keep the workflow lean: choose only techniques and tools that improve this brief.

## 1. Creative intent before technique

Before designing motion, state:
- What should the viewer notice first?
- What should they feel?
- What is the one visual idea in this beat?
- What changes from the beginning to the end of the beat?
- What must remain readable on a phone?

Choose one motion personality for the project: clean/corporate, premium/restrained, energetic, playful, or emotional. Keep it consistent. Do not add effects just to demonstrate skill.

Default production preference when the brief is silent: vertical 9:16 for short-form social; clean 2D vector motion or restrained 2.5D; strong readable typography; no unnecessary 3D, complex simulations, or heavy rendering. Respect any explicit format/style override and existing brand assets.

## 2. Motion principles

Apply the animation principles selectively:
1. **Staging:** one dominant focal point per beat; reduce competing movement.
2. **Timing and spacing:** speed changes communicate weight and emotion; plan holds for reading.
3. **Ease:** entrances decelerate (ease-out), exits accelerate (ease-in), continuous movement uses ease-in-out. Avoid linear spatial movement except deliberate mechanical/progress motion.
4. **Anticipation:** a small preparatory movement before a major reveal, only when it improves clarity.
5. **Follow-through / overlap:** secondary elements settle shortly after the main element; avoid all elements starting/stopping together.
6. **Arcs:** use natural curved paths when appropriate; straight paths are valid for precise UI or graphic geometry.
7. **Secondary action:** add a shadow shift, small counter-movement, or supporting detail only if it reinforces the hero action.
8. **Exaggeration:** scale to the brand and material. Premium/corporate work uses restrained overshoot; playful work can exaggerate more.
9. **Appeal and consistency:** coherent proportions, rhythm, visual language, and motion personality.

Useful starting points, not rigid laws:
- Small UI/text accent: 120–250 ms.
- Main graphic entrance: 250–600 ms.
- Major reveal: 600–1200 ms.
- Reading hold: determined by word count and narration; never sacrifice legibility to hit a beat.
- Stagger related elements by roughly 40–100 ms; avoid making every layer move simultaneously.
- A premium/serious brand generally needs little or no overshoot. Use a spring only when the material/personality calls for it.

Do not copy UI micro-interaction durations blindly into full-screen video scenes. Judge the motion at the final frame rate and playback speed.

## 3. Typography and composition

- Treat Arabic as designed typography: preserve correct shaping, joining, RTL direction, punctuation placement and line breaks. Never fake Arabic by splitting glyphs or animating every letter unless explicitly requested.
- Use a clear hierarchy: one headline/hero phrase, then supporting copy. Emphasize only the key word or number.
- Sync kinetic typography to the actual voiceover words when speech exists; otherwise time it to the visual rhythm.
- Keep one idea per screen. Use sufficient contrast, safe margins and phone-size previews.
- Do not animate all words independently by default. Prefer phrase-level movement, mask reveals, scale/position changes, tracking, or a shape that becomes the next visual.
- Keep logos and brand assets exact. Never redraw, approximate, or omit a supplied logo.

## 4. Transitions and continuity

Prefer motivated transitions:
- shared-shape / match-shape morph;
- object-to-object transformation;
- camera move through a real graphic element;
- directional wipe using scene geometry;
- connected line, path, or color that carries into the next scene;
- purposeful cut on action or on a strong audio transient.

Use hard cuts when they strengthen the message or pace. Avoid random zooms, repeated whip-pans, glitch spam, generic slide transitions, and unrelated effects. Every transition must preserve spatial logic and visual continuity. Build a transition map in the storyboard: outgoing object → transformation/action → incoming object.

## 5. Sound effects as part of the animation

Create a sound cue sheet alongside the storyboard, not after final rendering. For each cue record: scene/timecode, visual trigger, sound role, texture, duration, intensity, stereo direction, source/tool, licence/status, and whether it overlaps voice.

Sound roles:
- **Whoosh / swipe:** directional travel or transition; duration and pan follow the movement.
- **Pop / soft snap:** small element appearing or scaling.
- **Impact / thump:** a meaningful landing, reveal or strong title; match perceived mass.
- **Click / tap / tick:** UI interaction, counter, marker or precise event.
- **Riser / reverse swell:** anticipation before a major reveal; resolve exactly at the visual event.
- **Shimmer / tonal accent:** polished logo, light or premium reveal; keep brief.
- **Mechanical / organic texture:** only when the visual material implies it.
- **Ambience:** subtle environmental bed only when it supports the scene.

Rules:
- Match sound size to visual size, speed to motion speed, direction to movement direction, and transient to the exact landing frame.
- A whoosh may begin slightly before movement to create anticipation; impacts should land on the frame the object settles.
- Use one hero sound per beat. Add secondary detail only if it remains distinct. Silence is a valid design choice.
- Avoid generic stock tech beeps, repeated loud whooshes, trailer booms, harsh clipping, and effects that compete with the message.
- Never put an impact over an important spoken word. Keep voice intelligibility first; duck or move SFX into pauses.
- Keep voice, SFX, ambience and optional music on separate stems until final mix.

## 6. Music policy

Music is opt-in, never assumed. If the user says no music, create no music bed, beat, melody, rhythmic synth or musical underscore. Use only requested voice and purposeful SFX. If music is allowed, choose it only after confirming the mood and licensing/source; do not silently substitute music for ambience.

## 7. Tool selection and resource discipline

Use only tools confirmed in the current connected-tool inventory and integration audit:
- ElevenLabs: use verified voice generation/voice tools for VO. Before any paid generation, estimate credits and obtain approval as required by the parent workflow.
- Searchable SFX library: use the connected sound-effects search tool when available; search by specific cue and return several relevant candidates. Verify source/licence before delivery.
- If ElevenLabs exposes an audio/SFX generation model in the current workspace, inspect its live model schema before using it. Do not assume a node type, model, parameter, or capability.
- Remotion / HyperFrames / FFmpeg: use only when actually connected and suitable. Prefer lightweight 2D vector, shape, text and transform animation over Blender/3D or GPU-heavy effects.
- Do not install packages, add MCP servers, or change permissions just to use a technique. Present any proposed dependency/config diff and get approval first.
- Do not download copyrighted music or sound assets without a clear licence. Record attribution and licence for every external asset.

## 8. Mix and technical QA

- Keep dialogue/VO intelligible and dominant. As a starting point, place supporting SFX noticeably below speech; lower or move them if they mask consonants.
- Use short fades to avoid clicks; check loop boundaries if the output loops.
- Measure final loudness and true peak with the available audio tools; do not report target values as measured results.
- Listen to the full render, not only the cue sheet. Check sync at the beginning, middle, end, and every major impact.
- Check mono compatibility, left/right direction, clipping, silence gaps, abrupt tails and voice masking.
- If measurement tools are unavailable, report loudness as NOT MEASURED rather than guessing.

## 9. Required outputs

For each relevant project:
1. Motion direction: style/personality, focal hierarchy, timing/easing language, typography and transition logic.
2. Timed storyboard/beat map with frame-accurate or timestamped movement notes.
3. SFX cue sheet with exact visual sync points and source/licence.
4. Mix notes and separate-stem plan.
5. Review notes: readability, pacing, continuity, sound sync, masking, technical issues.
6. Prioritised fixes: MUST FIX / SHOULD FIX / OPTIONAL.

The skill advises and reviews; it does not claim to have generated, rendered, installed, or tested anything unless the relevant tool actually did so.
