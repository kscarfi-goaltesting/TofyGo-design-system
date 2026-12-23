import { defineIcon, path, rule, stroke } from '../build/lib/recipe.ts';

// Bayrak: hedef ve bitiş. Solar'daki "target" nişangâha benzediği için kullanılmaz.
export default defineIcon({
  layers: [
    {
      add: [
        stroke([[5, 3.5], [5, 20.5]], { width: rule.mark }),
        path('M5 4.3C7.6 2.7 10.2 3.4 12.7 4.5S17.3 6 19.4 5.1C20.6 4.6 21.5 5.2 21.5 6.4V13.2C21.5 14.2 21 14.8 20.2 15.1C17.6 16.1 15.1 15.5 12.7 14.4S7.6 13.1 5 14.7Z'),
      ],
    },
  ],
});
