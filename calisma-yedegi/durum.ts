import { checkStates } from '/home/user/tofygo-design-system/scripts/lib/docs-check.ts';
import { components } from '/home/user/tofygo-design-system/scripts/lib/components.ts';
const problems = checkStates(components);
console.log(problems.length); console.log(problems.map((p) => p.split('" durumunun')[0]).join('\n'));
