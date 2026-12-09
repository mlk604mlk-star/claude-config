---
name: github-skill-scout
description: Use when the user asks whether a skill, agent, plugin, or MCP server exists for a task, or wants to extend this setup. Searches the plugin catalog, MCP registry and GitHub, vets candidates for quality and safety, and recommends - never installs without approval.
---

# GitHub skill scout

## 1. Check what is already here
- Skills available this session and `~/.claude/reports/installed-skills.md`.
- `SearchPlugins` (org catalog) and `SearchMcpRegistry` / `SuggestConnectors` if available.

## 2. Search GitHub
```bash
gh search repos "claude skill <topic>" --sort stars --limit 20
gh search repos "<topic> mcp server" --sort stars --limit 20
gh search code "name: <topic>" --filename SKILL.md --limit 30
```
Also check well-known collections (Anthropic's skills repo, the official MCP servers
repo, curated "awesome" lists).

## 3. Vet each candidate (read the files; do not trust the README alone)
| Check | Pass when |
|---|---|
| Maintained | commit in last 6 months, issues answered |
| Licence | present and permits use |
| Scope | does one job; description is specific |
| Safety | no obfuscated code, no curl-pipe-to-shell, no requests for tokens in chat, no hooks that send data out, no hidden network calls in scripts |
| Fit | covers the gap without duplicating an installed skill |

Read every script and hook in the candidate before recommending it.

## 4. Report
`name · URL · what it does · stars/last commit · licence · safety notes · verdict`.
Recommend at most 3. Installation happens only after the user approves, and then into
`~/.claude/skills/<name>/` (or via the plugin system). Update
`~/.claude/reports/installed-skills.md` afterwards.
