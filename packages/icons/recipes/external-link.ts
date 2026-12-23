import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.line;

export default defineIcon({
  layers: [
    { part: 'frame', add: stroke([[8.75, 4.75], [4, 4.75], [4, 20], [19.25, 20], [19.25, 15.25]], { width, radius: 3.5 }) },
    {
      part: 'arrow',
      add: [stroke([[13, 3.5], [20.5, 3.5], [20.5, 11]], { width }), stroke([[20.5, 3.5], [11, 13]], { width })],
    },
  ],
});
