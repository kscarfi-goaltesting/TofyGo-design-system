#!/usr/bin/env bash
# Bileşen başına bir commit, sonra push:  gonder.sh X Y Z   (ortak dosyalar için: gonder.sh --ortak "mesaj" yol…)
set -euo pipefail
cd /home/user/tofygo-design-system
A="$(git log -1 --format=%an)"; M="$(git log -1 --format=%ae)"
c() { git -c user.name="$A" -c user.email="$M" commit -q -F - <<EOF
$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01DUkCuwCh7JiNUiabz7hNQY
EOF
}
if [ "${1:-}" = "--ortak" ]; then m="$2"; shift 2; git add -A -- "$@"; git diff --cached --quiet || c "$m"; exit 0; fi
if [ "${1:-}" = "--dizin" ]; then node scripts/index.ts --stage && { git diff --cached --quiet || c "$2"; }; exit 0; fi
for X in "$@"; do
  k="$(echo "$X" | sed -E 's/([a-z0-9])([A-Z])/\1-\2/g' | tr 'A-Z' 'a-z')"
  for p in "packages/react/src/$X" "packages/react-native/src/$X" "packages/tokens/tokens/component/$k.json" "apps/docs/src/components/$X" "packages/core/src/components/$X.ts"; do [ -e "$p" ] && git add -A -- "$p"; done
  if git diff --cached --quiet; then echo "$X: değişiklik yok"; continue; fi
  n="$(git log --oneline -1 -- "packages/react/src/$X" "packages/react-native/src/$X" | wc -l)"
  if [ "$n" -gt 0 ]; then c "$X: güncellendi"; else c "$X: web, native, test ve belge"; fi
done
