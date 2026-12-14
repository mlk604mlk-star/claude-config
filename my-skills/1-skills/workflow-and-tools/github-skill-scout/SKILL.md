---
name: github-skill-scout
description: Use when a task needs a capability (skill, plugin, MCP server, CLI) that is not installed, or the user asks if one exists. Searches by the actual task, vets candidates for licence, maintenance, source safety, permissions and overlap, and installs only after user approval, then tests and records it.
---

# GitHub skill scout

1. **Check installed first**: `~/.claude/reports/installed-skills.md`, the session's skill list, `SearchPlugins`.
2. **Search by task** (not generic names): `gh search repos "<task words> claude skill"`, `gh search code "<task>" --filename SKILL.md`,
   official directories (Anthropic skills/plugins, MCP registry via `SearchMcpRegistry`). Public repos clone via the git proxy.
3. **Vet** with the `github-skill-scout` agent (clone to scratch, read every script/hook). Have
   `security-permission-reviewer` review anything that runs code, adds hooks/MCP, or sends data out.
4. **Present** at most 3 options in Arabic: what it does, risk, permissions, data shared, cost. Wait for approval.
5. **Install** (approved only): plugin → `/plugin install`; skill → copy folder to `~/.claude/skills/<name>/`;
   MCP → `claude mcp add` with least scope. Back up any file you overwrite to `~/.claude/backups/<timestamp>/`.
6. **Test** with a small safe task; record result.
7. **Record** in `~/.claude/reports/installed-skills.md`: name · source URL · commit/version · purpose · install date · test result · how to remove.

Never: run `curl | sh` installers unread, install overlapping frameworks, enable auto-escalating "yolo" modes.
