import type { ReactElement } from 'react';
import { render as nativeRender } from '@testing-library/react-native';
import { TofyProvider, type TofyProviderProps } from '../src/index.ts';

/** Bileşeni sağlayıcı içinde çizer. Ses ve titreşim istekleri `onSound` ile `onHaptic` içinde toplanır. */
export async function render(ui: ReactElement, provider: Omit<TofyProviderProps, 'children'> = {}) {
  const onSound = jest.fn();
  const onHaptic = jest.fn();
  const wrap = (children: ReactElement) => (
    <TofyProvider theme="light" onSound={onSound} onHaptic={onHaptic} {...provider}>
      {children}
    </TofyProvider>
  );
  const screen = await nativeRender(wrap(ui));
  return { ...screen, onSound, onHaptic, update: (next: ReactElement) => screen.rerender(wrap(next)) };
}
