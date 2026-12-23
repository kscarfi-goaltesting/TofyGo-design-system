import { defineIcon, ring, stroke } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [
    { add: [ring(10.5, 10.5, 7.25, 2.5), stroke([[16.1, 16.1], [20.25, 20.25]], { width: 3.25 })] },
    { add: [stroke([[8.25, 10.5], [12.75, 10.5]], { width: 2 }), stroke([[10.5, 8.25], [10.5, 12.75]], { width: 2 })] },
  ],
});
