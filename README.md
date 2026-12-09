# claude-config

Global Claude Code configuration: a multi-agent workspace: 31 agents, 8 workflow skills,
settings, and environment reports. Mirrors the layout of `~/.claude/`.

## Install

```bash
git clone https://github.com/mlk604mlk-star/claude-config.git
cp -rn claude-config/{CLAUDE.md,settings.json,MANIFEST.md,agents,skills,projects} ~/.claude/
```

Start a new Claude Code session afterwards; agents and skills load at session start.
`cp -n` will not overwrite an existing `~/.claude/CLAUDE.md` or `settings.json`; merge those by hand.

See `CLAUDE.md` for how the agents and skills fit together.

`reports/` is kept local (git-ignored). Create `~/.claude/reports/integration-audit.md`,
`installed-skills.md` and `environment-status.md` on each machine to record what is connected there.
