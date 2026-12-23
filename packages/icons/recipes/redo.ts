import { defineIcon, stroke } from '../build/lib/recipe.ts';

const width = 2.75;

export default defineIcon({
  layers: [
    {
      add: [
        stroke([[15, 3.75], [19.75, 8.5], [15, 13.25]], { width }),
        stroke([[19.75, 8.5], [4.25, 8.5], [4.25, 19.5], [15, 19.5]], { width, radius: 5.49 }),
      ],
    },
  ],
});
