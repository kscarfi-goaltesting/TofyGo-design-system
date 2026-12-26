cd /home/user/tofygo-design-system
S=/tmp/claude-0/s/845220281294/scratchpad
rm -f $S/kapi; node scripts/lib/serve.ts $S/site3 6041 /TofyGo-design-system > $S/serve6041.log 2>&1 & P=$!
sleep 2
nice -n 10 node scripts/acceptance.ts --base http://127.0.0.1:6041/TofyGo-design-system --only sayfalar --jobs 2 --json $S/sayfalar.json
echo "çıkış $?"; kill $P
