import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.mark;

export default defineIcon({
  layers: [{ add: [stroke([[19.75, 12], [4.5, 12]], { width }), stroke([[11, 5.5], [4.5, 12], [11, 18.5]], { width })] }],
});
