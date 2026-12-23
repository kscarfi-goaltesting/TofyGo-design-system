import { circle, defineIcon } from '../build/lib/recipe.ts';

export default defineIcon({ layers: [{ add: [4.75, 12, 19.25].map((x) => circle(x, 12, 2.25)) }] });
