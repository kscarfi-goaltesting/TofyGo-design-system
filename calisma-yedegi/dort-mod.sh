# Öbür yerel denemeler bitince: axe, iki kütüphanenin her hikâyesinde, dört renk modunda ve iki kitlede.
S=/tmp/claude-0/s/845220281294/scratchpad
cd /home/user/tofygo-design-system
while pgrep -f "scripts/acceptance.ts --base" > /dev/null || pgrep -f "build/compare.ts" > /dev/null; do sleep 5; done
B=http://127.0.0.1:6056/TofyGo-design-system
node scripts/audit.ts --base $B/storybook --every-mode --rules axe --jobs 4 > $S/dort-mod-web.txt 2>&1
tail -6 $S/dort-mod-web.txt | cut -c1-300
node scripts/audit.ts --native --base $B/native --every-mode --rules axe --jobs 4 > $S/dort-mod-native.txt 2>&1
tail -6 $S/dort-mod-native.txt | cut -c1-300
date -u +%H:%M
