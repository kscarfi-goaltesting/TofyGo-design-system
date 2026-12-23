// Üretilen dosya; elle değiştirme. Kaynak: source/icons.json, komut: pnpm icons:build
import type { IconData } from '../types.ts';

export const MyJourneyIcon: IconData = {
  name: 'my-journey',
  grid: 96,
  paths: [
    { d: 'M10 24L32 14L32 72L10 82ZM37 14L59 24L59 82L37 72ZM64 24L86 14L86 72L64 82Z', evenOdd: true },
  ],
  motion: 'select',
};
