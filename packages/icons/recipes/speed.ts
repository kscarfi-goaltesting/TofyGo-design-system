import { arcStroke, circle, defineIcon, rule, stroke } from '../build/lib/recipe.ts';

// Hız göstergesi: kalın kadran ve sağa yatmış ibre. Solar'ınki 24 px'te fişe benziyor.
export default defineIcon({
  layers: [
    { part: 'dial', add: arcStroke(12, 14, 8.6, 148, 392, 2.8) },
    { part: 'needle', add: [stroke([[12, 14.25], [14.6, 10.6]], { width: rule.line }), circle(12, 14.25, 2.4)] },
  ],
});
