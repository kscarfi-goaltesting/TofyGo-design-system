# Bütün birim testleri, parçalar hâlinde ve aynı anda. Sonuç $1 klasörüne yazılır.
D=${1:-/tmp/claude-0/s/845220281294/scratchpad/hepsi2}; mkdir -p $D; rm -f $D/*.txt
cd /home/user/tofygo-design-system
T0=$(date +%s)
(cd packages/core && npx vitest run > $D/core.txt 2>&1; echo "cikis $?" >> $D/core.txt)
(cd packages/react && npx vitest run --shard=1/2 > $D/web1.txt 2>&1; echo "cikis $?" >> $D/web1.txt) &
(cd packages/react && npx vitest run --shard=2/2 > $D/web2.txt 2>&1; echo "cikis $?" >> $D/web2.txt) &
wait
(cd packages/react-native && npx jest --silent --maxWorkers=3 > $D/native.txt 2>&1; echo "cikis $?" >> $D/native.txt) &
(cd packages/tokens && node --test "test/*.test.ts" > $D/token.txt 2>&1; echo "cikis $?" >> $D/token.txt; cd ../lint && node --test "test/*.test.js" > $D/lint.txt 2>&1; echo "cikis $?" >> $D/lint.txt; cd ../.. && node --test packages/brand/test/*.test.ts > $D/brand.txt 2>&1; echo "cikis $?" >> $D/brand.txt; cd packages/mcp-server && node --test "test/*.test.ts" > $D/mcp.txt 2>&1; echo "cikis $?" >> $D/mcp.txt) &
wait
echo "sure $(( $(date +%s) - T0 )) sn"
for f in core web1 web2 native; do echo "== $f"; grep -E "Tests |Tests:|cikis|FAIL|●.*›" $D/$f.txt | sort -u | cut -c1-200 | head -30; done
for f in token lint brand mcp; do echo "== $f"; grep -E "^# (pass|fail)|^not ok|cikis" $D/$f.txt | cut -c1-200 | head -20; done
