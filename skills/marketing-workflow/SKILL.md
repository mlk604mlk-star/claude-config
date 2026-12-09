---
name: marketing-workflow
description: Use to run a marketing project end to end - campaign, launch, positioning refresh, content program, or ad push. Sequences context, research, strategy, production, review and handoff across the agency agents and the installed marketing skills.
---

# Marketing workflow

## Stage 0 - Context
- If `.agents/product-marketing.md` is missing or stale, run the `product-marketing` skill first.
- Pull the latest handoff for this project, if any (`project-handoff` skill, resume mode).

## Stage 1 - Research (parallel)
- Ask `research-lead` (mode A) for a research plan.
- Launch the named researchers in parallel with its briefs.
- Ask `research-lead` (mode B) to synthesise into `research/<topic>/SUMMARY.md`.
- Optional depth: `competitor-profiling`, `customer-research`, `reverse-engineer-marketing`.

## Stage 2 - Strategy
- Send the summary to `marketing-director`. Output: decision, message house, plan, briefs.
- For contested calls, run `marketing-council` for multiple expert angles.
- **Checkpoint with the user** before production: show the decision and plan on one page.

## Stage 3 - Production (parallel by asset)
| Asset | Skill / agent |
|---|---|
| Landing / web copy | `copywriting`, then `copy-editing` |
| Social posts | `social` |
| Email flows | `emails` |
| Ads | `ad-creative`, `ads` |
| Video | `video-production` skill → `video-director` |
| Images | `image` |
| Launch | `launch`, `directory-submissions` |
| Measurement | `analytics`, `conversion-tracking`, `ab-testing` |

## Stage 4 - Review
- `quality-control` skill on every asset (`quality-reviewer` agent).
- High stakes: add `multi-model-delegation` for a second opinion.

## Stage 5 - Deliver and hand off
- Deliver with a one-paragraph summary, links to every file, and open items.
- Write the handoff (`project-handoff` skill).

## Files
```
research/<topic>/{facebook,instagram,x,web}.md, SUMMARY.md
strategy/<campaign>.md
assets/<campaign>/...
reviews/<asset>-review.md
```
