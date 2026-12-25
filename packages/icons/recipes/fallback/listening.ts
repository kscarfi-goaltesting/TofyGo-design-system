import { arcStroke, defineIcon, rect } from '../../build/lib/recipe.ts';

// Kulaklık: kalın bant ve iki yastık. Solar'ınkinin bandı 1,5 birimdir, kurala uymaz.
export default defineIcon({
  layers: [{ add: [arcStroke(12, 12, 8.5, 180, 360, 3), rect(2, 12, 5.5, 9.25, [0, 2.25, 2.25, 2.25]), rect(16.5, 12, 5.5, 9.25, [2.25, 0, 2.25, 2.25])] }],
});
