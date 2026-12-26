S=/tmp/claude-0/s/845220281294/scratchpad; cd $S/surum1
pnpm build > $S/surum1-paket.txt 2>&1; echo "paketler $?"
nice -n 5 node scripts/build-site.ts --out $S/surum1-site > $S/surum1-derle.txt 2>&1; echo "derleme $?"; tail -3 $S/surum1-derle.txt; date -u +%H:%M
