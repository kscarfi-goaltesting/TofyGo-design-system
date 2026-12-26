S=/tmp/claude-0/s/845220281294/scratchpad
bash $S/derle-yeni.sh
tail -2 $S/site-yeni.txt
bash $S/site-ile.sh $S/site-yeni 6071 "node scripts/acceptance.ts --base {site} --only studyo --jobs 3"
echo "studyo cikis $?"; date -u +%H:%M
