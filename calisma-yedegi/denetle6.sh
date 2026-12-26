# 6050'deki altı önizlemeyi uçtan uca denetler. Özet $S/d6/ozet.txt, günlükler $S/d6/<ad>.txt
S=/tmp/claude-0/s/845220281294/scratchpad; O=$S/d6; B=http://127.0.0.1:6050/TofyGo-design-system; cd /home/user/tofygo-design-system
: > $O/ozet.txt
step() { local name=$1; shift; local start=$(date +%s); "$@" > $O/$name.txt 2>&1; local code=$?; echo "$(date -u +%H:%M) $([ $code = 0 ] && echo ✓ || echo ✗) $name ($(( $(date +%s) - start )) sn) $(tail -1 $O/$name.txt | cut -c1-120)" >> $O/ozet.txt; }
J=2
one() { for b in "" marka/kerte/ marka/pirpir/; do n=${b//\//-}; step denetim-${n}web node scripts/audit.ts --base $B/${b}storybook --jobs $J --json $O/denetim-${n}web.json; step her-${n}web node scripts/every.ts --base $B/${b}storybook --jobs $J --json $O/her-${n}web.json; done; step kabul node scripts/acceptance.ts --base $B --native-base $B/native --jobs $J --json $O/kabul.json; }
two() { for b in "" marka/kerte/ marka/pirpir/; do n=${b//\//-}; step denetim-${n}native node scripts/audit.ts --native --base $B/${b}native --jobs $J --json $O/denetim-${n}native.json; step her-${n}native node scripts/every.ts --native --base $B/${b}native --jobs $J --json $O/her-${n}native.json; done; step belge node scripts/audit-docs.ts --base $B/storybook --jobs $J; }
one & two & wait
date -u '+%H:%M bitti' >> $O/ozet.txt
