import { defineIcon, path, ring } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [{ add: [ring(12, 12, 8.75, 2.5), path('M12 3.5V20.5A8.5 8.5 0 0 0 12 3.5Z')] }],
});
