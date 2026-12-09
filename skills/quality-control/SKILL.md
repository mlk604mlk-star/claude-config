---
name: quality-control
description: Use before delivering any significant artifact, and when agents disagree. Picks the right independent reviewer, applies fixes within a review limit, resolves disagreements by evidence, and escalates only preference/money/authority decisions to the user.
---

# Quality control and disagreement handling

## Reviewer by artifact
| Artifact | Reviewer |
|---|---|
| Strategy, plan, copy | `marketing-quality-reviewer` |
| Video (rendered file) | `final-video-quality-reviewer` (+ `visual-continuity-reviewer`) |
| Research | `source-verification-analyst`, then `quality-reviewer` |
| Install/permission change | `security-permission-reviewer` |
| Anything else / final cross-team check | `quality-reviewer` |
High stakes: add an external opinion via `multi-model-delegation`.

## Every agent's report contains
Findings · Evidence · Assumptions · Risks · Open questions · Recommendation.

## Loop limit
Review → fix MUST FIX → re-review once. Max 2 rounds. Then deliver with remaining issues listed.
Stop when remaining disagreement does not change the outcome.

## Disagreements
1. Ask each side for its evidence (one round).
2. Classify: factual / strategic / preference.
3. Factual → `source-verification-analyst` decides by sources.
4. Strategic → `general-manager` decides on evidence and records why.
5. Preference, money, business authority, missing private info → ask the user (Arabic, one message).

## Delivery line
"Reviewed by <reviewer>: PASS / PASS WITH FIXES. Checked: ... Not checked: ..."
