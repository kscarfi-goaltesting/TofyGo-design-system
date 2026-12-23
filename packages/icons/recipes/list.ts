import { circle, defineIcon, stroke } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [{ add: [5.25, 12, 18.75].flatMap((y) => [circle(4.25, y, 2), stroke([[10, y], [20.25, y]], { width: 2.75 })]) }],
});
