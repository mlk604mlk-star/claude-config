---
name: quality-control
description: Use before delivering any significant artifact, and when sources or opinions disagree. Runs the right checklist, applies fixes within a review limit, resolves disagreements by evidence, and escalates only preference/money/authority decisions to the user.
---

# Quality control and disagreement handling

## Check by artifact
| Artifact | Check |
|---|---|
| Strategy, plan, copy | claims sourced, fits objective and audience, no invented numbers |
| Video (rendered file) | watch frames of the real file: Arabic text, clipping objects, continuity; voice clear over SFX; measured loudness; specs with ffprobe; phone copy plays |
| Research | key claims traced to their source; gaps labelled |
| Install/permission change | what it runs, what it can access, what it sends out |
This is a self-review. Say so; never call it independent.
High stakes: add an external opinion via `multi-model-delegation`.

## A review records
Findings · Evidence · Assumptions · Risks · Open questions · Recommendation.

## Loop limit
Review → fix MUST FIX → re-review once. Max 2 rounds. Then deliver with remaining issues listed.
Stop when remaining disagreement does not change the outcome.

## Disagreements
1. Collect the evidence for each side.
2. Classify: factual / strategic / preference.
3. Factual → decide by sources.
4. Strategic → decide on evidence and record why.
5. Preference, money, business authority, missing private info → ask the user (Arabic, one message).

## Delivery line
"Self-review: PASS / PASS WITH FIXES. Checked: ... Not checked: ..."
