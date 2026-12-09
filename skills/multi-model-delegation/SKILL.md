---
name: multi-model-delegation
description: Use to choose the right model for a subagent (haiku/sonnet/opus) and to delegate a task to an external AI provider (Google Gemini now; OpenAI GPT/Codex when enabled) for an independent, advisory opinion that Claude then verifies and synthesises.
---

# Model routing and external delegation

## A. Claude models (aliases resolved by Claude Code; verified working in this environment, see `reports/final-audit.md`)
| Model alias | Use for | Default agents |
|---|---|---|
| `opus` | strategy, architecture, hard conflicts, final high-stakes review | general-manager, marketing-director, quality-reviewer, final-video-quality-reviewer |
| `sonnet` | research, analysis, writing, planning, review, implementation | most agents |
| `haiku` | extraction, classification, formatting, state files | file-analyst, project-handoff-manager, sound-designer |
Override per call with the Agent tool `model` parameter only when the task differs from the agent's default.
Cheapest model that meets the bar. Do not add models to look sophisticated.

## B. External providers (advisory only)
| Provider | Status here | Good for |
|---|---|---|
| Google Gemini (API) | ✅ connected (key in environment network secret); default model `gemini-3.5-flash-lite` | very long documents, independent second opinion, alternative research angle |
| OpenAI GPT / Codex | **blocked** by network policy; no key | independent code/reasoning review |
Live status and enabling steps: `~/.claude/reports/external-models.md`.

## C. Workflow
1. Main session writes a precise brief (goal, context files, question, output format).
2. `external-model-coordinator` sanitises context (no personal data, secrets, client confidential data),
   picks provider/model, makes ONE call via `scripts/ask-gemini.sh`, saves raw output.
3. Output is **ADVISORY**. Claude reviews independently; `source-verification-analyst` checks important claims.
4. Disagreements: factual → verify; strategic → general-manager decides on evidence; preference/money → user.
5. Final answer by Claude, stating which provider contributed what.

Never let an external model execute commands or edit files here. Record provider and billing: Gemini API has
a free tier with rate limits and paid tiers; OpenAI API is paid per token.

## D. Local machine option (not this cloud)
On the user's own computer, the vetted choice is `mateusz-klatt/claude-delegator` (Apache-2.0, MCP) with
Codex in **read-only sandbox** only. See `reports/external-models.md` for evaluation and exact steps.
