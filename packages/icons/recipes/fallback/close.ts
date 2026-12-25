import { defineIcon, rule, stroke } from '../../build/lib/recipe.ts';

const width = rule.mark;

export default defineIcon({ layers: [{ add: [stroke([[6, 6], [18, 18]], { width }), stroke([[18, 6], [6, 18]], { width })] }] });
