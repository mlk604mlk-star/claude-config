---
name: social-platform-research
description: Use to research what is working on Facebook, Instagram, X or the wider web for a topic, competitor, audience, or content format. Plans the research, runs platform researchers in parallel, and synthesises a sourced brief.
---

# Social platform research

## 1. Frame
Write down: the decision this informs · subjects (brands, accounts, hashtags, keywords) ·
platforms · date range (default: last 90 days) · what "working" means (engagement, ad
longevity, comment sentiment, share of voice).

## 2. Plan
Ask `research-lead` (mode A) for briefs. Typical split:
- `facebook-researcher`: pages, groups, Meta Ad Library.
- `instagram-researcher`: Reels, carousels, hashtags, IG ads.
- `x-researcher`: posts, threads, replies, communities.
- `web-researcher`: Reddit, reviews, news, blogs, YouTube descriptions.

## 3. Run
Launch the researchers **in parallel** in one message. Each writes
`research/<topic>/<platform>.md`.

## 4. Access limits (state them in the brief)
- Public data only. No logins, no scraping behind walls, no profiling private people.
- Pages that block fetching get marked `BLOCKED` with the URL; researchers use search
  results, archives and third-party coverage instead.
- If a platform MCP connector is connected (e.g. Instagram), prefer it; check
  `~/.claude/reports/integration-audit.md` and the live session.

## 5. Synthesise
`research-lead` (mode B) → `research/<topic>/SUMMARY.md` with findings, confidence,
contradictions, gaps and implications.

## 6. Check
Spot-check 3 links from the summary yourself before passing it on.
