// Üretilen dosya; elle değiştirme. Kaynak: source/icons.json, komut: pnpm icons:build
import type { IconData } from '../types.ts';

export const WifiIcon: IconData = {
  name: 'wifi',
  grid: 24,
  paths: [
    { d: 'M14.35 18.5a2.35 2.35 0 1 1-4.7 0 2.35 2.35 0 0 1 4.7 0', part: 'dot' },
    { d: 'M5.85 12.38a8.85 8.85 0 0 1 12.3 0 1.25 1.25 0 0 1-1.74 1.8 6.35 6.35 0 0 0-8.82 0 1.25 1.25 0 1 1-1.74-1.8', part: 'wave-near' },
    { d: 'M2.53 8.23a14.15 14.15 0 0 1 18.94 0 1.25 1.25 0 1 1-1.67 1.86 11.65 11.65 0 0 0-15.6 0 1.25 1.25 0 1 1-1.67-1.86', part: 'wave-far' },
  ],
};
