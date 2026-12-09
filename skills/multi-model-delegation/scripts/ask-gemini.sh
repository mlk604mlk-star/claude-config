#!/usr/bin/env bash
# Advisory-only call to Google Gemini (text in, text out; no tools, no file access).
# Uses Gemini's OpenAI-compatible endpoint, which takes the key as "Authorization: Bearer".
# Auth: in the cloud the key is injected by the environment's network proxy (network secret for
# generativelanguage.googleapis.com); locally it is read from $GEMINI_API_KEY.
# The key is never printed or written to disk by this script.
# Usage:
#   ask-gemini.sh --list                         # list models available to this key
#   ask-gemini.sh -m <model> -f <prompt-file>    # send a prompt file, print the answer
#   ask-gemini.sh -m <model> -p "<prompt>"       # send an inline prompt
set -euo pipefail
API="https://generativelanguage.googleapis.com/v1beta/openai"
KEY="${GEMINI_API_KEY:-proxy-injected}"   # placeholder; the proxy replaces it when a network secret exists
MODEL=""; PROMPT=""; MODE="ask"
while [[ $# -gt 0 ]]; do case "$1" in
  --list) MODE="list"; shift;;
  -m) MODEL="$2"; shift 2;;
  -f) PROMPT="$(cat "$2")"; shift 2;;
  -p) PROMPT="$2"; shift 2;;
  -h|--help) sed -n '2,12p' "$0"; exit 0;;
  *) echo "unknown arg: $1" >&2; exit 2;;
esac; done
hdr=(-H "Authorization: Bearer ${KEY}" -H "Content-Type: application/json")
err() { echo "$1" | jq -r 'if type=="array" then .[0] else . end | .error | "ERROR \(.code // "?"): \(.message // .)"' >&2; }
if [[ $MODE == list ]]; then
  out=$(curl -sS -m 30 "${hdr[@]}" "$API/models") || { echo "NETWORK_ERROR" >&2; exit 3; }
  if echo "$out" | jq -e 'if type=="array" then .[0].error else .error end' >/dev/null 2>&1; then err "$out"; exit 4; fi
  echo "$out" | jq -r '.data[].id | sub("^models/";"")'
  exit 0
fi
[[ -z $MODEL || -z $PROMPT ]] && { echo "need -m and -f/-p" >&2; exit 2; }
body=$(jq -n --arg m "$MODEL" --arg t "$PROMPT" '{model:$m, messages:[{role:"user",content:$t}]}')
out=$(curl -sS -m 300 "${hdr[@]}" -d "$body" "$API/chat/completions") || { echo "NETWORK_ERROR" >&2; exit 3; }
if echo "$out" | jq -e 'if type=="array" then .[0].error else .error end' >/dev/null 2>&1; then err "$out"; exit 4; fi
echo "$out" | jq -r '.choices[0].message.content'
echo "$out" | jq -r '"\n---\nmodel: \(.model) | tokens in/out: \(.usage.prompt_tokens // "?")/\(.usage.completion_tokens // "?") | finish: \(.choices[0].finish_reason // "?")"'
