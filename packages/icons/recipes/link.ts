import { defineIcon, place, rule, stroke, transform } from '../build/lib/recipe.ts';

const width = rule.line;
const tilt = place(1, -45, 12, 12);

export default defineIcon({
  layers: [
    {
      add: [
        stroke([[-3.25, -4.5], [-10.4, -4.5], [-10.4, 4.5], [-3.25, 4.5]], { width, radius: 4.49 }),
        stroke([[3.25, -4.5], [10.4, -4.5], [10.4, 4.5], [3.25, 4.5]], { width, radius: 4.49 }),
        stroke([[-4, 0], [4, 0]], { width }),
      ].map((s) => transform(s, tilt)),
    },
  ],
});
