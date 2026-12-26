import { loadTokens } from '/home/user/tofygo-design-system/packages/tokens/build/load.ts';
import { rampFrom, tableOf } from '/home/user/tofygo-design-system/packages/tokens/build/ramp.ts';
import { measureContrast } from '/home/user/tofygo-design-system/packages/tokens/build/contrast.ts';
import { closeSurfaces } from '/home/user/tofygo-design-system/packages/tokens/build/surfaces.ts';
for (const hex of ['#ffcc00', '#00aa55', '#7f4cdb']) {
  const r: any = await (rampFrom as any)({ brand: hex });
  console.log(hex, Object.keys(r).join(','));
  const t = await (tableOf as any)(r.colors ?? r);
  const m: any = (measureContrast as any)(t);
  console.log((m.failures ?? m.failed ?? m.problems ?? []).slice(0, 6), (closeSurfaces as any)(t).slice(0, 4));
}
