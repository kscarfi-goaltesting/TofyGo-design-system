// Üretilen dosya; elle değiştirme. Kaynak: source/icons.json, komut: pnpm icons:build
import type { IconData } from '../types.ts';

export const MicrophoneIcon: IconData = {
  name: 'microphone',
  grid: 24,
  paths: [
    { d: 'M12 2a4 4 0 0 1 4 4v4.75a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4', part: 'capsule' },
    { d: 'M20.5 10.5a8.5 8.5 0 0 1-17 0 1.25 1.25 0 1 1 2.5 0 6 6 0 0 0 12 0 1.25 1.25 0 1 1 2.5 0m-7.25 7.25v3a1.25 1.25 0 1 1-2.5 0v-3a1.25 1.25 0 1 1 2.5 0', part: 'stand' },
  ],
  motion: 'speak',
};
