import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';

export default defineIcon({ layers: [{ add: stroke([[5, 12], [19, 12]], { width: rule.mark }) }] });
