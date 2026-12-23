import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

export default defineIcon({ layers: [{ add: stroke([[5.25, 8.625], [12, 15.375], [18.75, 8.625]], { width: rule.mark }) }] });
