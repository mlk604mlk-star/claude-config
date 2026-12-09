---
name: quality-control
description: Use before delivering any finished artifact (copy, research, strategy, script, video, page, code). Runs the quality-reviewer agent with the right checklist and applies must-fix changes before the user sees the work.
---

# Quality control

## Process
1. Gather: the brief/request (quoted), the artifact paths, sources relied on.
2. Launch `quality-reviewer` with those, plus the checklist below for the artifact type.
3. Apply every MUST FIX. Apply SHOULD FIX unless it conflicts with the brief (say why).
4. FAIL → fix and re-review once. A second FAIL goes to the user with the reviewer's notes.
5. Deliver with a short "Reviewed: PASS / PASS WITH FIXES; checked: ..." line.

## Checklists

**All artifacts**
- Meets every stated requirement; no placeholders (`TODO`, `[insert]`, lorem ipsum).
- Facts sourced; 3 spot-checked by opening the source. Numbers add up.
- No fabricated quotes, reviews, testimonials, logos, or statistics.
- No impersonation of a real person or organisation.

**Copy (web, social, email, ads)**
- Point lands in the first line. One CTA.
- AI tells removed (`humanizer` / `copy-editing`). Consistent terminology.
- Platform limits met (character counts, hashtag norms). Disclosures where required.

**Research**
- Every finding linked; confidence stated; observed vs inferred separated; gaps listed.

**Strategy**
- One clear recommendation; metrics have number, comparison and window; risks named.

**Video**
- Specs match output spec (ffprobe). Loudness measured and on target.
- Hook within 2 s; captions proofread; text in safe zones; CTA visible.
- Every asset's source and licence recorded.

**Pages / code**
- Runs; links work; mobile layout checked; basic accessibility (contrast, alt text, labels).
