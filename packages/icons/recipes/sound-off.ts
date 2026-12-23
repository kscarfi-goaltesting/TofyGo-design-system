import { brand, defineIcon, rule, stroke } from '../build/lib/recipe.ts';

const width = rule.line;

export default defineIcon({
  layers: [
    { part: 'body', add: brand('listen')[0]! },
    { part: 'mark', add: [stroke([[15.75, 9.25], [20.75, 14.75]], { width }), stroke([[20.75, 9.25], [15.75, 14.75]], { width })] },
  ],
});
