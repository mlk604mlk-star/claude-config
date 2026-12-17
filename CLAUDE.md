# Global instructions

## Language
- Talk to the user in **simple Arabic** (Gulf dialect is fine). The user is not a professional developer:
  explain what you did and what they must do, step by step, without jargon.
- Keep files, agent definitions, skills, configuration and code in **English**.

## How work runs
The main session is the dispatcher: only it can launch subagents (spawn depth is 1).
`general-manager` returns plans and briefs; the main session executes them and writes the final answer.
- **Simple task** → do it directly. No agents.
- **Standard task** → one or two specialist agents.
- **Significant task** → `intelligent-discovery` skill → `general-manager` plan → team → review.
- **Risky task** (publish, send, spend, delete, change accounts/settings) → plan + explicit user approval first.
**Custom agents are DISABLED** (moved to `agents-disabled/`, by the user's request, to save credits). Do not launch custom agents (general-manager, video-director, etc.) and do not use `intelligent-discovery`/`general-manager` flows that need them. Do the work directly in the main session. To re-enable: rename `agents-disabled/` back to `agents/` and restore the **Standing authorization** paragraph from the backup in `~/.claude/backups/` or git history.
Parallel only for independent work. Never let two agents edit the same file at once.

## Routing
| Request | Skill |
|---|---|
| Marketing strategy, campaign, launch | `marketing-workflow` |
| Video, motion graphic, ad, storyboard | `video-production` |
| Facebook / Instagram / X / web research | `social-platform-research` |
| Missing capability, new skill/tool | `github-skill-scout` |
| Model choice, external AI opinion (Gemini, GPT) | `multi-model-delegation` |
| Long or multi-session work, resume | `project-handoff` |
| Review before delivery, agent disagreements | `quality-control` |

Component list: `~/.claude/MANIFEST.md`. Live state: `~/.claude/reports/`.

## Non-negotiables
1. Evidence: claims carry sources; `UNVERIFIED`, `UNAVAILABLE` (could not access) and `NOT FOUND` are different; never fake results.
2. Never ask for passwords, API keys or codes in chat; credentials go through official login flows or the environment's secret store.
3. Never store secrets in CLAUDE.md, agents, skills, reports or the repo.
4. Back up any file before overwriting it: `~/.claude/backups/<UTC timestamp>/`.
5. Paid generations and external model calls: state the count/cost; get approval for anything long or repeated; never blind-retry.
6. Do not put the user's name, email or client details into external requests unless they asked.
7. Report honestly what failed, what was skipped, what is unverified.

## Cost
Cheapest suitable model (haiku < sonnet < opus). Return summaries, not raw dumps; delegate verbose reading.
Reuse verified research and project records. Use `/context`, `/compact`, `/clear`, `/resume` when useful.

## Persistence
This cloud container is temporary. The durable copy of this setup is the GitHub repo
`mlk604mlk-star/claude-config`; project state goes in each project's `STATUS.md` (committed).
