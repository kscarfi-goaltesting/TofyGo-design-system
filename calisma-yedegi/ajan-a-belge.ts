// Belge ve ham değer denetimi; index.ts çalıştırmadan.
import { checkDocs, checkScreens } from '/home/user/tofygo-design-system/scripts/lib/docs-check.ts';
import { pick } from '/home/user/tofygo-design-system/scripts/lib/components.ts';
import { rawValues } from '/home/user/tofygo-design-system/scripts/lib/raw-values.ts';
const names = ['ReportBars', 'ReportCard', 'ActivityRow', 'Table', 'SafeAreaScreen'];
console.log('belge', await checkDocs(pick(names)));
console.log('ekranlar', await checkScreens());
console.log('ham değer', await rawValues([...names, 'ActionBar', 'NavigationBar']));
