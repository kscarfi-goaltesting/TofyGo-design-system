# Yayındaki sürümün görüntülerini bu makinede referans yazar, yeni derlemeyi onunla karşılaştırır.
S=/tmp/claude-0/s/845220281294/scratchpad; cd /home/user/tofygo-design-system
O=http://127.0.0.1:6054/TofyGo-design-system; Y=http://127.0.0.1:6053/TofyGo-design-system
rm -rf $S/ref-yerel $S/fark-yerel
nice -n 8 node scripts/visual.ts --base $O/storybook --native-base $O/native --dir $S/ref-yerel --update --jobs 3 > $S/ref-yerel.txt 2>&1; tail -1 $S/ref-yerel.txt; date -u +%H:%M
nice -n 8 node scripts/visual.ts --base $Y/storybook --native-base $Y/native --dir $S/ref-yerel --out $S/fark-yerel --jobs 3 > $S/fark-yerel.txt 2>&1; tail -1 $S/fark-yerel.txt; date -u +%H:%M
