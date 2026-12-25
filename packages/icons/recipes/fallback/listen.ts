import { arcStroke, defineIcon, polygon, rule } from '../../build/lib/recipe.ts';

/** `sound-off` da bu gövdeyi kullanır. */
export const speaker = polygon([[2, 8.5], [5.75, 8.5], [12, 3.5], [12, 20.5], [5.75, 15.5], [2, 15.5]], 1.25);

// Hoparlör ve iki kalın dalga. Solar'ınkinin dalgaları 1,5 birimdir, kurala uymaz.
export default defineIcon({
  layers: [
    { part: 'body', add: speaker },
    { part: 'wave-far', add: arcStroke(8, 12, 12.75, -36, 36, rule.line) },
    { part: 'wave-near', add: arcStroke(8, 12, 8.75, -30, 30, rule.line) },
  ],
});
