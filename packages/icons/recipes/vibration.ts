import { arcStroke, defineIcon, rect, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.line;

// Telefon ve iki yanında titreşimi. Solar'ınki ince dalgalıdır, küçük boyda kaybolur.
export default defineIcon({
  layers: [
    { part: 'wave-left', add: arcStroke(12, 12, 8.75, 152, 208, width) },
    { part: 'phone', add: rect(6.75, 2, 10.5, 20, 3.25), cut: stroke([[10.75, 18.25], [13.25, 18.25]], { width: 2 }) },
    { part: 'wave-right', add: arcStroke(12, 12, 8.75, -28, 28, width) },
  ],
});
