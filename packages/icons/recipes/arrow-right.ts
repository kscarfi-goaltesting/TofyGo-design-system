import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.mark;

export default defineIcon({
  layers: [{ add: [stroke([[4.25, 12], [19.5, 12]], { width }), stroke([[13, 5.5], [19.5, 12], [13, 18.5]], { width })] }],
});
