---
name: project-handoff
description: Use when ending a work session on a multi-session project, when context is getting long, or when resuming a project. Writes or reads a handoff file in ~/.claude/projects/project-handoffs/ so the next session can continue without re-deriving context.
---

# Project handoff

Handoff files: `~/.claude/projects/project-handoffs/<project-slug>.md`
(one file per project; newest entry on top). In cloud sessions that directory is
temporary, so also copy the handoff into the project repository or working folder
(`HANDOFF.md`) and commit it if the project is a repo.

## Write mode
```markdown
## <YYYY-MM-DD HH:MM> - <one-line status>

**Goal:** <the project's definition of done>
**State:** <what exists now, with paths/links>
**Done this session:**
- ...
**Decisions (and why):**
- ...
**Open items / next steps (ordered):**
1. ...
**Blocked on:** <user input, credentials, failed connectors>
**Files that matter:** <paths>
**Gotchas:** <things that wasted time; commands that work>
**Spend so far:** <paid generations / API calls, if any>
```
Rules: facts only; mark unverified items; no secrets or tokens; keep under ~60 lines per
entry (link to files for detail).

## Resume mode
1. Read the newest entry (and the project's `HANDOFF.md` if present).
2. Check the listed files still exist and match the described state.
3. Tell the user in 3-5 lines: where things stand, the next step, and anything blocked.
4. Continue from "Open items" unless the user redirects.
