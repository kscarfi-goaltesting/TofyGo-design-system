import { defineIcon, polygon, rule, stroke } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [{ add: [polygon([[3, 2], [18.5, 12], [3, 22]], 3), stroke([[20, 5], [20, 19]], { width: rule.mark })] }],
});
