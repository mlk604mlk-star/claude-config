#!/usr/bin/env bash
# Install or refresh this config into ~/.claude (also used by the cloud environment setup script).
# Any existing file it replaces is first copied to ~/.claude/backups/<UTC timestamp>/. Never touches secrets.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
DST="$HOME/.claude"
BK="$DST/backups/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$DST"
cd "$SRC"
find CLAUDE.md settings.json MANIFEST.md agents projects -type f | while read -r f; do
  if [ -e "$DST/$f" ] && ! cmp -s "$f" "$DST/$f"; then
    mkdir -p "$BK/$(dirname "$f")"; cp -a "$DST/$f" "$BK/$f"
  fi
  mkdir -p "$DST/$(dirname "$f")"; cp -a "$f" "$DST/$f"
done
# Skills live in my-skills/1-skills/<category>/<skill>/; Claude Code only loads ~/.claude/skills/<skill>/,
# so each skill is copied there flat. Skills Claude already provides (my-skills/provided-by-claude.txt) are kept
# only as a copy and not installed, so nothing loads twice.
find my-skills/1-skills -mindepth 2 -maxdepth 2 -type d | while read -r d; do
  n="$(basename "$d")"
  if grep -qxF "${d#my-skills/1-skills/}" my-skills/provided-by-claude.txt; then continue; fi
  find "$d" -type f | while read -r f; do
    t="skills/$n/${f#"$d"/}"
    if [ -e "$DST/$t" ] && ! cmp -s "$f" "$DST/$t"; then
      mkdir -p "$BK/$(dirname "$t")"; cp -a "$DST/$t" "$BK/$t"
    fi
    mkdir -p "$DST/$(dirname "$t")"; cp -a "$f" "$DST/$t"
  done
done
chmod +x "$DST/skills/multi-model-delegation/scripts/ask-gemini.sh" 2>/dev/null || true
echo "claude-config installed: $(ls "$DST/agents" | wc -l) agents, $(find my-skills/1-skills -mindepth 2 -maxdepth 2 -type d | wc -l) skills in my-skills ($(grep -vc "^#" my-skills/provided-by-claude.txt) already provided by Claude, not reinstalled)"
