import type { HostInstance } from 'react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { useReveal } from './reveal.ts';

/** Kayan kutu 100'den başlar, 500 nokta yüksektir ve 200 kaymıştır. */
async function scroller(motion?: 'reduce') {
  const scrollTo = jest.fn();
  let kit!: ReturnType<typeof useReveal>;
  const Box = () => {
    kit = useReveal();
    return null;
  };
  await render(<Box />, { motion });
  kit.ref.current = { scrollTo, measureInWindow: (done: (...box: number[]) => void) => done(0, 100, 390, 500) } as never;
  kit.at.current = 200;
  /** Parçanın penceredeki yeri ve boyu. */
  const part = (top: number, height: number) => ({ measureInWindow: (done: (...box: number[]) => void) => done(0, top, 390, height) }) as unknown as HostInstance;
  return { scrollTo, part, ...kit };
}

describe('useReveal', () => {
  it('sonradan gelen parça altta kalıyorsa ona iner, görünüyorsa durur', async () => {
    const { reveal, part, scrollTo, clear } = await scroller();
    reveal(part(300, 100));
    expect(scrollTo).not.toHaveBeenCalled();
    reveal(part(560, 100));
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 200 + 60 + clear, animated: true });
  });

  it('yeni ekranın yukarıda kalan başını getirir; başı görünen ekranı aşağı kaydırmaz', async () => {
    const { reveal, part, scrollTo } = await scroller();
    // Ekrandan uzun, başı görünüyor: olduğu yerde kalır.
    reveal(part(164, 900), 'start');
    expect(scrollTo).not.toHaveBeenCalled();
    reveal(part(-20, 900), 'start');
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 80, animated: false });
    // Kutunun başından yukarı çıkılmaz.
    reveal(part(-400, 900), 'start');
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 0, animated: false });
  });

  it('açılırken görünmeyen durağı ortaya getirir', async () => {
    const { reveal, part, scrollTo } = await scroller();
    reveal(part(300, 100), 'middle');
    expect(scrollTo).not.toHaveBeenCalled();
    reveal(part(900, 100), 'middle');
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 200 + 950 - 350, animated: false });
  });

  it('azaltılmış harekette kaydırma görünmez', async () => {
    const { reveal, part, scrollTo } = await scroller('reduce');
    reveal(part(100 + getTokens().space.md, 900));
    reveal(part(560, 100));
    expect(scrollTo.mock.calls.every(([{ animated }]) => animated === false)).toBe(true);
  });
});
