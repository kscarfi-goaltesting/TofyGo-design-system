import { defineIcon, polygon, rule, stroke } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [{ add: [polygon([[21, 2], [21, 22], [5.5, 12]], 3), stroke([[4, 5], [4, 19]], { width: rule.mark })] }],
});
