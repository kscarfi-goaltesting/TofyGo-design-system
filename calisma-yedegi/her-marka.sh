S=/tmp/claude-0/s/845220281294/scratchpad; O=$S/d6; B=http://127.0.0.1:6050/TofyGo-design-system; cd /home/user/tofygo-design-system; : > $O/her-ozet.txt
for m in kerte pirpir; do for t in web native; do n=$([ $t = web ] && echo storybook || echo native); s=$(date +%s)
nice -n 12 node scripts/every.ts $([ $t = native ] && echo --native) --base $B/marka/$m/$n --jobs 2 --json $O/her-$m-$t.json > $O/her-$m-$t.txt 2>&1; c=$?
echo "$(date -u +%H:%M) $([ $c = 0 ] && echo ✓ || echo ✗) her-$m-$t ($(( $(date +%s)-s )) sn) $(tail -1 $O/her-$m-$t.txt | cut -c1-140)" >> $O/her-ozet.txt; done; done; echo bitti >> $O/her-ozet.txt
