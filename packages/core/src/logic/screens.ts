import { useState, type ReactNode } from 'react';
import type { ScreenTransitionProps } from '../components/ScreenTransition.ts';

/** Geçişteki bir ekran. */
export interface Screen {
  key: string;
  children: ReactNode;
}

interface Screens {
  now: Screen;
  leaving: Screen | null;
  /** Kaçıncı geçiş. İlk ekranda 0'dır: hareket oynamaz, odak taşınmaz. */
  run: number;
  direction: 'forward' | 'back';
  kind: NonNullable<ScreenTransitionProps['kind']>;
  playing: boolean;
}

/** Eski ekranı geçiş bitene kadar tutar. */
export function useScreens({ screenKey, children, direction = 'forward', kind = 'page' }: Pick<ScreenTransitionProps, 'screenKey' | 'children' | 'direction' | 'kind'>) {
  const [screens, setScreens] = useState<Screens>({ now: { key: screenKey, children }, leaving: null, run: 0, direction, kind, playing: false });
  let current = screens;
  if (screens.now.key !== screenKey) current = { now: { key: screenKey, children }, leaving: screens.now, run: screens.run + 1, direction, kind, playing: true };
  // Giden ekran son çizildiği hâliyle gider: güncel çocuklar her çizimde saklanır.
  else if (screens.now.children !== children) current = { ...screens, now: { key: screenKey, children } };
  if (current !== screens) setScreens(current);
  return { ...current, end: () => setScreens((last) => ({ ...last, leaving: null, playing: false })) };
}
