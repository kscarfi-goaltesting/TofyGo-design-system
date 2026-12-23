// Üretilen dosya; elle değiştirme. Kaynak: source/icons.json, komut: pnpm icons:build
import type { IconData } from '../types.ts';
import { RetryIcon } from './Retry.ts';

export const NotYetIcon: IconData = {
  name: 'not-yet',
  grid: 96,
  paths: RetryIcon.paths,
  motion: 'not-yet',
};
