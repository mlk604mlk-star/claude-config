---
name: project-handoff
description: Use for long-running or multi-session projects: keep a STATUS.md checkpoint during work, write a handoff at the end of a session, and resume from the last verified checkpoint at the start of the next one without repeating completed work.
---

# Long-running projects and handoffs

## Files
- `<project>/STATUS.md`: live checkpoint, updated after each completed step.
- `~/.claude/projects/project-handoffs/<slug>.md`: handoff, newest entry on top.
  In cloud sessions `~/.claude` is temporary: also commit `STATUS.md` (and a copy of the handoff as
  `<project>/HANDOFF.md`) to the project repository.

## Handoff format (write with `project-handoff-manager`)
```
## <YYYY-MM-DD HH:MM UTC>
Project:
Objective:
Current status:
Completed:
Pending:
Decisions:
Files changed:
External dependencies:
Authentication blockers:
Next action:
Last verified checkpoint:
```
Facts only; mark unverified items; never secrets.

## During long work
- Prefer the cloud session for work that must continue when the user's device disconnects. It stops only
  for steps needing the user's device, login, or approval.
- Background: launch independent agents with `run_in_background`, long commands with background Bash.
- Checkpoint after each step: update STATUS.md (completed / pending / blockers / next).
- Work depending on external models or APIs needs network; it cannot continue offline.

## Resume
1. Read the handoff and STATUS.md. 2. Verify listed files exist and match. 3. Tell the user in Arabic (3-5 lines):
where things stand, next step, blockers. 4. Continue from "Next action"; skip completed steps.
Useful commands: `/resume` (pick a past session), `/context`, `/compact`, `/clear`.
