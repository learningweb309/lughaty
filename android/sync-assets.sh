#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/android/app/src/main/assets/www"
mkdir -p "$DEST"
rm -f "$DEST"/*
for f in *.html *.js *.css ATTRIBUTION.md; do
  [[ -f "$f" ]] || continue
  [[ "$f" == preview* ]] && continue
  cp "$ROOT/$f" "$DEST/$f"
done
if grep -RniE 'translate-files\.js|translate-inplace\.js|translate-file-engine\.js|translate-models\.js|id="dfFile"|id="bfSection"' "$DEST"; then
  echo 'Unexpected removed file-translation UI/resource remains in Android assets.' >&2
  exit 1
fi
echo "Android web assets synced from $ROOT"
