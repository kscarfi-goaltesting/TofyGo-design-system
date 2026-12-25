#!/usr/bin/env bash
# Ağır komutları sıraya koyar: bilgisayarda aynı anda en fazla üçü koşar, önce gelen önce başlar. Birden çok kişi ya da ajan birlikte çalışırken gerekir.
#   scripts/slot.sh pnpm --filter @ds/react test
dir="${DS_SLOTS:-/tmp/ds-slots}"
mkdir -p "$dir"
ticket="$dir/sira-$(date +%s%N)-$$"
: > "$ticket"
trap 'rm -f "$ticket"' EXIT
# Yalnızca en öndeki boş yuvaya girer. Beklerken kapanan komutun sırası silinir.
turn() {
  local other
  for other in "$dir"/sira-*; do
    [ "$other" = "$ticket" ] && return 0
    kill -0 "${other##*-}" 2>/dev/null && return 1
    rm -f "$other"
  done
}
while :; do
  if turn; then
    for slot in 1 2 3; do
      exec 9>"$dir/$slot"
      if flock -n 9; then
        rm -f "$ticket"
        "$@"
        exit $?
      fi
    done
  fi
  sleep 0.3
done
