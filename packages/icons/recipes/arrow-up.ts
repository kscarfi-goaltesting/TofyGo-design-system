import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.mark;

export default defineIcon({
  layers: [{ add: [stroke([[12, 19.75], [12, 4.5]], { width }), stroke([[5.5, 11], [12, 4.5], [18.5, 11]], { width })] }],
});
