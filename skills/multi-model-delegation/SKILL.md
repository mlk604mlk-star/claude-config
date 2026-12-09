---
name: multi-model-delegation
description: Use to get a second opinion on high-stakes work, or to route work to the right model tier. Covers choosing Opus/Sonnet/Haiku for subagents and, with user approval, sending a sanitised artifact to an external model via external-model-reviewer.
---

# Multi-model delegation

## A. Pick the Claude tier per subagent
| Work | Model |
|---|---|
| Strategy, creative direction, final review, ambiguous judgement | opus |
| Research, drafting, analysis with a clear brief | sonnet |
| Bulk extraction, classification, formatting, simple lookups | haiku |

Agent files set a default `model:`; override per call only when the task differs.
Run independent briefs in parallel.

## B. Internal multi-perspective (free)
- Two independent reviews: launch `quality-reviewer` twice with different focus
  (e.g. "accuracy and claims" vs "clarity and persuasion"), then merge.
- `marketing-council` skill for strategy disagreements.

## C. External second opinion (paid, opt-in)
1. Ask the user: which provider, and confirm the content may leave Claude.
2. Make sure the provider's API key is stored as an environment network credential
   (use `request_credential` in cloud sessions). Never take keys in chat.
3. Strip personal data, client names, secrets.
4. Launch `external-model-reviewer` with the artifact path, the brief, and the provider.
5. Merge: agreed issues first, then external-only issues you accept, with reasons.

## When not to bother
Routine drafts, internal notes, anything easy to fix later. Use it for: public launches,
legal-adjacent claims, pricing, large ad spend, production code paths.
