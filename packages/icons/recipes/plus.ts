import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.mark;

export default defineIcon({
  layers: [{ add: [stroke([[5, 12], [19, 12]], { width }), stroke([[12, 5], [12, 19]], { width })] }],
});
