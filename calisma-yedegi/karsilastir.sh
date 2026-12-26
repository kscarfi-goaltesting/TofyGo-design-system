#!/bin/bash
# karsilastir.sh <fark klasörü> [bileşen…]: yeni-site'ı önceki görüntülerle karşılaştırır
S=/tmp/claude-0/s/845220281294/scratchpad; F=$1; shift
cd /home/user/tofygo-design-system && node scripts/visual.ts --base http://127.0.0.1:6031/TofyGo-design-system/storybook --native-base http://127.0.0.1:6031/TofyGo-design-system/native --dir $S/gorsel-ref --out $S/$F --jobs 4 "$@" > $S/gorsel-sonuc.txt 2>&1
tail -60 $S/gorsel-sonuc.txt
