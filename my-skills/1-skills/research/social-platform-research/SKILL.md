---
name: social-platform-research
description: Use for research on Facebook, Instagram, X and the public web about a topic, brand, competitor or audience. The research lead picks only the platforms that matter, researchers run in parallel with permitted public access, claims are verified, and blocked platforms are reported as UNAVAILABLE, never as zero results.
---

# Social platform research

1. **Frame**: decision informed · subjects · platforms that matter (justify each; skip the rest) · date range (default 90 days).
2. **Check access** in `~/.claude/reports/social-platforms.md` and the live tool list. Current cloud state:
   Facebook, Instagram, X are **blocked by the environment network policy**; researchers use search-engine
   results, news, archives and third-party coverage, labelled secondary.
3. **Plan**: `research-lead` mode A → briefs.
4. **Run in parallel**: `facebook-researcher`, `instagram-researcher`, `x-researcher`, `web-researcher` (only those chosen).
5. **Verify**: `source-verification-analyst` on the claims the conclusion depends on.
6. **Synthesise**: `research-lead` mode B → `research/<topic>/SUMMARY.md`.
7. **Report access** in the summary: platform · access route · status (OK / PARTIAL / UNAVAILABLE).

Rules: public permitted data only; no logins on the user's behalf, no bypassing access controls or rate limits,
no profiling of private individuals. If an official integration is added later, verify it with a small query
before claiming it works, and update the social-platforms report.
