set -e
S=/tmp/claude-0/s/845220281294/scratchpad
cd $S/agac
pnpm -s tokens > /dev/null
rm -rf $S/site4
node apps/kitap/src/build.ts --cikis $S/site4 --taban /TofyGo-design-system --eksik
(cd apps/docs && STORYBOOK_DISABLE_TELEMETRY=1 pnpm exec storybook build -o $S/site4/storybook --quiet) > $S/site4-web.log 2>&1 &
W=$!
(cd apps/docs-native && STORYBOOK_DISABLE_TELEMETRY=1 pnpm exec storybook build -o $S/site4/native --quiet) > $S/site4-native.log 2>&1 &
N=$!
wait $W && echo "web tamam"
wait $N && echo "native tamam"
for f in AGENTS.md DESIGN.md llms.txt llms-full.txt; do cp $f $S/site4/$f; done
echo SITE-BITTI
