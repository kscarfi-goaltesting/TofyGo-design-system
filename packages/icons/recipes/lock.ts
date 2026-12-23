import { arcStroke, defineIcon, rect, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.line;

export default defineIcon({
  layers: [
    {
      part: 'shackle',
      add: [
        stroke([[7.5, 11], [7.5, 7.75]], { width }),
        arcStroke(12, 7.75, 4.5, 180, 360, width),
        stroke([[16.5, 11], [16.5, 7.75]], { width }),
      ],
    },
    { part: 'body', add: rect(3.75, 9.75, 16.5, 12.25, 4), cut: stroke([[12, 14.75], [12, 17]], { width: 2.25 }) },
  ],
});
