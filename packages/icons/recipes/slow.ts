import { circle, defineIcon, ellipse, path, stroke } from '../build/lib/recipe.ts';

// Kaplumbağa: yavaş dinleme. Kabuk, gövde ve baş; kabuktaki iki çizgi 1,5 birimlik boşluktur.
export default defineIcon({
  layers: [
    {
      part: 'shell',
      add: path('M2 13C2 8.3 4.9 4.5 8.6 4.5S15.2 8.3 15.2 13C15.2 13.6 14.7 14.1 14.1 14.1H3.1C2.5 14.1 2 13.6 2 13Z'),
      cut: [stroke([[7, 7.8], [5.9, 11.3]], { width: 1.5 }), stroke([[10.2, 7.8], [11.3, 11.3]], { width: 1.5 })],
    },
    {
      part: 'body',
      add: [
        stroke([[5.4, 16.9], [16.7, 16.9], [19.3, 13]], { width: 2.6, radius: 2 }),
        ellipse(19.2, 10.9, 2.75, 3.1),
        stroke([[5.9, 17], [5.9, 19.1]], { width: 3.6 }),
        stroke([[12.2, 17], [12.2, 19.1]], { width: 3.6 }),
      ],
      cut: circle(19.2, 10.7, 0.8),
    },
  ],
});
