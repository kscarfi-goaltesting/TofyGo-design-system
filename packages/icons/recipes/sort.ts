import { defineIcon, polygon } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [
    {
      add: [
        polygon([[12, 2], [18.75, 10], [5.25, 10]], 1.5),
        polygon([[12, 22], [5.25, 14], [18.75, 14]], 1.5),
      ],
    },
  ],
});
