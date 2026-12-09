---
name: intelligent-discovery
description: Use before starting any significant project (strategy, campaign, video, multi-step research, anything costly or irreversible). Inspects existing project files and decisions, finds only the missing information that changes the result, asks at most one short Arabic message, documents assumptions, and gets plan approval for risky work. Skip for simple requests.
---

# Intelligent discovery

## When NOT to use
Simple, single-step, low-risk requests. Just do them.

## Steps
1. **Look before asking** (parallel): project files (`.agents/product-marketing.md`, `strategy/`, `research/`,
   `video/`, `brand/`), `STATUS.md`, `~/.claude/projects/project-handoffs/<slug>.md`, `~/.claude/reports/*`.
2. **List needed inputs** for this task type (marketing: product, market, objective, audience, budget, offer,
   timeline; video: format, duration, scenes, style, brand assets, VO, music rule, tools).
3. **Classify each missing input**:
   - *Critical* (changes the deliverable, or involves money/authority/private info) → ask.
   - *Non-critical* → pick a reasonable default and record it in `ASSUMPTIONS` (in the plan and the deliverable).
4. **Ask once**: all critical questions in ONE short Arabic message, max 3 questions, each with a suggested default.
   If nothing is critical, do not ask; proceed.
5. **Risky or irreversible work** (publishing, spending, account changes, deletions, long paid generation):
   present a short plan in Arabic and wait for approval before those steps. Safe preparatory steps may continue.
6. Hand the scoped request to `general-manager` for a team plan when the task is significant.

## Output
```
KNOWN: ...            (with source file)
ASSUMPTIONS: ...      (default chosen + why)
QUESTIONS: <Arabic message or "none">
APPROVAL NEEDED FOR: <list or "none">
NEXT: <agent/skill>
```
