import { defineIcon, stroke } from '../build/lib/recipe.ts';

const width = 2.75;

export default defineIcon({
  layers: [
    { part: 'arrow', add: [stroke([[12, 3.75], [12, 14]], { width }), stroke([[7, 9.25], [12, 14.25], [17, 9.25]], { width })] },
    { part: 'tray', add: stroke([[3.75, 15.5], [3.75, 20.25], [20.25, 20.25], [20.25, 15.5]], { width, radius: 3 }) },
  ],
});
