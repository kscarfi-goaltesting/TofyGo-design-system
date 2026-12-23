import { circle, defineIcon, paw } from '../build/lib/recipe.ts';

// Sol alttan gelen iz, sağ üstte patiyle biter.
export default defineIcon({
  layers: [
    { part: 'trail', add: [circle(3.75, 20.25, 1.75), circle(8.9, 19.1, 1.75)] },
    { part: 'paw', add: paw(13.9, 8.7, 15.2, { rotate: 24, toe: 0.82 }) },
  ],
});
