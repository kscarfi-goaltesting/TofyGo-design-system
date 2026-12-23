import { defineIcon, place, rect, transform } from '../build/lib/recipe.ts';

const leaning = transform(rect(-2.25, -8.75, 4.5, 17.5, 1.5), place(1, -12, 17.95, 12.2));

export default defineIcon({
  layers: [{ add: [rect(2, 3, 4.5, 18, 1.5), rect(8, 3, 4.5, 18, 1.5), leaning] }],
});
