import { checkScreens, tightCards } from '/home/user/tofygo-design-system/scripts/lib/docs-check.ts';
import { execFileSync } from 'node:child_process';
console.log('bugün:', await checkScreens());
for (const f of ['Settings/Settings', 'FamilyReport/FamilyReport', 'TeacherPanel/TeacherPanel', 'ClassForm/ClassForm', 'Passport/Passport']) console.log('eski', f, tightCards(execFileSync('cat', [`/tmp/claude-0/s/845220281294/scratchpad/ek-agac/oyunlar/apps/docs/src/screens/${f}.tsx`], { encoding: 'utf8' })));
