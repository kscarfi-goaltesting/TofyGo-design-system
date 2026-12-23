import { circle, defineIcon } from '../build/lib/recipe.ts';

export default defineIcon({ layers: [{ add: [4.75, 12, 19.25].map((y) => circle(12, y, 2.25)) }] });
