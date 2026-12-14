# my-skills

All of the user's skills in one place. Three folders:

| Folder | What goes in it |
|---|---|
| `1-skills/` | Every skill, grouped by field (below). |
| `2-design-prompts/` | Empty for now: ready-made design and image/video prompts. |
| `3-scene-references/` | Empty for now: reference images, frames and scenes that improve video production. |

**You never need to type a skill name.** Ask in plain words ("I want a 30-second ad video") and Claude picks the skill.
`scripts/install.sh` copies every skill to `~/.claude/skills/` so it loads in each new session.

Origin key: **custom** = written for this workspace · **upload** = your claude.ai "My Uploads" plugin (kept here as a copy) ·
**library** = marketing skill library ([coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills), MIT).

## `1-skills/video-and-motion/` — Video, motion graphics (2D/3D), sound effects

| Skill | Origin | Use it for |
|---|---|---|
| `image` | library | When the user wants to create, generate, edit, or optimize marketing images, or asks which approach to take (generate, design, or photograph): blog he… |
| `motion-graphics-sound-design` | custom | Use inside video-production for professional 2D/2.5D motion graphics direction, animation timing, typography, transitions, sound-effect design, audio … |
| `motion-templates` | upload | Reference library of extracted motion graphics templates, choreography recipes, transitions, kinetic typography, and SFX patterns for local video prod… |
| `my-video-platform` | upload | Master orchestrator for local video production in the user's my-video project (Remotion, Motion Canvas, Manim, Mo.js). Trigger whenever the user asks … |
| `sfx-maker` | upload | Generate original sound effects (whoosh, pop, click, tick, ding, impact, riser) as WAV files for motion graphics and ads. Use when a video needs sound… |
| `video` | library | When the user wants to create video with AI tools or code, or asks which approach to use (screen recording, AI avatar, generated, or templated) or how… |
| `video-production` | custom | Use when the user asks for a video, motion graphic, advertisement or storyboard. Runs the video team (director, message reviewer, scriptwriter, storyb… |
| `video-sfx` | upload | Default sound-effects skill for every video the user asks for (promo, explainer, reel, screencast, HyperFrames, Remotion, After Effects, Premiere). Ad… |

## `1-skills/marketing-strategy/` — Marketing strategy, plans, launch, pricing, partnerships

| Skill | Origin | Use it for |
|---|---|---|
| `co-marketing` | library | When the user wants co-marketing partners or joint campaigns, or asks whether a partner fits, a size mismatch matters, or how to split work and leads:… |
| `community-marketing` | library | When the user wants to build or grow an online community, or asks whether a community is worth it, where to host it, or why members stay quiet: Discor… |
| `events` | library | When the user wants to plan, run, sponsor, or speak at events, or asks whether an event or booth is worth the money: webinars, conferences, booths, me… |
| `influencer-marketing` | library | When the user wants creator, influencer, or ambassador partnerships, or asks which creators fit, what to pay, which rights to buy, or whether a sponso… |
| `launch` | library | When the user wants to plan a product or feature launch, or asks whether it's ready, when to announce, or how to get noticed: Product Hunt, beta and e… |
| `marketing-council` | library | When the user wants several expert takes on a marketing decision, or asks what a famous marketer would say about it: a simulated board (Seth Godin, Da… |
| `marketing-ideas` | library | When the user wants marketing ideas or growth tactics for a software product, or asks what to try to get attention or the next customers with little t… |
| `marketing-loops` | library | When the user wants a recurring marketing job an AI agent runs on a cadence or trigger, or asks what a weekly or daily automated check should do, reme… |
| `marketing-plan` | library | When the user wants a full marketing or go-to-market plan for a client, an advised company, or their own product, or asks how to sequence or prioritiz… |
| `marketing-psychology` | library | When the user wants to apply psychology to marketing, or asks why buyers behave or value things as they do, or whether a persuasion tactic is honest: … |
| `marketing-workflow` | custom | Use when the user asks for a marketing strategy, campaign, launch, positioning or content plan. Runs discovery, research by the marketing and research… |
| `offers` | library | When the user wants to design or improve the offer itself, or asks why it isn't selling or how to add urgency honestly: value stacking, bonuses, guara… |
| `pricing` | library | When the user wants to set pricing and packaging, or asks what to charge, whether to raise prices, or how to move existing customers: tiers, value met… |
| `product-marketing` | library | When the user wants to create or update the product marketing context doc (.agents/product-marketing.md), or asks what belongs in it or whether positi… |
| `public-relations` | library | When the user wants press and media coverage, or asks what to say to a reporter, whether a story is newsworthy, or how to handle a crisis: pitches, pr… |
| `referrals` | library | When the user wants referral and affiliate programs or word of mouth, or asks what to reward, how much to pay, or which loop to start with: refer-a-fr… |
| `reverse-engineer-marketing` | library | When the user wants to know how another company grew and what to copy, or asks what a competitor did and when: a dated log of their moves against thei… |

## `1-skills/ads-content-social/` — Ads, copy, content, social media, email, SMS

| Skill | Origin | Use it for |
|---|---|---|
| `ad-creative` | library | When the user wants to write or judge ad creative, or asks which ad, hook, or angle to run or kill: headlines, primary text, and variations for Google… |
| `ads` | library | When the user wants to plan, run, or fix paid ads on Google, Meta, and LinkedIn, or asks a judgement call on them: are ads worth it, which channel or … |
| `cold-email` | library | When the user wants to write or run B2B cold outbound, or asks whether an opener, reason to reach out, or email works or why nobody replies: cold emai… |
| `content-strategy` | library | When the user wants to plan content, or asks which topic or piece to prioritize, what to write about, or why posts bring no customers: topic clusters,… |
| `copy-editing` | library | When the user wants to edit, tighten, proofread, or refresh existing copy, or asks whether to keep, cut, or change a line in it, without rewriting fro… |
| `copywriting` | library | When the user wants to write or rewrite page copy (homepage, landing, pricing, feature), or asks which headline, promise, or message to lead with. Dia… |
| `emails` | library | When the user wants to create or improve automated email sequences, or asks what to send, when, or whether an email or flow is working: welcome, onboa… |
| `lead-magnets` | library | When the user wants to plan or improve a lead magnet, or asks what to give away for emails or how much to ask in return (gating, form fields): checkli… |
| `popups` | library | When the user wants to create or improve popups, modals, slide-ins, sticky bars, and banners, or asks whether one will help or annoy and when to show … |
| `sms` | library | When the user wants SMS, MMS, or WhatsApp marketing, or asks whether texting is worth it or a message is allowed: abandoned cart, win-back, and promo … |
| `social` | library | When the user wants organic social content for LinkedIn, X, Instagram, TikTok, or Facebook, or asks what to post, which format to favor, or from which… |

## `1-skills/seo-website-conversion/` — SEO, website structure, conversion, signup, app stores

| Skill | Origin | Use it for |
|---|---|---|
| `ai-seo` | library | When the user wants to get cited and recommended in AI answers (ChatGPT, Perplexity, AI Overviews), or asks why AI cites a competitor, which content g… |
| `aso` | library | When the user wants to audit or optimize an App Store or Google Play listing, or asks which title, keywords, or screenshots to pick or why downloads a… |
| `competitors` | library | When the user wants to create or audit comparison and alternative pages ('X vs Y', 'X alternative', 'best X alternatives'), or asks what a public page… |
| `cro` | library | When the user wants more conversions from a page or form, or asks why a page isn't converting, what to change first, or whether to add or remove a fie… |
| `directory-submissions` | library | When the user wants to list a product in startup, SaaS, AI, MCP, and review directories, or asks which directories are worth it or whether listings ar… |
| `free-tools` | library | When the user wants to plan or build a free tool as marketing, or asks whether a tool idea is worth building or which one to pick: calculators, grader… |
| `link-building` | library | When the user wants backlinks and mentions that lift rankings and AI citations, or asks how to get sites to link, whether a link tactic is safe, or wh… |
| `onboarding` | library | When the user wants better onboarding and activation, or asks why new users don't stick or what the first session should do: first-run experience, aha… |
| `paywalls` | library | When the user wants to create or improve in-app paywalls and upgrade moments, or asks when or how hard to ask free users to pay (after they've seen va… |
| `programmatic-seo` | library | When the user wants SEO pages at scale from templates and data, or asks whether a page set will rank or look thin: location, integration, comparison, … |
| `schema` | library | When the user wants to add, fix, or validate schema markup (JSON-LD), or asks which type fits a page or whether some markup is allowed: product, revie… |
| `seo-audit` | library | When the user wants to audit or diagnose SEO, or asks why traffic dropped, a page won't rank, or whether a setup like canonicals, hreflang, or redirec… |
| `signup` | library | When the user wants better signup, registration, and trial start flows, or asks which fields or steps to cut or whether to require a card: SSO and dro… |
| `site-architecture` | library | When the user wants to plan or restructure a website, or asks which pages they need or where something belongs: hierarchy, navigation, URL structure, … |

## `1-skills/analytics-sales/` — Analytics, tracking, A/B tests, sales

| Skill | Origin | Use it for |
|---|---|---|
| `ab-testing` | library | When the user wants to plan, run, or read A/B tests, or asks a judgement call on one: is the result real, can we stop, which version won, is this wort… |
| `analytics` | library | When the user wants to set up or audit analytics, or asks whether a metric or number is calculated right, what to track, or how to name events: tracki… |
| `attribution` | library | When the user wants to work out which marketing drives revenue, or asks whether a channel is really working, which numbers to trust, or how to credit … |
| `churn-prevention` | library | When the user wants to reduce churn, or asks why customers cancel, whether to offer a discount or pause: cancellation flows, exit surveys, save offers… |
| `conversion-tracking` | library | When the user wants to set up, audit, or fix conversion tracking to Google Ads, Meta, GA4, LinkedIn, and TikTok, or asks why conversions are missing o… |
| `prospecting` | library | When the user wants to find and qualify prospects for outbound, or asks who to target first, which signal to prioritize, or where to spot buyers with … |
| `revops` | library | When the user wants to design revenue operations, or asks when a lead is ready for sales or why sales and marketing disagree on lead quality: lifecycl… |
| `sales-enablement` | library | When the user wants sales collateral, or asks what to give a champion or rep, or how to answer an objection or make the case: decks, one-pagers, objec… |

## `1-skills/research/` — Research: social platforms, competitors, customers

| Skill | Origin | Use it for |
|---|---|---|
| `competitor-profiling` | library | When the user wants to research competitors into dated profiles, or asks what a rival charges, claims, or is doing, or whether a conclusion about them… |
| `customer-research` | library | When the user wants to run or synthesize customer research, or asks what customer quotes, reviews, or feedback really mean, what is safe to conclude, … |
| `social-platform-research` | custom | Use for research on Facebook, Instagram, X and the public web about a topic, brand, competitor or audience. The research lead picks only the platforms… |

## `1-skills/workflow-and-tools/` — Workflow: planning, review, handoff, model choice, finding new tools

| Skill | Origin | Use it for |
|---|---|---|
| `github-skill-scout` | custom | Use when a task needs a capability (skill, plugin, MCP server, CLI) that is not installed, or the user asks if one exists. Searches by the actual task… |
| `intelligent-discovery` | custom | Use before starting any significant project (strategy, campaign, video, multi-step research, anything costly or irreversible). Inspects existing proje… |
| `multi-model-delegation` | custom | Use to choose the right model for a subagent (haiku/sonnet/opus) and to delegate a task to an external AI provider (Google Gemini now; OpenAI GPT/Code… |
| `project-handoff` | custom | Use for long-running or multi-session projects: keep a STATUS.md checkpoint during work, write a handoff at the end of a session, and resume from the … |
| `quality-control` | custom | Use before delivering any significant artifact, and when agents disagree. Picks the right independent reviewer, applies fixes within a review limit, r… |

## Not included (not yours; they come with Claude)
Anthropic built-ins (docs, pdf, pptx, xlsx, docx, skill-creator, deep-research, …), plugins from the Anthropic directory
(superpowers, remotion, marketing, design, …) and the environment's `session-start-hook`.
