import type { ReactElement } from 'react';
import { render as nativeRender } from '@testing-library/react-native';
import { AppProvider, type AppProviderProps, type MomentName } from '../src/index.ts';

/** Bileşeni sağlayıcı içinde çizer. İstenen anlar `play` içinde toplanır; hiçbiri çalmaz, süre 0 döner. Yarıda kesilen an `stop` ister. */
export async function render(ui: ReactElement, provider: Omit<AppProviderProps, 'children'> = {}) {
  const play = jest.fn((_moment: MomentName) => 0);
  const stop = jest.fn();
  const player = { play, stop };
  const wrap = (children: ReactElement) => (
    <AppProvider theme="light" player={player} {...provider}>
      {children}
    </AppProvider>
  );
  const screen = await nativeRender(wrap(ui));
  return { ...screen, play, stop, update: (next: ReactElement) => screen.rerender(wrap(next)) };
}
