import { defineIcon } from '../build/lib/recipe.ts';

// Markanın amblemi, 20 birim genişlikte. Dört parçanın arasında 1,5 birim kalsın diye parçalar yüzde 9 küçüktür.
export default defineIcon(({ emblem }) => {
  const [reading, listening, speaking, writing, base] = emblem(12, emblem.wide ? 12.4 : 12, 20, { segment: 0.91 });
  return {
    layers: [
      { part: 'segment-reading', add: reading! },
      { part: 'segment-listening', add: listening! },
      { part: 'segment-speaking', add: speaking! },
      { part: 'segment-writing', add: writing! },
      ...(base ? [{ part: 'base', add: base }] : []),
    ],
  };
});
