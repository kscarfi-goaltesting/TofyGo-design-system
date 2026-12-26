#!/bin/bash
# Bütün tip denetimleri sırayla; sonuç tipler.txt
cd /home/user/tofygo-design-system
O=/tmp/claude-0/s/845220281294/scratchpad/tipler.txt
: > $O
for p in packages/core packages/art packages/motion packages/react packages/react-native packages/tokens apps/kitap apps/docs apps/docs-native apps/mobile scripts; do
  [ -f $p/tsconfig.json ] || continue
  bash scripts/slot.sh npx tsc -p $p/tsconfig.json --noEmit > /tmp/claude-0/s/845220281294/scratchpad/tip-tek.txt 2>&1
  echo "== $p çıkış $?" >> $O; head -12 /tmp/claude-0/s/845220281294/scratchpad/tip-tek.txt >> $O
done
echo BITTI >> $O
