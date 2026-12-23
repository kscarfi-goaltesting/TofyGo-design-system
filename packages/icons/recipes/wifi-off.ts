import { arcStroke, circle, defineIcon, rule, slash } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: slash([
    { add: circle(12, 18.5, 2.35) },
    { add: arcStroke(12, 18.75, 7.6, 226, 314, rule.line) },
    { add: arcStroke(12, 18.75, 12.9, 228, 312, rule.line) },
  ]),
});
