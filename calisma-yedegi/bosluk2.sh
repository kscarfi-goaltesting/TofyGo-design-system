# Ajanlar dururken koşan uzun iş: üç markanın altı Storybook'u, bütün bileşenlere aynı sorular, denetimler, föyler.
# Her adımın günlüğü $S/bosluk/<ad>.txt, özeti $S/bosluk/ozet.txt.
S=/tmp/claude-0/s/845220281294/scratchpad; O=$S/bosluk; SITE=$S/site-son; P=6023; B=http://127.0.0.1:$P/TofyGo-design-system
cd /home/user/tofygo-design-system
: > $O/ozet.txt
say() { echo "$(date -u +%H:%M) $*" | tee -a $O/ozet.txt; }
step() { name=$1; shift; start=$(date +%s); "$@" > $O/$name.txt 2>&1; code=$?; say "$([ $code = 0 ] && echo ✓ || echo ✗) $name ($(( $(date +%s) - start )) sn)"; }
for b in tofygo kerte pirpir; do step marka-$b node packages/brand/build/cli.ts $b; done
step dizin node scripts/index.ts
book() { # klasör marka uygulama
  rm -rf "$SITE/$1"; mkdir -p "$SITE/$1"
  (cd apps/$3 && BRAND=$2 STORYBOOK_DISABLE_TELEMETRY=1 NODE_OPTIONS=--max-old-space-size=4096 npx storybook build -o "$SITE/$1" --quiet)
}
export -f book; export SITE
step sb-web bash -c 'book storybook tofygo docs' &
step sb-native bash -c 'book native tofygo docs-native' &
wait
step sb-kerte-web bash -c 'book marka/kerte/storybook kerte docs' &
step sb-kerte-native bash -c 'book marka/kerte/native kerte docs-native' &
wait
step sb-pirpir-web bash -c 'book marka/pirpir/storybook pirpir docs' &
step sb-pirpir-native bash -c 'book marka/pirpir/native pirpir docs-native' &
wait
if ! curl -s -m 5 -o /dev/null $B/storybook/index.json; then (setsid nohup node scripts/lib/serve.ts $SITE $P /TofyGo-design-system > $O/sunucu.txt 2>&1 &); sleep 4; fi
for b in pirpir; do
  step denetim-$b-web node scripts/audit.ts --base $B/marka/$b/storybook --jobs 3 --json $O/denetim-$b-web.json
  step denetim-$b-native node scripts/audit.ts --native --base $B/marka/$b/native --jobs 3 --json $O/denetim-$b-native.json
done
step gorsel node scripts/visual.ts --base $B/storybook --native-base $B/native --dir $S/once-yeni --out $S/gorsel-son --jobs 3
step her-web node scripts/every.ts --base $B/storybook --jobs 3 --json $O/her-web.json
step her-native node scripts/every.ts --native --base $B/native --jobs 3 --json $O/her-native.json
for b in pirpir kerte; do step her-$b node scripts/every.ts --base $B/marka/$b/storybook --jobs 3 --json $O/her-$b.json; done
step kabul node scripts/acceptance.ts --base $B --only renk,boylar,klavye,ekranlar,uzun --jobs 3
step axe-web node scripts/audit.ts --base $B/storybook --jobs 3 --every-mode --rules axe --json $O/axe-web.json
step axe-native node scripts/audit.ts --native --base $B/native --jobs 3 --every-mode --rules axe --json $O/axe-native.json
for b in kerte pirpir; do step axe-$b node scripts/audit.ts --base $B/marka/$b/storybook --jobs 3 --every-mode --rules axe --json $O/axe-$b.json; step axe-$b-native node scripts/audit.ts --native --base $B/marka/$b/native --jobs 3 --every-mode --rules axe --json $O/axe-$b-native.json; done
step foy node $S/foy.mjs $S/foy --web $B/storybook --native $B/native --jobs 3 $(node -e "const {components}=JSON.parse(require('fs').readFileSync('docs/bilesen-matrisi.json','utf8'));const k=n=>n.replace(/QRCode/,'qrcode').replace(/([a-z0-9])([A-Z])/g,'\$1-\$2').toLowerCase();console.log(components.map(c=>k(c.name)).join(' '))")
step denetim-web node scripts/audit.ts --base $B/storybook --jobs 3 --json $O/denetim-web.json
step denetim-native node scripts/audit.ts --native --base $B/native --jobs 3 --json $O/denetim-native.json
say bitti
