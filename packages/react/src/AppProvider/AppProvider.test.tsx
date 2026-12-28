import { useMoment } from '@ds/core';
import { expect, it, vi } from 'vitest';
import { render as mount } from 'vitest-browser-react';
import { TextField } from '../TextField/TextField.tsx';
import { AppProvider } from './AppProvider.tsx';
import '../styles.css';

it('kökte dil her zaman yazılır; içteki sağlayıcı yalnızca dil değişince yazar', async () => {
  const { container, rerender } = await mount(<AppProvider>page</AppProvider>);
  const root = () => container.firstElementChild!;
  expect(root().getAttribute('lang')).toBe('en-US');
  await rerender(<AppProvider locale="tr">page</AppProvider>);
  expect(root().getAttribute('lang')).toBe('tr-TR');
  await rerender(
    <AppProvider locale="tr">
      <AppProvider theme="dark">
        <AppProvider locale="en">word</AppProvider>
      </AppProvider>
    </AppProvider>,
  );
  const inner = root().firstElementChild!;
  // Türkçe sayfanın içindeki tema sağlayıcısı dili İngilizceye çevirmez.
  expect(inner.getAttribute('lang')).toBeNull();
  expect(inner.firstElementChild!.getAttribute('lang')).toBe('en-US');
});

it('hareket azaltılınca an, ilk vuruşundan başlasın diye oynatıcıya bunu söyler; içteki sağlayıcı da geçerlidir', async () => {
  const play = vi.fn(() => 0);
  const asks: ((moment: 'stamp') => number)[] = [];
  const Probe = ({ at }: { at: number }) => {
    asks[at] = useMoment();
    return null;
  };
  await mount(
    <AppProvider player={{ play }}>
      <Probe at={0} />
      <AppProvider motion="reduce">
        <Probe at={1} />
      </AppProvider>
    </AppProvider>,
  );
  asks.forEach((ask) => ask('stamp'));
  expect(play.mock.calls).toEqual([['stamp'], ['stamp', true]]);
});

/** Beş kare boyunca solan renkler. */
async function fadingColors() {
  const seen = new Set<string>();
  for (let frame = 0; frame < 5; frame++) {
    for (const animation of document.getAnimations()) if (/color/.test((animation as CSSTransition).transitionProperty ?? '')) seen.add((animation as CSSTransition).transitionProperty);
    await new Promise(requestAnimationFrame);
  }
  return [...seen];
}

it('tema değişince bütün renkler aynı karede değişir, sonra durum geçişleri geri gelir', async () => {
  const page = (theme: 'light' | 'dark', message?: string) => (
    <AppProvider theme={theme} contrast="normal" audience="adult">
      <TextField label="Class name" message={message} status={message ? 'danger' : 'default'} />
    </AppProvider>
  );
  const { container, rerender } = await mount(page('light'));
  const edge = () => getComputedStyle(container.querySelector('.ds-field__box')!).borderTopColor;
  const light = edge();
  await rerender(page('dark'));
  expect(edge()).not.toBe(light);
  expect(await fadingColors()).toEqual([]);
  await expect.poll(() => document.documentElement.hasAttribute('data-recolor')).toBe(false);
  // Aynı alanın durumu değişince kenarı yine solarak geçer: kural yalnızca mod değişirken durur.
  await rerender(page('dark', 'This name is taken.'));
  expect(await fadingColors()).not.toEqual([]);
});
