---
name: my-video-platform
description: Master orchestrator for local video production in the user's my-video project (Remotion, Motion Canvas, Manim, Mo.js). Trigger whenever the user asks to create, generate, or produce a video, motion graphics, or commercial inside "my-video", "منصة ماي فيديو", or for a brand like المصعبي للتسويق (Al-Musabi Marketing), or when uploading reference videos to extract motion templates and sound effects. Automatically applies the default Arabic font (Aref Ruqaa), loads brand identity from brands/, enforces sound-effects-only pacing without background music, and coordinates motion-design, mojs, manim, motion-canvas, 3d-force-graph, and motion-templates skills.
---
# My-Video Local Production Platform

Core pipeline for generating programmatic 2D/3D motion graphics and commercial videos inside the user's local Windows project `my-video` (Remotion / Motion Canvas / Manim / Mo.js) rather than cloud video generators.

## Default Environment & Rules

- **Project Root**: `my-video/` (local Remotion/Node.js & Python workspace on Windows).
- **Default Arabic Font**: Always use **Aref Ruqaa** (`fonts/ArefRuqaa-Regular.ttf` and `fonts/ArefRuqaa-Bold.ttf`) with proper RTL shaping unless the user specifies another font.
- **Brand Assets & Data**: Read brand identity, colors, packages, and media paths from `brands/<brand-name>/`. For **المصعبي للتسويق (Al-Musabi Marketing)**:
  - Primary Brand Color: `#FF701B` (Orange)
  - Secondary / Background: `#1A1A1A` (Charcoal/Black) and `#FFFFFF` (White)
  - Visual Theme: Clean 2D/3D motion graphics with RTL Arabic kinetic typography and the Sad logo.
- **Audio Rule**: Favor **sound-effect-driven pacing (SFX only)** without background music. Specify exact SFX cues (whoosh, pop, click, impact, riser) mapped to keyframes/frames for Freesound/local SFX integration.
- **Exclusion Rule**: Never route these requests to cloud text-to-video generation unless explicitly requested; always output ready-to-run project code, scene files, timeline choreography, and SFX cue sheets for `my-video`.

## Workflow

1. **Check Templates & Sub-Skills**:
   - Load `motion-templates` (if saved) to reuse extracted reference motion recipes.
   - Coordinate with `motion-design` for timing/easing principles, and select the target engine (`Remotion` TSX by default in `my-video`, or `motion-canvas`, `mojs`, `manim`, `3d-force-graph` when requested).
2. **Apply Brand & Font Automatically**:
   - Inject `Aref Ruqaa` font styling and RTL direction (`dir="rtl"`).
   - Apply the requested brand's palette and details automatically without asking the user to repeat brand colors or font rules.
3. **Deliver Complete Production Package**:
   - Provide the complete scene code ready to paste into `my-video/src/`.
   - Include a frame-accurate **SFX Cue Sheet** listing every sound effect, timestamp/frame, and Freesound search keyword.
   - Remind the user which brand media files from `brands/<brand-name>/` to place in `public/` if external images/videos are referenced.

## Reference Video Ingestion Mode

When the user uploads reference videos to learn from:
1. Analyze transitions, camera movements, text kinetic motion, pacing, and sound effects (ignoring original brand colors/logos).
2. Save each video as a separate numbered template (`Template #01`, `Template #02`, etc.) inside the `motion-templates` skill using `skill-updater` so it persists across all future chats.
