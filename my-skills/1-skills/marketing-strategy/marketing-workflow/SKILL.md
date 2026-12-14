---
name: marketing-workflow
description: Use when the user asks for a marketing strategy, campaign, launch, positioning or content plan. Runs discovery, research by the marketing and research agents, strategy options, director decision, campaign plan, copy, independent review and final Arabic delivery.
---

# Marketing workflow

| Stage | Who | Output |
|---|---|---|
| 0 Discovery | `intelligent-discovery` skill | inputs, assumptions, questions (only critical) |
| 1 Plan | `marketing-director` (decides team) | which analysts are needed; skip those not needed |
| 2 Research (parallel) | `market-research-analyst`, `competitor-research-analyst`, `audience-analyst`; social via `social-platform-research` if the audience lives there | `research/<topic>/*.md` |
| 3 Verify | `source-verification-analyst` on claims the strategy will rely on | verification table |
| 4 Options | `marketing-strategist` | `strategy/<c>/options.md` |
| 5 Decide | `marketing-director` | `strategy/<c>/STRATEGY.md` |
| 6 Plan + copy (parallel) | `campaign-planner`; `copywriter` | `plan.md`, `assets/<c>/copy-*.md` |
| 7 Review | `marketing-quality-reviewer` (+ optional external opinion via `multi-model-delegation`) | verdict; fix MUST FIX, max 2 rounds |
| 8 Deliver | main session | Arabic summary + file paths; handoff if multi-session |

Rules:
- Never invent market data, competitor facts or performance numbers; label assumptions vs evidence.
- Checkpoint with the user after stage 5 (one page, Arabic) before producing assets at scale.
- Use installed marketing skills inside stages (pricing, copywriting, ad-creative, social, emails, analytics, launch...).
- Delivery: one Arabic paragraph with the recommendation, then the file list.
