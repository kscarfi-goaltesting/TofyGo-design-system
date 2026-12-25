import { defineIcon, rect } from '../build/lib/recipe.ts';

// Üç köşe karesi ve birkaç nokta. Solar'ınki ince çizgilidir ve iki kat yer tutar.
const corner = (x: number, y: number) => ({ add: rect(x, y, 8.9, 8.9, 2.75), cut: rect(x + 2.85, y + 2.85, 3.2, 3.2, 0.9) });
const dot = (x: number, y: number) => rect(x, y, 3.65, 3.65, 1.1);

export default defineIcon({
  layers: [corner(2, 2), corner(13.1, 2), corner(2, 13.1), { add: [dot(13.1, 13.1), dot(18.35, 13.1), dot(18.35, 18.35)] }],
});
