#!/usr/bin/env bash
# Ağır komutları sıraya koyar: bilgisayarda aynı anda en fazla üçü koşar. Birden çok kişi ya da ajan birlikte çalışırken gerekir.
#   scripts/slot.sh pnpm --filter @tofygo/react test
dir="${TOFYGO_SLOTS:-/tmp/tofygo-slots}"
mkdir -p "$dir"
while :; do
  for slot in 1 2 3; do
    exec 9>"$dir/$slot"
    if flock -n 9; then
      "$@"
      exit $?
    fi
  done
  sleep 0.5
done
