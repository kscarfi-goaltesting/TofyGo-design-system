# Deneme markalarıyla bütün native ve web testleri; yalnız düşenleri yazar.
cd /home/user/tofygo-design-system
for b in kerte pirpir; do
  (cd packages/react-native && BRAND=$b npx jest --silent --maxWorkers=2 > $S/native-$b.txt 2>&1); echo "native $b: $(grep -E '^Tests:' $S/native-$b.txt)"; grep -E "●.*›" $S/native-$b.txt | sort -u | cut -c1-200 | head -20
done
node --test packages/brand/test/*.test.ts > $S/marka-test.txt 2>&1; echo "marka: $(grep -E '^# (pass|fail)' $S/marka-test.txt | tr '\n' ' ')"; grep -E "^\s*not ok" $S/marka-test.txt | head
for b in kerte pirpir; do
  (cd packages/react && BRAND=$b npx vitest run > $S/web-$b.txt 2>&1); echo "web $b: $(sed 's/\x1b\[[0-9;]*m//g' $S/web-$b.txt | grep -E 'Tests ')"; sed 's/\x1b\[[0-9;]*m//g' $S/web-$b.txt | grep -E "FAIL" | sort -u | cut -c1-200 | head -30
done
date -u +%H:%M
