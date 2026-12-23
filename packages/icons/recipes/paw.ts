import { defineIcon, paw } from '../build/lib/recipe.ts';

// Markanın patisi, 20 birim genişlikte. Parmaklar arasında 1,5 birim kalsın diye yüzde 9 küçüktür.
const [reading, listening, speaking, writing, pad] = paw(12, 12.4, 20, { toe: 0.91 });

export default defineIcon({
  layers: [
    { part: 'toe-reading', add: reading! },
    { part: 'toe-listening', add: listening! },
    { part: 'toe-speaking', add: speaking! },
    { part: 'toe-writing', add: writing! },
    { part: 'pad', add: pad! },
  ],
});
