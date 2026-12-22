# my-skills

All of the user's skills in one place — every skill that was installed (GitHub, claude.ai uploads, Claude's built-in and plugin skills). Three folders:

| Folder | What goes in it |
|---|---|
| `1-skills/` | Every skill (256), grouped by field (below). |
| `2-design-prompts/` | Empty for now: ready-made design and image/video prompts. |
| `3-scene-references/` | Empty for now: reference images, frames and scenes that improve video production. |

**You never need to type a skill name.** Ask in plain words ("I want a 30-second ad video") and Claude picks the skill.

`scripts/install.sh` copies the skills to `~/.claude/skills/` so they load in each new session. Skills listed in
`provided-by-claude.txt` are already supplied by Claude itself, so they are kept here as a full copy and not installed twice.

Origin key: **custom** = written for this workspace · **upload** = your claude.ai "My Uploads" · **library** = marketing skill library
([coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills), MIT) · **anthropic** = Claude built-in ·
**plugin** = plugin from the Anthropic directory (its LICENSE is inside the folder).

## `1-skills/video-and-motion/` — Video, motion graphics (2D/3D), Remotion, ffmpeg, sound effects

| Skill | Origin | Use it for |
|---|---|---|
| `ffmpeg-command` | plugin | Use when the user describes a video or audio operation in natural language and needs the corresponding FFmpeg command — transcoding, trimmin… |
| `image` | library | When the user wants to create, generate, edit, or optimize marketing images, or asks which approach to take (generate, design, or photograph… |
| `motion-graphics-sound-design` | custom | Use inside video-production for professional 2D/2.5D motion graphics direction, animation timing, typography, transitions, sound-effect desi… |
| `motion-templates` | upload | Reference library of extracted motion graphics templates, choreography recipes, transitions, kinetic typography, and SFX patterns for local … |
| `my-video-platform` | upload | Master orchestrator for local video production in the user's my-video project (Remotion, Motion Canvas, Manim, Mo.js). Trigger whenever the … |
| `remotion-best-practices` | plugin | Router for all Remotion skills |
| `remotion-captions` | plugin | Transcribing, displaying and animating captions |
| `remotion-create` | plugin | Create a new Remotion video |
| `remotion-docs` | plugin | Search Remotion documentation |
| `remotion-interactivity` | plugin | Structure Remotion markup for interactivity |
| `remotion-maps` | plugin | Remotion Map animation knowledge |
| `remotion-markup` | plugin | Content, animation and effects best practices |
| `remotion-multimedia` | plugin | Interacting with Mediabunny |
| `remotion-render` | plugin | Export a Remotion video |
| `remotion-saas` | plugin | Build an app with Remotion |
| `remotion-studio` | plugin | Preview a Remotion video |
| `remotion-upgrade` | plugin | Upgrade Remotion, and related packages |
| `sfx-maker` | upload | Generate original sound effects (whoosh, pop, click, tick, ding, impact, riser) as WAV files for motion graphics and ads. Use when a video n… |
| `video` | library | When the user wants to create video with AI tools or code, or asks which approach to use (screen recording, AI avatar, generated, or templat… |
| `video-production` | custom | Use when the user asks for a video, motion graphic, advertisement or storyboard. Brief, approved script and voice sample, ready-made assets, checked render, phone copy. |
| `video-sfx` | upload | Default sound-effects skill for every video the user asks for (promo, explainer, reel, screencast, HyperFrames, Remotion, After Effects, Pre… |
| `video-shotcraft` | plugin | Create cinematic product videos from shot recipe cards, a validated template, and code/audio assets (Remotion + real page screenshots + 2.5D… |
| `watch-video` | plugin | Make Claude "watch" a video — local file, public URL (yt-dlp), or Jira attachment (fully automated when an Atlassian API token is configured… |
| `slack-gif-creator` | anthropics/skills | Knowledge and utilities for creating animated GIFs optimized for Slack. Provides constraints, validation tools, and animation concepts. Use … |
| `blender-addon-development` | EL4CTEO/blender-skills | Write or debug a Blender add-on or extension with an operator, panel, bpy.props, preferences or modal tools. Use for registration errors, ma… |
| `blender-animation` | EL4CTEO/blender-skills | Animate Blender objects and rigs with keyframes, F-curves, action slots and NLA clips. Retarget Mixamo or BVH mocap, bake a control rig to a… |
| `blender-asset-qa` | EL4CTEO/blender-skills | Inspect a Blender mesh for z-fighting, floating parts, flipped normals, holes, UV defects, skin weights and missing textures. Use to review … |
| `blender-camera-framing` | EL4CTEO/blender-skills | Fit a new Blender camera or check shot framing across animation frames. Use for cropped subjects, safe areas, copy space, portrait or orthog… |
| `blender-character-rigging` | EL4CTEO/blender-skills | Build and fit Blender armatures, Rigify metarigs and game skeletons. Use for IK/FK, skinning, weight painting, deform bones and stress poses… |
| `blender-clothing` | EL4CTEO/blender-skills | Make Blender clothing follow a character through poses and body morphs. Use for a shirt, pants or layered outfit, transfer skin weights, hid… |
| `blender-compositing` | EL4CTEO/blender-skills | Finish a Blender render in the compositor. Inspect scene effects, composite a still background plate with alpha, adjust scene-linear exposur… |
| `blender-core` | EL4CTEO/blender-skills | Run bpy in Blender 5.2 LTS or 5.3 through live MCP or a headless CLI. Inspect a .blend, find installed tools, resolve context and API errors… |
| `blender-environment-kits` | EL4CTEO/blender-skills | Build Blender terrain from noise or a heightmap, scatter trees and rocks by slope and height, export biome masks, or check modular wall and … |
| `blender-export-pipelines` | EL4CTEO/blender-skills | Export Blender assets to Unity, Unreal Engine, Roblox, Godot or the web using FBX, glTF/GLB and USD presets. Use for axes, scale, skeletal m… |
| `blender-facial-shapekeys` | EL4CTEO/blender-skills | Set up Blender shape keys and facial rigs. Use for ARKit blendshapes, lip-sync visemes, mirrored expressions, corrective morphs and drivers.… |
| `blender-game-optimization` | EL4CTEO/blender-skills | Reduce triangle count, draw calls and texture memory for Blender game assets. Measure mobile, web, VR or desktop budgets, clean meshes, make… |
| `blender-gaussian-splats` | EL4CTEO/blender-skills | Inspect and import 3D Gaussian splat scans from PLY or SPZ in Blender. Check point budgets, opacity, rotation and spherical harmonics, then … |
| `blender-geometry-nodes` | EL4CTEO/blender-skills | Build or debug Blender Geometry Nodes tools, procedural modifiers, fields and attributes. Use to inspect sockets, wire a node tree from JSON… |
| `blender-hair-grooming` | EL4CTEO/blender-skills | Groom hair, fur or a beard on a Blender surface. Use for scalp masks, guide curves, interpolated children, curl, clumping, strand materials … |
| `blender-hardsurface-modeling` | EL4CTEO/blender-skills | Model hard-surface props, furniture, vehicles and mechanical parts in Blender. Choose a bevel, boolean, subdivision and weighted normals sta… |
| `blender-interchange-qa` | EL4CTEO/blender-skills | Re-import a delivered GLB, FBX, USDZ or other mesh export in a clean Blender process. Compare dimensions, triangles, UVs, materials, skin, m… |
| `blender-lighting-lookdev` | EL4CTEO/blender-skills | Set up Blender studio lighting, HDRI environments, three-point rigs, product backdrops and looping turntables. Use to judge materials under … |
| `blender-pbr-materials` | EL4CTEO/blender-skills | Wire a PBR material from texture maps or a measured preset in Blender. Use for Principled BSDF, metal and roughness values, ORM packing, col… |
| `blender-pipeline-automation` | EL4CTEO/blender-skills | Batch convert a folder of FBX, GLB, OBJ, USD or .blend files in headless Blender. Inventory a library, run a skill over multiple files, shar… |
| `blender-rendering` | EL4CTEO/blender-skills | Render stills, animation frames or previews in Blender Cycles, EEVEE or Workbench. Use for GPU selection, denoising, samples, color manageme… |
| `blender-retopology-uv` | EL4CTEO/blender-skills | Retopologize a Blender sculpt or scan, unwrap UVs, pack islands, set texel density in px/m or prepare a lightmap. Choose manual edge flow, Q… |
| `blender-scene-setup` | EL4CTEO/blender-skills | Organize a Blender scene by units, naming conventions, origins and collections. Audit transforms and missing files, append or link libraries… |
| `blender-sculpting` | EL4CTEO/blender-skills | Sculpt organic forms and creatures in Blender. Use for multires detail, voxel remesh, dyntopo, masks, face sets and procedural sculpt operat… |
| `blender-simulation` | EL4CTEO/blender-skills | Simulate Blender cloth draping, rigid body collisions, soft fabric, hair dynamics, fluids or smoke. Use for pinning, colliders, cache baking… |
| `blender-stylized-npr` | EL4CTEO/blender-skills | Create anime, cartoon or cel shading in Blender. Use for toon bands, rim lighting, ink outlines, inverted hulls, Line Art, Grease Pencil and… |
| `blender-texture-baking` | EL4CTEO/blender-skills | Bake a normal map, AO, curvature, thickness, ID or PBR texture set in Blender Cycles. Transfer high-poly sculpt detail to a low-poly mesh or… |
| `blender-texturing` | EL4CTEO/blender-skills | Add wear, grime, dust, rust or roughness variation to Blender materials. Place a decal or sticker, build trim sheets and tileable surfaces, … |
| `blender-time-of-day` | EL4CTEO/blender-skills | Light a Blender scene for dawn, golden hour, sunset, a moonlit night with stars, or overcast skies. Set sun and sky, exposure, volumetric fo… |
| `blender-video-editing` | EL4CTEO/blender-skills | Edit rendered shots, footage, music, titles and crossfades into an MP4 or image sequence in Blender's VSE. Track features and solve a camera… |
| `blender-weather-fx` | EL4CTEO/blender-skills | Create looping rain, falling snow, ash or embers in Blender. Add wet surfaces, puddles, ripples, snow cover and storm lightning, with geomet… |
| `blender-workflow-recipes` | EL4CTEO/blender-skills | Plan complete multi-stage Blender projects such as a game-ready character from an AI generated mesh, a baked prop with LODs, a Roblox access… |
| `threejs-animation` | CloudAI-X/threejs-skills | Keyframe, skeletal and morph-target animation, procedural motion and clip blending, on WebGL or with WebGPU and TSL. Use when animating obje… |
| `threejs-asset-pipeline` | CloudAI-X/threejs-skills | Shrinking glTF assets for three.js with gltf-transform: inspect, validate and optimize commands, Draco, meshopt and quantization, KTX2, WebP… |
| `threejs-fundamentals` | CloudAI-X/threejs-skills | Three.js scene setup: scenes and fog, cameras, the renderer and tone mapping, the animation loop, object hierarchies, transforms, core math … |
| `threejs-geometry` | CloudAI-X/threejs-skills | Creating and shaping three.js geometry: built-in shapes, 3D text, vertex buffers and attributes, merging, instancing, batching, point clouds… |
| `threejs-interaction` | CloudAI-X/threejs-skills | Picking with raycasting, camera controls, transform gizmos, drag, hover and box selection for three.js, identical under WebGL and WebGPU. Us… |
| `threejs-lighting` | CloudAI-X/threejs-skills | Light types and physical units, shadow maps, HDR environment lighting, light probes, and lighting performance, on WebGL or with WebGPU and T… |
| `threejs-loaders` | CloudAI-X/threejs-skills | Loading three.js assets: glTF with Draco, meshopt and KTX2 compression, other model formats, textures, HDR and EXR environments, progress, c… |
| `threejs-materials` | CloudAI-X/threejs-skills | Choosing and configuring three.js materials - unlit, diffuse, specular, PBR, toon, point and line materials - shared properties like blendin… |
| `threejs-performance` | CloudAI-X/threejs-skills | Measuring and optimizing three.js speed: render statistics, memory counters, fewer draw calls via merging, instancing, batching and LOD, fil… |
| `threejs-postprocessing` | CloudAI-X/threejs-skills | Three.js post-processing: composer pass chains, built-in renderer effects, and the WebGPU/TSL node pipeline — bloom, depth of field, ambient… |
| `threejs-react-three-fiber` | CloudAI-X/threejs-skills | Building three.js scenes from React with React Three Fiber and drei: renderer setup, the scene graph as JSX, frame-loop, state and loading h… |
| `threejs-shaders` | CloudAI-X/threejs-skills | Custom GLSL vertex and fragment shaders: uniforms, varyings, shader chunks, extending built-in materials, instanced attributes, plus the sam… |
| `threejs-textures` | CloudAI-X/threejs-skills | Three.js textures: image loading, color spaces, UV channels and transforms, texture types from canvas to HDR and KTX2, render targets, textu… |
| `map-history-video` | pandeymynk/map-history-video-skill v1.0.0 | Make complete YouTube explainer videos about history, geography and economics in the "animated map documentary" style — e.g. "Why Haiti is p… |
| `historical-video-standards` | custom (user rules) | The user's standing rules for any history video for YouTube (long video or Short), on top of map-history-video, video-production or any othe… |
| `veo-3.2-prompter` | pexoai/pexo-skills 0.3.12 | Expert prompt engineering for Google Veo 3.2 (Artemis engine). Use when the user wants to generate a video with Veo 3.2, needs help crafting… |
| `seedance-2.0-prompter` | pexoai/pexo-skills 0.3.12 | Expert prompt engineering for Seedance 2.0. Use when the user wants to generate a video with multimodal assets (images, videos, audio) and n… |
| `3d-modeling-topology` | custom (user rules) | The user's standing 3D modeling standard (veteran 3D artist approach). Use whenever building, reviewing or fixing any 3D model or scene… |
| `3d-character-rigging` | custom (user rules) | The user's standing character rigging standard (technical artist approach). Use whenever rigging, skinning, posing or animating any 3D character… |

## `1-skills/marketing-strategy/` — Marketing strategy, plans, launch, pricing, psychology, partnerships

| Skill | Origin | Use it for |
|---|---|---|
| `behavior-diagnosis` | plugin | Diagnoses why a target behaviour is not happening (start a trial, connect data, upgrade, invite a teammate, reorder) using the COM-B model a… |
| `campaign-plan` | plugin | Generate a full campaign brief with objectives, audience, messaging, channel strategy, content calendar, and success metrics. Use when plann… |
| `co-marketing` | library | When the user wants co-marketing partners or joint campaigns, or asks whether a partner fits, a size mismatch matters, or how to split work … |
| `community-marketing` | library | When the user wants to build or grow an online community, or asks whether a community is worth it, where to host it, or why members stay qui… |
| `dark-pattern-check` | plugin | Checks a flow or element against a dated register of US, EU and UK consumer-protection rules. Covers countdowns, stock and activity messages… |
| `events` | library | When the user wants to plan, run, sponsor, or speak at events, or asks whether an event or booth is worth the money: webinars, conferences, … |
| `evidence-check` | plugin | Grades psychology claims used in marketing against the original studies, replications, meta-analyses and field results in a cited evidence l… |
| `influencer-marketing` | library | When the user wants creator, influencer, or ambassador partnerships, or asks which creators fit, what to pay, which rights to buy, or whethe… |
| `launch` | library | When the user wants to plan a product or feature launch, or asks whether it's ready, when to announce, or how to get noticed: Product Hunt, … |
| `marketing-council` | library | When the user wants several expert takes on a marketing decision, or asks what a famous marketer would say about it: a simulated board (Seth… |
| `marketing-ideas` | library | When the user wants marketing ideas or growth tactics for a software product, or asks what to try to get attention or the next customers wit… |
| `marketing-loops` | library | When the user wants a recurring marketing job an AI agent runs on a cadence or trigger, or asks what a weekly or daily automated check shoul… |
| `marketing-plan` | library | When the user wants a full marketing or go-to-market plan for a client, an advised company, or their own product, or asks how to sequence or… |
| `marketing-psychology` | library | When the user wants to apply psychology to marketing, or asks why buyers behave or value things as they do, or whether a persuasion tactic i… |
| `marketing-workflow` | custom | Use when the user asks for a marketing strategy, campaign, launch, positioning or content plan. Runs discovery, research by the marketing an… |
| `offers` | library | When the user wants to design or improve the offer itself, or asks why it isn't selling or how to add urgency honestly: value stacking, bonu… |
| `persuasion-audit` | plugin | Audits an existing page, email, paywall, ad text or onboarding screen for the influence levers it uses. Each lever is quoted, given an evide… |
| `price-framing` | plugin | Reads how prices are presented, with the arithmetic shown. Takes price points, tier tables, plan features, monthly and annual prices, discou… |
| `pricing` | library | When the user wants to set pricing and packaging, or asks what to charge, whether to raise prices, or how to move existing customers: tiers,… |
| `product-marketing` | library | When the user wants to create or update the product marketing context doc (.agents/product-marketing.md), or asks what belongs in it or whet… |
| `public-relations` | library | When the user wants press and media coverage, or asks what to say to a reporter, whether a story is newsworthy, or how to handle a crisis: p… |
| `referrals` | library | When the user wants referral and affiliate programs or word of mouth, or asks what to reward, how much to pay, or which loop to start with: … |
| `reverse-engineer-marketing` | library | When the user wants to know how another company grew and what to copy, or asks what a competitor did and when: a dated log of their moves ag… |

## `1-skills/ads-content-social/` — Ads, copy, content, social media, Instagram, email, SMS

| Skill | Origin | Use it for |
|---|---|---|
| `ad-creative` | library | When the user wants to write or judge ad creative, or asks which ad, hook, or angle to run or kill: headlines, primary text, and variations … |
| `ads` | library | When the user wants to plan, run, or fix paid ads on Google, Meta, and LinkedIn, or asks a judgement call on them: are ads worth it, which c… |
| `brand-review` | plugin | Review content against your brand voice, style guide, and messaging pillars, flagging deviations by severity with specific before/after fixe… |
| `cold-email` | library | When the user wants to write or run B2B cold outbound, or asks whether an opener, reason to reach out, or email works or why nobody replies:… |
| `content-creation` | plugin | Draft marketing content across channels — blog posts, social media, email newsletters, landing pages, press releases, and case studies. Use … |
| `content-strategy` | library | When the user wants to plan content, or asks which topic or piece to prioritize, what to write about, or why posts bring no customers: topic… |
| `copy-editing` | library | When the user wants to edit, tighten, proofread, or refresh existing copy, or asks whether to keep, cut, or change a line in it, without rew… |
| `copywriting` | library | When the user wants to write or rewrite page copy (homepage, landing, pricing, feature), or asks which headline, promise, or message to lead… |
| `draft-content` | plugin | Draft blog posts, social media, email newsletters, landing pages, press releases, and case studies with channel-specific formatting and SEO … |
| `email-sequence` | plugin | Design and draft multi-email sequences with full copy, timing, branching logic, exit conditions, and performance benchmarks. Use when buildi… |
| `emails` | library | When the user wants to create or improve automated email sequences, or asks what to send, when, or whether an email or flow is working: welc… |
| `humanizer` | plugin | Rewrite AI-sounding text so it reads like the writer without changing what it says.\nUse when editing or reviewing prose for AI tells: not-X… |
| `instagram-configure` | plugin | Explains how to connect an Instagram account to Claude through this plugin's connector, checks whether it is connected, and covers disconnec… |
| `instagram-inbox` | plugin | Read, triage and answer Instagram DMs and comments. With the Instagram connector signed in, lists the conversations and comments waiting for… |
| `lead-magnets` | library | When the user wants to plan or improve a lead magnet, or asks what to give away for emails or how much to ask in return (gating, form fields… |
| `popups` | library | When the user wants to create or improve popups, modals, slide-ins, sticky bars, and banners, or asks whether one will help or annoy and whe… |
| `sms` | library | When the user wants SMS, MMS, or WhatsApp marketing, or asks whether texting is worth it or a message is allowed: abandoned cart, win-back, … |
| `social` | library | When the user wants organic social content for LinkedIn, X, Instagram, TikTok, or Facebook, or asks what to post, which format to favor, or … |

## `1-skills/seo-website-conversion/` — SEO, website structure, conversion, signup, app stores

| Skill | Origin | Use it for |
|---|---|---|
| `ai-seo` | library | When the user wants to get cited and recommended in AI answers (ChatGPT, Perplexity, AI Overviews), or asks why AI cites a competitor, which… |
| `aso` | library | When the user wants to audit or optimize an App Store or Google Play listing, or asks which title, keywords, or screenshots to pick or why d… |
| `competitors` | library | When the user wants to create or audit comparison and alternative pages ('X vs Y', 'X alternative', 'best X alternatives'), or asks what a p… |
| `cro` | library | When the user wants more conversions from a page or form, or asks why a page isn't converting, what to change first, or whether to add or re… |
| `directory-submissions` | library | When the user wants to list a product in startup, SaaS, AI, MCP, and review directories, or asks which directories are worth it or whether l… |
| `free-tools` | library | When the user wants to plan or build a free tool as marketing, or asks whether a tool idea is worth building or which one to pick: calculato… |
| `link-building` | library | When the user wants backlinks and mentions that lift rankings and AI citations, or asks how to get sites to link, whether a link tactic is s… |
| `marketing-seo-audit` | plugin | Run a comprehensive SEO audit — keyword research, on-page analysis, content gaps, technical checks, and competitor comparison. Use when asse… |
| `onboarding` | library | When the user wants better onboarding and activation, or asks why new users don't stick or what the first session should do: first-run exper… |
| `paywalls` | library | When the user wants to create or improve in-app paywalls and upgrade moments, or asks when or how hard to ask free users to pay (after they'… |
| `programmatic-seo` | library | When the user wants SEO pages at scale from templates and data, or asks whether a page set will rank or look thin: location, integration, co… |
| `schema` | library | When the user wants to add, fix, or validate schema markup (JSON-LD), or asks which type fits a page or whether some markup is allowed: prod… |
| `seo-audit` | library | When the user wants to audit or diagnose SEO, or asks why traffic dropped, a page won't rank, or whether a setup like canonicals, hreflang, … |
| `signup` | library | When the user wants better signup, registration, and trial start flows, or asks which fields or steps to cut or whether to require a card: S… |
| `site-architecture` | library | When the user wants to plan or restructure a website, or asks which pages they need or where something belongs: hierarchy, navigation, URL s… |

## `1-skills/analytics-sales/` — Analytics, tracking, A/B tests, reports, sales

| Skill | Origin | Use it for |
|---|---|---|
| `ab-testing` | library | When the user wants to plan, run, or read A/B tests, or asks a judgement call on one: is the result real, can we stop, which version won, is… |
| `analytics` | library | When the user wants to set up or audit analytics, or asks whether a metric or number is calculated right, what to track, or how to name even… |
| `attribution` | library | When the user wants to work out which marketing drives revenue, or asks whether a channel is really working, which numbers to trust, or how … |
| `churn-prevention` | library | When the user wants to reduce churn, or asks why customers cancel, whether to offer a discount or pause: cancellation flows, exit surveys, s… |
| `conversion-tracking` | library | When the user wants to set up, audit, or fix conversion tracking to Google Ads, Meta, GA4, LinkedIn, and TikTok, or asks why conversions are… |
| `performance-report` | plugin | Build a marketing performance report with key metrics, trend analysis, wins and misses, and prioritized optimization recommendations. Use wh… |
| `prospecting` | library | When the user wants to find and qualify prospects for outbound, or asks who to target first, which signal to prioritize, or where to spot bu… |
| `revops` | library | When the user wants to design revenue operations, or asks when a lead is ready for sales or why sales and marketing disagree on lead quality… |
| `sales-enablement` | library | When the user wants sales collateral, or asks what to give a champion or rep, or how to answer an objection or make the case: decks, one-pag… |

## `1-skills/research/` — Research: social platforms, competitors, customers, deep research

| Skill | Origin | Use it for |
|---|---|---|
| `competitive-brief` | plugin | Research competitors and generate a positioning and messaging comparison with content gaps, opportunities, and threats. Use when building sa… |
| `competitor-profiling` | library | When the user wants to research competitors into dated profiles, or asks what a rival charges, claims, or is doing, or whether a conclusion … |
| `customer-research` | library | When the user wants to run or synthesize customer research, or asks what customer quotes, reviews, or feedback really mean, what is safe to … |
| `deep-research` | anthropic | Use this skill when the user's prompt requires (1) researching a topic across multiple sources, comparing options or alternatives, analyzing… |
| `research-synthesis` | plugin | Synthesize user research into themes, insights, and recommendations. Use when you have interview transcripts, survey results, usability test… |
| `social-platform-research` | custom | Use for research on Facebook, Instagram, X and the public web about a topic, brand, competitor or audience. The research lead picks only the… |
| `user-research` | plugin | Plan, conduct, and synthesize user research. Trigger with "user research plan", "interview guide", "usability test", "survey design", "resea… |

## `1-skills/design-and-ux/` — Design and UX: layout, colour, typography, motion, design reviews

| Skill | Origin | Use it for |
|---|---|---|
| `accessibility-review` | plugin | Run a WCAG 2.1 AA accessibility audit on a design or page. Trigger with "audit accessibility", "check a11y", "is this accessible?", or when … |
| `anti-slop` | plugin | Rejects glassmorphism, rainbow CTAs, cartoon empty states, and SaaS visual clutter. Use when reviewing AI-generated UI, polishing visuals, o… |
| `colour-palette` | plugin | Applies 60-30-10 colour distribution and elevation via borders then soft shadows. Use when choosing surfaces, accents, borders, shadows, or … |
| `defaults` | plugin | Intelligent defaults and draft persistence so users avoid blank busywork. Use when designing forms, dropdowns, preferences, or saving draft … |
| `design-critique` | plugin | Get structured design feedback on usability, hierarchy, and consistency. Trigger with "review this design", "critique this mockup", "what do… |
| `design-handoff` | plugin | Generate developer handoff specs from a design. Use when a design is ready for engineering and needs a spec sheet covering layout, design to… |
| `design-system` | plugin | Audit, document, or extend your design system. Use when checking for naming inconsistencies or hardcoded values across components, writing d… |
| `empty-states` | plugin | Builds actionable empty and filtered-zero states with clear CTAs. Use when building empty views, onboarding zeros, or no-search-results scre… |
| `errors` | plugin | Writes error copy that never blames the user and always offers recovery. Use when writing errors, toasts, failure states, or support-facing … |
| `forms` | plugin | Blur-first validation, instant error clear, fewer fields, clickable submit. Use when building forms, inputs, wizards, or fixing validation U… |
| `icon-buttons` | plugin | Collapses labeled toolbar controls to square icon buttons with required tooltips and shortcut kbd. Use when building toolbars, icon-only but… |
| `keyboard` | plugin | Full keyboard access, visible focus rings, and focus trap/restore for overlays. Use when building interactive UI, modals, shortcuts, or acce… |
| `labels` | plugin | Requires visible labels on every input; placeholders only for format hints. Use when building form fields, fixing a11y labeling, or reviewin… |
| `loaders` | plugin | Chooses loaders by duration — none under 100ms, inline to 1s, skeletons beyond. Use when adding spinners, skeletons, async fetches, or fixin… |
| `motion` | plugin | Defines duration tokens, easing, and which properties may animate. Use when adding CSS transitions, keyframes, motion tokens, or reviewing d… |
| `page-patterns` | plugin | Names one locked page pattern (list, detail, form, dashboard, settings, board, calendar, split pane, analytics, inbox) before any new page i… |
| `reduced-motion` | plugin | Honors prefers-reduced-motion with instant or opacity-only fallbacks. Use when adding animation, transitions, parallax, autoplay, or accessi… |
| `setup-ui-ux-skills` | plugin | Configure this repo for VectorLab UI/UX skills: aesthetic reference, banned anti-patterns, accessibility target, microcopy voice, and icon l… |
| `spacing` | plugin | Enforces optical alignment, 4/8pt spatial rhythm, and container/line-length constraints. Use when laying out screens, aligning icons to text… |
| `surfaces` | plugin | Routes tasks to inline edit, slide-over, or a page; requires named destructive confirmation and zero layout shift on single-field edits. Use… |
| `transitions` | plugin | Enter/exit patterns for overlays and lists without layout jump. Use when animating drawers, dialogs, popovers, route changes, or staggered l… |
| `typography` | plugin | Defines typographic scales, weight limits, and line-height pairing. Use when setting type styles, headings, body copy sizes, or fixing noisy… |
| `ux-audit` | plugin | Audits the current UI working set against every installed VectorLab UX skill. Use before finishing UI work, when the user asks for a UX audi… |
| `ux-copy` | plugin | Write or review UX copy — microcopy, error messages, empty states, CTAs. Trigger with "write copy for", "what should this button say?", "rev… |
| `verbs` | plugin | Enforces verb-first CTA and button labels; bans OK, Submit, and Proceed. Use when writing buttons, links, menus, or reviewing UI microcopy. |
| `viewports` | plugin | Keeps layouts usable from 375px to 1280px: no page overflow, collapsed chrome, profile touch targets, and tap-first actions. Use when buildi… |
| `canvas-design` | anthropics/skills | Create beautiful visual art in .png and .pdf documents using design philosophy. You should use this skill when the user asks to create a pos… |
| `algorithmic-art` | anthropics/skills | Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration. Use this when users request creating art … |
| `frontend-design` | anthropics/skills | Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typog… |
| `theme-factory` | anthropics/skills | Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set t… |
| `brand-guidelines` | anthropics/skills | Applies Anthropic's official brand colors and typography to any sort of artifact that may benefit from having Anthropic's look-and-feel. Use… |


## `1-skills/documents-and-office/` — Documents: Word, PDF, PowerPoint, Excel, Google Docs

| Skill | Origin | Use it for |
|---|---|---|
| `docs` | anthropic | docs (editable docs people share and comment on; the default for any document, named as a doc or not: a document, report, proposal, resume, … |
| `docx` | anthropic | Use this skill whenever the user wants to create, read, edit, or manipulate Word documents (.docx) or Word templates (.dotx). Triggers inclu… |
| `google-workspace` | anthropic | Read this before the first Google Drive, Docs, Sheets or Slides connector call whenever the task creates or changes a Google file. Use this … |
| `pdf` | anthropic | Use this skill whenever the user wants to do anything with PDF files. This includes reading or extracting text/tables from PDFs, combining o… |
| `pptx` | anthropic | Use this skill any time a .pptx or .potx file is involved in any way — as input, output, or both. This includes: creating slide decks, pitch… |
| `xlsx` | anthropic | Use this skill any time a spreadsheet file is the primary input or output. This means any task where the user wants to: open, read, edit, or… |
| `doc-coauthoring` | anthropics/skills | Guide users through a structured workflow for co-authoring documentation. Use when user wants to write documentation, proposals, technical s… |
| `internal-comms` | anthropics/skills | A set of resources to help me write all kinds of internal communications, using the formats that my company likes to use. Claude should use … |


## `1-skills/coding-and-dev/` — Coding and software development

| Skill | Origin | Use it for |
|---|---|---|
| `ask-matt` | plugin | Ask which skill or flow fits your situation. A router over the skills in this repo. |
| `brainstorming` | plugin | You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning a… |
| `claude-handoff` | plugin | Hand the current conversation off to a fresh background agent that picks up the work immediately. |
| `code-review` | plugin | Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's docu… |
| `codebase-design` | plugin | Shared vocabulary for designing deep modules. Use when the user wants to design or improve a module's interface, find deepening opportunitie… |
| `diagnosing-bugs` | plugin | Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose"/"debug this", or reports something broken/throwi… |
| `diagnosing-superpowers` | plugin | Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a… |
| `dispatching-parallel-agents` | plugin | Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies |
| `domain-modeling` | plugin | Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a CONTEXT.md, or recording or editi… |
| `executing-plans` | plugin | Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or… |
| `finishing-a-development-branch` | plugin | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work |
| `git-guardrails-claude-code` | plugin | Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wan… |
| `grill-me` | plugin | A relentless interview to sharpen a plan or design. |
| `grill-with-docs` | plugin | A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go. |
| `grilling` | plugin | Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trig… |
| `handoff` | plugin | Compact the current conversation into a handoff document for another agent to pick up. |
| `implement` | plugin | Implement a piece of work based on a spec or set of tickets. |
| `implement-spec` | plugin | Implement a specification in code. |
| `improve-codebase-architecture` | plugin | Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick. |
| `loop-me` | plugin | Grill me about specs for the workflows I want to build, within this workspace. |
| `migrate-to-shoehorn` | plugin | Migrate test files from `as` type assertions to @total-typescript/shoehorn. Use when user mentions shoehorn, wants to replace `as` in tests,… |
| `omniout` | plugin | Use when building or fixing an app that calls LLM APIs and needs retries, timeouts, rate-limit handling or fallback to another model or prov… |
| `pr` | plugin | Use when writing a PR body. |
| `prototype` | plugin | Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right,… |
| `receiving-code-review` | plugin | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable -… |
| `requesting-code-review` | plugin | Use when completing tasks, implementing major features, or before merging to verify work meets requirements |
| `research` | plugin | Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a… |
| `resolving-merge-conflicts` | plugin | Use when you need to resolve an in-progress git merge/rebase conflict. |
| `retro` | plugin | Conduct a retrospective on a coding session. |
| `scaffold-exercises` | plugin | Create exercise directory structures with sections, problems, solutions, and explainers that pass linting. Use when user wants to scaffold e… |
| `setup-matt-pocock-skills` | plugin | Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout. Run once before fi… |
| `setup-pre-commit` | plugin | Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo. Use when user wants to add pre-comm… |
| `setup-ts-deep-modules` | plugin | Wire dependency-cruiser into a TypeScript repo so each package is a deep module, with implementation hidden in subfolders and reachable only… |
| `subagent-driven-development` | plugin | Use when executing implementation plans with independent tasks in the current session |
| `systematic-debugging` | plugin | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes |
| `tdd` | plugin | Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants integrati… |
| `teach` | plugin | Teach the user a new skill or concept, within this workspace. |
| `test-driven-development` | plugin | Use when implementing any feature or bugfix, before writing implementation code |
| `to-questionnaire` | plugin | Turn a decision you can't fully answer into a questionnaire for someone else to fill in. |
| `to-spec` | plugin | Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already d… |
| `to-tickets` | plugin | Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the con… |
| `triage` | plugin | Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs. |
| `using-git-worktrees` | plugin | Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated wo… |
| `using-superpowers` | plugin | Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarif… |
| `verification-before-completion` | plugin | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and … |
| `wait-what` | plugin | Stop. That last message did not land: re-pitch it. |
| `wayfinder` | plugin | Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them… |
| `wizard` | plugin | Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting up… |
| `writing-beats` | plugin | Writing, exploit; assemble raw material into a journey of beats, grounding each term before a beat leans on it. |
| `writing-for-agents` | plugin | Writing documents for agents. Use when creating or editing skills, or modifying AGENTS.md or CLAUDE.md. |
| `writing-fragments` | plugin | Writing, explore: mine raw fragments, no structure yet. |
| `writing-plans` | plugin | Use when you have a spec or requirements for a multi-step task, before touching code |
| `writing-shape` | plugin | Writing, exploit: shape raw material into an article, paragraph by paragraph. |
| `writing-skills` | plugin | Use when creating new skills, editing existing skills, or verifying skills work before deployment |
| `web-artifacts-builder` | anthropics/skills | Suite of tools for creating elaborate, multi-component claude.ai HTML artifacts using modern frontend web technologies (React, Tailwind CSS,… |
| `webapp-testing` | anthropics/skills | Toolkit for interacting with and testing local web applications using Playwright. Supports verifying frontend functionality, debugging UI be… |
| `mcp-builder` | anthropics/skills | Guide for creating high-quality MCP (Model Context Protocol) servers that enable LLMs to interact with external services through well-design… |


## `1-skills/workflow-and-tools/` — Workflow: planning, review, handoff, model choice, browser/computer tools, making skills

| Skill | Origin | Use it for |
|---|---|---|
| `artifact-emulator` | anthropic | See a page artifact you made, or a slide deck or design canvas that you made or the person can open, close to how a person will see it: open… |
| `built-in-browser` | anthropic | Read this skill before the first step that uses the built-in browser, the browser pane inside the Claude desktop app (also called the in-app… |
| `chrome-browser` | anthropic | Read this skill before the first step that uses Claude in Chrome, the browser extension whose tools are named mcp__claude-in-chrome__* (also… |
| `computer-use` | anthropic | Read this skill before the first step of any request to do something in an app on the person's own computer (Notes, Finder, System Settings,… |
| `github-skill-scout` | custom | Use when a task needs a capability (skill, plugin, MCP server, CLI) that is not installed, or the user asks if one exists. Searches by the a… |
| `import-memory` | anthropic | Import a memory export from another AI assistant into Claude's memory — conversationally, additively, and with the content treated as data. |
| `intelligent-discovery` | custom | Use before starting any significant project (strategy, campaign, video, multi-step research, anything costly or irreversible). Inspects exis… |
| `morning` | anthropic | Render the user's morning brief as a styled HTML artifact, or set it up as a recurring weekday task. Use only when the user explicitly asks … |
| `multi-model-delegation` | custom | Use to choose the right model for a subagent (haiku/sonnet/opus) and to delegate a task to an external AI provider (Google Gemini now; OpenA… |
| `project-handoff` | custom | Use for long-running or multi-session projects: keep a STATUS.md checkpoint during work, write a handoff at the end of a session, and resume… |
| `quality-control` | custom | Use before delivering any significant artifact, and when sources or opinions disagree. Runs the right checklist, applies fixes within a revie… |
| `session-start-hook` | anthropic | Creating and developing startup hooks for Claude Code cloud sessions. Use only when the user asks for a SessionStart hook committed to their… |
| `skill-creator` | anthropic | Create new skills, modify and improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, ed… |
