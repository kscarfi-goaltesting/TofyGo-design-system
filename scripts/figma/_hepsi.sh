# Bütün bileşenleri altı parçada yerelde karşılaştırır.
S=/tmp/claude-0/s/845220281294/scratchpad/figma; rm -f $S/f?.txt
for i in 0 1 2 3 4 5 6 7; do (timeout 105 node scripts/figma/_fark.ts $(awk -v i=$i 'NR%8==i' <(tr ' ' '\n' < $S/adlar.txt | grep .)) > $S/f$i.txt 2>&1; echo "cikis $?" >> $S/f$i.txt) & done; wait
grep -h "temiz\|cikis" $S/f?.txt | tr '\n' ' '; echo; grep -hv "temiz\|cikis" $S/f?.txt | cut -c1-${1:-300}
