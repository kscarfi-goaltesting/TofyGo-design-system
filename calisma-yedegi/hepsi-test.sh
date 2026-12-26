cd /home/user/tofygo-design-system
S=/tmp/claude-0/s/845220281294/scratchpad
{
echo "== core"; (cd packages/core && npx vitest run 2>&1 | grep -E "Test Files|Tests |FAIL|✗|×" | cut -c1-240)
echo "== core kancalar + web"; (cd packages/react && npx vitest run 2>&1 | grep -E "Test Files|Tests |FAIL|AssertionError|Error:" | cut -c1-260)
echo "== native"; (cd packages/react-native && npx jest --silent 2>&1 | grep -E "^Tests:|^Test Suites:|●|FAIL" | sort | uniq | cut -c1-260)
echo "== token"; (cd packages/tokens && node --test "test/*.test.ts" 2>&1 | grep -E "^ℹ (pass|fail)|^# (pass|fail)|^✖|not ok" | cut -c1-240)
echo "== lint paketi"; (cd packages/lint && node --test "test/*.test.*" 2>&1 | grep -E "^ℹ (pass|fail)|^# (pass|fail)|^✖|not ok" | cut -c1-240)
echo "== art"; (cd packages/art && node --test "test/*.test.ts" 2>&1 | grep -E "^ℹ (pass|fail)|^# (pass|fail)|^✖|not ok" | cut -c1-240)
echo "== motion"; (cd packages/motion && node --test "test/*.test.ts" 2>&1 | grep -E "^ℹ (pass|fail)|^# (pass|fail)|^✖|not ok" | cut -c1-240)
echo "== eslint"; npx eslint --max-warnings 0 . 2>&1 | tail -40 | cut -c1-240
echo "== stylelint"; npx stylelint "packages/react/src/**/*.css" "apps/docs/src/**/*.css" 2>&1 | tail -30 | cut -c1-240
echo BITTI
} > $S/hepsi-test.txt 2>&1
