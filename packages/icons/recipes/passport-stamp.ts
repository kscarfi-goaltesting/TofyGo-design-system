import { defineIcon, paw, stamp } from '../build/lib/recipe.ts';

// Şehir damgası: markanın karemsi yuvarlak çerçevesi ve içinde pati.
export default defineIcon({
  layers: [
    { part: 'frame', add: stamp(12, 12, 10), cut: stamp(12, 12, 7.95) },
    { part: 'paw', add: paw(12, 12.1, 12.8, { rotate: -8, toe: 0.78 }) },
  ],
});
