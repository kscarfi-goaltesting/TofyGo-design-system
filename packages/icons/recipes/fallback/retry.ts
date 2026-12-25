import { arcStroke, defineIcon, polygon } from '../../build/lib/recipe.ts';

// Saat yönünde dönen ok. Solar'ınki 1,5 birimlik çizgidir, kurala uymaz.
export default defineIcon({
  layers: [{ add: [arcStroke(12, 12.25, 7.75, 14, 315, 2.75), polygon([[20.75, 3], [20.75, 10.75], [13, 10.75]], 1)] }],
});
