import { arcStroke, defineIcon, rule, stroke } from '../build/lib/recipe.ts';

// Kapalı göz: alt kapak ve üç kirpik. Çizgiyle kesilen göz 24 px'te okunmuyor.
const width = rule.line;
const lash = (deg: number, to: number) => {
  const a = (deg * Math.PI) / 180;
  const at = (r: number): [number, number] => [12 + r * Math.cos(a), 2 + r * Math.sin(a)];
  return stroke([at(10.5), at(to)], { width });
};

export default defineIcon({
  layers: [{ add: [arcStroke(12, 2, 10, 29, 151, width), lash(60, 14), lash(90, 14.75), lash(120, 14)] }],
});
