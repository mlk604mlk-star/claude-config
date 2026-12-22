# claude-config

Global Claude Code configuration: 256 skills (all in `my-skills/`),
settings, and environment reports. Mirrors the layout of `~/.claude/`.

## Install

```bash
git clone https://github.com/mlk604mlk-star/claude-config.git
bash claude-config/scripts/install.sh
```

`install.sh` copies everything into `~/.claude/` and backs up any file it replaces to
`~/.claude/backups/<UTC timestamp>/`.

### Automatic install in every new cloud session
The Default cloud environment's setup script runs, on each new session:

```bash
git clone -q --depth 1 https://github.com/mlk604mlk-star/claude-config.git /tmp/claude-config && bash /tmp/claude-config/scripts/install.sh
```

So any change pushed to this repo is picked up by the next new chat.

Start a new Claude Code session afterwards; skills load at session start.

All skills live in `my-skills/1-skills/<category>/<skill>/` (see `my-skills/README.md` for the full list);
`my-skills/2-design-prompts/` and `my-skills/3-scene-references/` hold prompts and reference scenes for video work.

See `CLAUDE.md` for how the skills fit together. Its routing table maps plain Arabic requests to skills, so nobody has to name one.
Skills listed in `my-skills/library.txt` install to `~/.claude/skill-library/` and are read on demand.

`reports/` is kept local (git-ignored). Create `~/.claude/reports/integration-audit.md`,
`installed-skills.md` and `environment-status.md` on each machine to record what is connected there.
