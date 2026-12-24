import { arcStroke, circle, defineIcon, rule, stroke } from '../build/lib/recipe.ts';

// Bağlantı yok: dalgalar bütün kalır, sağ alta çarpı gelir. Eğik çizgi dalgaları okunmaz kırıntılara bölüyordu.
const width = rule.line;

export default defineIcon({
  layers: [
    {
      add: [
        arcStroke(12, 17.75, 12.9, 228, 312, width),
        arcStroke(12, 17.75, 7.6, 226, 306, width),
        circle(11, 18.4, 2.1),
        stroke([[16.6, 15.9], [20.7, 20]], { width }),
        stroke([[20.7, 15.9], [16.6, 20]], { width }),
      ],
    },
  ],
});
