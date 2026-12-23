import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.mark;

export default defineIcon({
  layers: [{ add: [stroke([[12, 4.25], [12, 19.5]], { width }), stroke([[5.5, 13], [12, 19.5], [18.5, 13]], { width })] }],
});
