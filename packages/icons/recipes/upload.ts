import { defineIcon, stroke } from '../build/lib/recipe.ts';

const width = 2.75;

export default defineIcon({
  layers: [
    { part: 'arrow', add: [stroke([[12, 14.25], [12, 4]], { width }), stroke([[7, 8.75], [12, 3.75], [17, 8.75]], { width })] },
    { part: 'tray', add: stroke([[3.75, 15.5], [3.75, 20.25], [20.25, 20.25], [20.25, 15.5]], { width, radius: 3 }) },
  ],
});
