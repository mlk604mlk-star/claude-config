# Workspace manifest

_Updated 2026-12-22. Durable copy: github.com/mlk604mlk-star/claude-config (reports/ is not committed)._

## Core
| Path | Purpose |
|---|---|
| `CLAUDE.md` | Global rules: Arabic to the user, routing table, video rules, non-negotiables, cost, persistence |
| `settings.json` | Permissions: read-only tools allowed; `rm -rf`, `git push`, `npm publish`, POSTs ask; `.env`, keys, secrets denied; a hook redirects `superpowers:brainstorming` to the matching lead skill |
| `backups/<UTC timestamp>/` | Copies of files before they were changed (`FILES.txt` lists them) |
| `reports/` | Environment, integrations, external models, social platforms, installed skills, final audit |
| `projects/project-handoffs/` | One handoff file per long-running project |

## Skills (`my-skills/`, 256)
All skills in `my-skills/1-skills/<category>/<skill>/` (video-and-motion, marketing-strategy, ads-content-social,
seo-website-conversion, analytics-sales, research, design-and-ux, documents-and-office, coding-and-dev, workflow-and-tools); full list in `my-skills/README.md`.
9 custom: intelligent-discovery · marketing-workflow · video-production · motion-graphics-sound-design · social-platform-research ·
github-skill-scout · multi-model-delegation (+ `scripts/ask-gemini.sh`) · project-handoff · quality-control.
`install.sh` copies them flat to `~/.claude/skills/`, except the 132 listed in `my-skills/provided-by-claude.txt` (Claude already supplies them).
Specialist skills in `my-skills/library.txt` go to `~/.claude/skill-library/` with an `INDEX.md` instead, to keep the session's skill list short.
The Arabic request → skill map is the routing table in `CLAUDE.md`. `my-skills/2-design-prompts/` and `my-skills/3-scene-references/`: empty, for video work.

## Removed
All 31 custom agents (`agents/`), removed 2026-12-17. To restore: `git checkout 5527969^ -- agents`, then add `agents` back to
the `find` line in `scripts/install.sh`.
