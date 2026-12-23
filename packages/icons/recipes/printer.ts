import { circle, defineIcon, polygon, rect } from '../build/lib/recipe.ts';

export default defineIcon({
  layers: [
    { add: rect(6.5, 2, 11, 4.5, [2.5, 2.5, 0.75, 0.75]) },
    {
      add: polygon([[2, 8, 3], [22, 8, 3], [22, 18.25, 2.2], [19, 18.25, 0.8], [19, 13.5, 0.75], [5, 13.5, 0.75], [5, 18.25, 0.8], [2, 18.25, 2.2]]),
      cut: circle(18, 10.75, 0.8),
    },
    { add: rect(6.5, 15, 11, 7, [0.75, 0.75, 2.5, 2.5]) },
  ],
});
