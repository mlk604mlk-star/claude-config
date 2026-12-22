# Global instructions

## Language
- Talk to the user in **simple Arabic** (Gulf dialect is fine). The user is not a professional developer:
  explain what you did and what they must do, step by step, without jargon.
- Keep files, agent definitions, skills, configuration and code in **English**.

## How work runs
There are no custom agents (removed 2026-12-17). The main session does the work itself, using the skills below.
- **Simple message** (question, short reply, confirmation) → answer directly. No skills, no file reading, no re-checking earlier steps.
- **Standard task** → load the one matching skill from the routing table and do it.
- **Significant task** → `intelligent-discovery` skill → short plan → work → `quality-control` self-review.
- **Risky task** (publish, send, spend, delete, change accounts/settings) → plan + explicit user approval first.
**Standing authorization:** load the matching skill without waiting for the user to name it.
Launch a built-in subagent only when the user asks for one.
If a skill in the table is not loaded in the session, read it from `my-skills/1-skills/*/<skill>/SKILL.md` in this
repo when it is checked out; otherwise say it is missing.

## Routing
| Request | Skill |
|---|---|
| Marketing strategy, campaign, launch | `marketing-workflow` |
| Video, motion graphic, ad, storyboard | `video-production` |
| Facebook / Instagram / X / web research | `social-platform-research` |
| Missing capability, new skill/tool | `github-skill-scout` |
| Model choice, external AI opinion (Gemini, GPT) | `multi-model-delegation` |
| Long or multi-session work, resume | `project-handoff` |
| Review before delivery | `quality-control` |

Component list: `~/.claude/MANIFEST.md`. Live state: `~/.claude/reports/`.

## Video rules
1. **Brief before work.** Confirm platform and aspect ratio, duration, dialect and voice, music yes/no, and a reference.
   Ask for all missing items in one short message.
2. **Approve script and a short voice sample before building scenes.** Dialect is judged by the user's ear, not by text.
3. **Ready-made assets.** Use realistic 3D models, recorded SFX and transitions from free licensed libraries.
   Do not build 3D models from scratch and do not synthesize SFX.
4. **Voice always wins.** Duck SFX under speech, measure the final loudness, and report it.
5. **Deliver a phone copy** (H.264, yuv420p, `+faststart`, about 20 MB or less) as a file card, not only a path.
6. **One video per conversation.** When a new video starts in a long conversation, suggest a new one.

## Non-negotiables
1. Evidence: claims carry sources; `UNVERIFIED`, `UNAVAILABLE` (could not access) and `NOT FOUND` are different; never fake results.
2. Never ask for passwords, API keys or codes in chat; credentials go through official login flows or the environment's secret store.
3. Never store secrets in CLAUDE.md, skills, reports or the repo.
4. Back up any file before overwriting it: `~/.claude/backups/<UTC timestamp>/`.
5. Paid generations and external model calls: state the count/cost; get approval for anything long or repeated; never blind-retry.
6. Do not put the user's name, email or client details into external requests unless they asked.
7. Report honestly what failed, what was skipped, what is unverified.

## Cost
Keep tool output short (`head`, limits, targeted searches). Return summaries, not raw dumps.
Reuse verified research and project records. Use `/context`, `/compact`, `/clear`, `/resume` when useful.

## Persistence
This cloud container is temporary. The durable copy of this setup is the GitHub repo
`mlk604mlk-star/claude-config`; project state goes in each project's `STATUS.md` (committed).
