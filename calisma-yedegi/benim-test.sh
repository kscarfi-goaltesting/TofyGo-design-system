cd /home/user/tofygo-design-system
echo "== art"; (cd packages/art && scripts= node --test "test/*.test.ts" 2>&1 | grep -E "^# (pass|fail)|not ok|^✖" | head -20)
echo "== core"; (cd packages/core && npx vitest run 2>&1 | grep -E "FAIL|Tests|✗|×" | head -20)
echo "== web"; (cd packages/react && ../../scripts/slot.sh npx vitest run src/TofyStage/ src/EmptyState/ src/OfflineState/ src/LoadingPaws/ src/DayDone/ src/Celebration/ src/LessonProgress/ src/JourneyMap/ src/Grid/ src/Indicator/ 2>&1 | grep -E "FAIL|Tests|AssertionError|Error:" | head -30)
echo "== native"; (cd packages/react-native && ../../scripts/slot.sh npx jest --silent src/TofyStage/ src/EmptyState/ src/OfflineState/ src/LoadingPaws/ src/DayDone/ src/Celebration/ src/LessonProgress/ src/JourneyMap/ src/Grid/ src/Indicator/ 2>&1 | grep -E "●|^Tests:|FAIL" | sort -u | head -30)
echo "== belge"; node scripts/check.ts TofyStage EmptyState OfflineState LoadingPaws DayDone Celebration LessonProgress JourneyMap --only docs,raw 2>&1 | tail -30
echo BİTTİ
