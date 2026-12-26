import { readManifest, buildAll, iconKit } from '/home/user/tofygo-design-system/packages/icons/build/lib/icons.ts';
import * as rules from '/home/user/tofygo-design-system/packages/icons/build/lib/rules.ts';
import { readBrand } from '/home/user/tofygo-design-system/packages/brand/build/read.ts';
const built = await buildAll(readManifest(), iconKit(readBrand('pirpir')));
for (const icon of built) if (['emblem', 'emblem-trail', 'passport-stamp'].includes(icon.entry.name)) {
  const r = rules.inspect(icon) as any;
  console.log(icon.entry.name, JSON.stringify(r.findings.map((f: any) => f.message)), JSON.stringify(r.gap ?? r.measures?.gap ?? Object.keys(r)).slice(0, 400));
}
