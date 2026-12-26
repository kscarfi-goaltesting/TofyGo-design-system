set -e
cd /home/user/tofygo-design-system
S=/tmp/claude-0/s/845220281294/scratchpad
rm -rf $S/site6
node apps/kitap/src/build.ts --cikis $S/site6 --taban /TofyGo-design-system --eksik
(cd apps/docs && STORYBOOK_DISABLE_TELEMETRY=1 pnpm exec storybook build -o $S/site6/storybook --quiet) > $S/site6-web.log 2>&1 &
W=$!
(cd apps/docs-native && STORYBOOK_DISABLE_TELEMETRY=1 pnpm exec storybook build -o $S/site6/native --quiet) > $S/site6-native.log 2>&1 &
N=$!
wait $W && echo "web tamam"
wait $N && echo "native tamam"
for f in AGENTS.md DESIGN.md llms.txt llms-full.txt; do cp $f $S/site6/$f; done
echo SITE-BITTI
