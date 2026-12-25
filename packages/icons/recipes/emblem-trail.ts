import { circle, defineIcon } from '../build/lib/recipe.ts';

// Sol alttan gelen iz, sağ üstte amblemle biter.
export default defineIcon(({ emblem }) => ({
  layers: [
    { part: 'trail', add: [circle(3.75, 20.25, 1.75), circle(8.9, 19.1, 1.75)] },
    { part: 'emblem', add: emblem(13.9, 8.7, emblem.wide ? 15.2 : 11, { rotate: 24, segment: 0.82 }) },
  ],
}));
