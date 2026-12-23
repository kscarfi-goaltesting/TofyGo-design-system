import { defineIcon, ring, stroke } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [{ add: [ring(10.25, 10.25, 6.75, 3), stroke([[15.75, 15.75], [20.1, 20.1]], { width: 3.5 })] }],
});
