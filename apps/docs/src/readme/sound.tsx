import type { ReactNode } from 'react';
import { createPlayer } from '@ds/player';
import { AppProvider } from '@ds/ui';

const player = createPlayer();

export function Root({ children }: { children: ReactNode }) {
  return <AppProvider player={player}>{children}</AppProvider>;
}
