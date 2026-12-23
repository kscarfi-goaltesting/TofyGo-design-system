import { circle, defineIcon } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [{ add: [5, 12, 19].flatMap((y) => [circle(8.25, y, 2), circle(15.75, y, 2)]) }],
});
