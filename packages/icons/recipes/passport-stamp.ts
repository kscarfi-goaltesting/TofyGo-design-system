import { defineIcon, stamp } from '../build/lib/recipe.ts';

// Şehir damgası: karemsi yuvarlak çerçeve ve içinde markanın amblemi.
export default defineIcon(({ emblem }) => ({
  layers: [
    { part: 'frame', add: stamp(12, 12, 10), cut: stamp(12, 12, 7.95) },
    { part: 'emblem', add: emblem(12, 12.1, emblem.wide ? 12.8 : 10, { rotate: -8, segment: 0.78 }) },
  ],
}));
