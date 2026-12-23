import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

export default defineIcon({ layers: [{ add: stroke([[8.75, 5.25], [15.5, 12], [8.75, 18.75]], { width: rule.mark }) }] });
