import { defineIcon, stroke } from '../build/lib/recipe.ts';

const width = 2.75;

export default defineIcon({
  layers: [
    {
      add: [
        stroke([[9, 3.75], [4.25, 8.5], [9, 13.25]], { width }),
        stroke([[4.25, 8.5], [19.75, 8.5], [19.75, 19.5], [9, 19.5]], { width, radius: 5.49 }),
      ],
    },
  ],
});
