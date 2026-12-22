---
name: marketing-workflow
description: Use when the user asks for a marketing strategy, campaign, launch, positioning or content plan. Runs discovery, research, strategy options, decision, campaign plan, copy, self-review and final Arabic delivery.
---

# Marketing workflow

Do the stages in order in the main session. Skip any that do not change the result.

| Stage | How | Output |
|---|---|---|
| 0 Discovery | `intelligent-discovery` skill | inputs, assumptions, questions (only critical) |
| 1 Research | market, competitors, audience; `social-platform-research` if the audience lives there | `research/<topic>/*.md` |
| 2 Verify | check the sources of claims the strategy relies on | verification table |
| 3 Options and decision | 2-3 options, then one recommendation with reasons | `strategy/<c>/STRATEGY.md` |
| 4 Plan + copy | campaign plan, then copy | `plan.md`, `assets/<c>/copy-*.md` |
| 5 Review | `quality-control` skill | fix MUST FIX, max 2 rounds |
| 6 Deliver | Arabic summary + files | handoff if multi-session |

Rules:
- Never invent market data, competitor facts or performance numbers; label assumptions vs evidence.
- Checkpoint with the user after stage 3 (one page, Arabic) before producing assets at scale.
- Use installed marketing skills inside stages (pricing, copywriting, ad-creative, social, emails, analytics, launch...).
- Delivery: one Arabic paragraph with the recommendation, then the file list.
