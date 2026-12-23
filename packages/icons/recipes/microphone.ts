import { arcStroke, defineIcon, rect, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.line;

export default defineIcon({
  layers: [
    { part: 'capsule', add: rect(8, 2, 8, 12.75, 4) },
    { part: 'stand', add: [arcStroke(12, 10.5, 7.25, 0, 180, width), stroke([[12, 17.75], [12, 20.75]], { width })] },
  ],
});
