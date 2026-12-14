# Backup: MANIFEST.md

<!-- Original from main before motion-graphics-sound-design changes. -->

# Workspace manifest

_Updated 2026-12-09. Durable copy: github.com/mlk604mlk-star/claude-config (reports/ is not committed)._

## Core
| Path | Purpose |
|---|---|
| `CLAUDE.md` | Global rules: Arabic to the user, routing table, non-negotiables, cost, persistence |
| `settings.json` | Permissions: read-only tools allowed; `rm -rf`, `git push`, `npm publish`, POSTs ask; `.env`, keys, secrets denied |
| `backups/<UTC timestamp>/` | Copies of files before they were changed (`FILES.txt` lists them) |
| `reports/` | Environment, integrations, external models, social platforms, installed skills, final audit |
| `projects/project-handoffs/` | One handoff file per long-running project |

## Agents (`agents/`, 31)
| Team | Agent | Model |
|---|---|---|
| Management | general-manager | opus |
| Marketing | marketing-director | opus |
| | market-research-analyst, competitor-research-analyst, audience-analyst, marketing-strategist, copywriter, campaign-planner, marketing-quality-reviewer | sonnet |
| Video | video-director, marketing-message-reviewer, scriptwriter, storyboard-planner, motion-graphics-analyst, visual-continuity-reviewer, production-tool-operator | sonnet |
| | sound-designer (SFX) | haiku |
| | final-video-quality-reviewer | opus |
| Research | research-lead, facebook-researcher, instagram-researcher, x-researcher, web-researcher, source-verification-analyst | sonnet |
| Support | data-analyst, github-skill-scout, external-model-coordinator, security-permission-reviewer | sonnet |
| | file-analyst, project-handoff-manager | haiku |
| Final gate | quality-reviewer | opus |

## Skills (`skills/`, 8 custom)
intelligent-discovery · marketing-workflow · video-production · social-platform-research · github-skill-scout ·
multi-model-delegation (+ `scripts/ask-gemini.sh`) · project-handoff · quality-control.

## Removed (backed up in `backups/20261209T135402Z/agents/`)
`external-model-reviewer` → replaced by `external-model-coordinator`; `video-analyst` → replaced by `motion-graphics-analyst`.
