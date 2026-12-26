# Yan yana dizi kuralından önceki ve sonraki site: aynı makinede çekilip karşılaştırılır.
S=/tmp/claude-0/s/845220281294/scratchpad; cd /home/user/tofygo-design-system
rm -rf "${S:?}/ref-c2" "${S:?}/fark-c2"
bash $S/site-ile.sh $S/site-onceki 6094 "nice -n 4 node scripts/visual.ts --base {site}/storybook --native-base {site}/native --dir $S/ref-c2 --update --jobs 2" > $S/c2-ref.txt 2>&1
bash $S/site-ile.sh $S/site-yeni 6095 "nice -n 4 node scripts/visual.ts --base {site}/storybook --native-base {site}/native --dir $S/ref-c2 --out $S/fark-c2 --jobs 2" > $S/c2-fark.txt 2>&1
echo bitti >> $S/c2-fark.txt
