cd /home/user/tofygo-design-system
B=http://127.0.0.1:6022/TofyGo-design-system
nice -n 14 node scripts/every.ts --base $B/storybook --jobs 2 --json $1/her-web.json > $1/her-web.txt 2>&1
nice -n 14 node scripts/every.ts --native --base $B/native --jobs 2 --json $1/her-native.json > $1/her-native.txt 2>&1
echo bitti >> $1/her-native.txt
