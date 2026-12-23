import { arcStroke, defineIcon, rect, rule, slash, stroke } from '../build/lib/recipe.ts';

const width = rule.line;

export default defineIcon({
  layers: slash([
    { add: rect(8, 2, 8, 12.75, 4) },
    { add: [arcStroke(12, 10.5, 7.25, 0, 180, width)] },
    { add: stroke([[12, 19], [12, 20.75]], { width }) },
  ]),
});
