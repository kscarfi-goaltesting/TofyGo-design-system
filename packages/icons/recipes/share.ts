import { circle, defineIcon, stroke } from '../build/lib/recipe.ts';

const width = 2.25;

export default defineIcon({
  layers: [
    {
      add: [
        stroke([[17.5, 5.5], [6.25, 12]], { width }),
        stroke([[6.25, 12], [17.5, 18.5]], { width }),
        circle(17.5, 5.5, 3.5),
        circle(5.75, 12, 3.5),
        circle(17.5, 18.5, 3.5),
      ],
    },
  ],
});
