import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [{ add: [5.25, 12, 18.75].map((y) => stroke([[4.5, y], [19.5, y]], { width: rule.mark })) }],
});
