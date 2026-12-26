cd /home/user/tofygo-design-system; S=/tmp/claude-0/s/845220281294/scratchpad
rm -rf $S/site-yeni; nice -n 5 node scripts/build-site.ts --out $S/site-yeni > $S/site-yeni.txt 2>&1; echo "cikis $?" >> $S/site-yeni.txt; date -u +%H:%M >> $S/site-yeni.txt
