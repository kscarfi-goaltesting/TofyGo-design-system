import { arcStroke, circle, defineIcon, rule } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [
    { part: 'dot', add: circle(12, 18.5, 2.35) },
    { part: 'wave-near', add: arcStroke(12, 18.75, 7.6, 226, 314, rule.line) },
    { part: 'wave-far', add: arcStroke(12, 18.75, 12.9, 228, 312, rule.line) },
  ],
});
