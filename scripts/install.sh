#!/usr/bin/env bash
# Install or refresh this config into ~/.claude (also used by the cloud environment setup script).
# Any existing file it replaces is first copied to ~/.claude/backups/<UTC timestamp>/. Never touches secrets.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
DST="$HOME/.claude"
BK="$DST/backups/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$DST"
cd "$SRC"
find CLAUDE.md settings.json MANIFEST.md agents skills projects -type f | while read -r f; do
  if [ -e "$DST/$f" ] && ! cmp -s "$f" "$DST/$f"; then
    mkdir -p "$BK/$(dirname "$f")"; cp -a "$DST/$f" "$BK/$f"
  fi
  mkdir -p "$DST/$(dirname "$f")"; cp -a "$f" "$DST/$f"
done
chmod +x "$DST/skills/multi-model-delegation/scripts/ask-gemini.sh" 2>/dev/null || true
echo "claude-config installed: $(ls "$DST/agents" | wc -l) agents"
