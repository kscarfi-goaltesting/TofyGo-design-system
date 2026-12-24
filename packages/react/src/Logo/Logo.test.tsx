import { describe, expect, it } from 'vitest';
import { logoKinds, logoSizes, type SurfaceTone } from '@tofygo/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Logo } from './Logo.tsx';

const colors = (root: Element) => ['.tg-logo__tofy', '.tg-logo__go'].map((part) => getComputedStyle(root.querySelector(part)!).fill);
const [night, passport, white, dusk] = ['rgb(58, 36, 98)', 'rgb(131, 80, 218)', 'rgb(255, 255, 255)', 'rgb(181, 150, 233)'];

describe('Logo', () => {
  it('adıyla okunur, yanında ad yazıyorsa susar', async () => {
    const screen = await render(
      <>
        <Logo />
        <Logo decorative />
      </>,
    );
    expect(screen.getByRole('img', { name: 'TofyGo' }).elements()).toHaveLength(1);
    await expectNoAxeProblems(screen.container);
  });

  it('rengi yüzeye göre marka dosyasındaki sürümle aynıdır', async () => {
    const tones: [SurfaceTone, string[]][] = [
      ['morning', [night!, passport!]],
      ['paper', [night!, passport!]],
      ['dusk', [night!, night!]],
      ['street-light', [night!, night!]],
      ['night', [white!, dusk!]],
    ];
    for (const [tone, expected] of tones) {
      const screen = await render(
        <Surface tone={tone}>
          <Logo />
        </Surface>,
      );
      expect(colors(screen.container), tone).toEqual(expected);
      await screen.unmount();
    }
    const dark = await render(<Logo />, { theme: 'dark' });
    expect(colors(dark.container)).toEqual([white, dusk]);
  });

  it('boy yazının yüksekliğidir, oran bozulmaz', async () => {
    for (const size of logoSizes) {
      const screen = await render(
        <>
          {logoKinds.map((kind) => (
            <Logo key={kind} kind={kind} size={size} testID={kind} />
          ))}
        </>,
      );
      const height = { sm: 32, md: 48, lg: 96 }[size];
      const word = screen.getByTestId('wordmark').element().getBoundingClientRect();
      expect(word.height).toBeCloseTo(height, 0);
      expect(word.width / word.height).toBeCloseTo(640 / 208.076, 1);
      const across = screen.getByTestId('horizontal').element().getBoundingClientRect();
      expect(across.width / across.height).toBeCloseTo(901.773 / 208.076, 1);
      const stacked = screen.getByTestId('stacked').element();
      expect(stacked.querySelector('.tg-logo__word')!.getBoundingClientRect().height).toBeCloseTo(height, 0);
      expect(screen.getByTestId('app-icon').element().getBoundingClientRect().width).toBe(height);
      await screen.unmount();
    }
  });

  it('dar kapta küçülür, taşmaz', async () => {
    const screen = await render(
      <div style={{ width: 200 }}>
        <Logo kind="horizontal" size="lg" testID="logo" />
      </div>,
    );
    const { width, height } = screen.getByTestId('logo').element().getBoundingClientRect();
    expect(width).toBe(200);
    expect(width / height).toBeCloseTo(901.773 / 208.076, 1);
  });

  it('tek renkte simge çizilmez', async () => {
    const screen = await render(<Logo kind="horizontal" mono />);
    expect(screen.container.querySelector('.tg-logo__icon')).toBeNull();
    expect(new Set(colors(screen.container)).size).toBe(1);
  });

  it('64 pikselden dar yerde kendiliğinden uygulama simgesine geçer, yer açılınca yazı döner; eni değişmez', async () => {
    const at = (width: number, props = {}) => (
      <div style={{ width }}>
        <Logo size="sm" testID="logo" {...props} />
      </div>
    );
    const screen = await render(at(56));
    const word = () => screen.container.querySelector('.tg-logo__word');
    const icon = () => screen.container.querySelector('.tg-logo__icon');
    expect(word()).toBeNull();
    expect(icon()!.getBoundingClientRect().width).toBe(32);
    expect(screen.getByTestId('logo').element().getBoundingClientRect().width).toBe(56);
    await expect.element(screen.getByRole('img', { name: 'TofyGo' })).toBeVisible();
    await screen.update(at(64));
    await expect.poll(word).not.toBeNull();
    expect(icon()).toBeNull();
    await screen.update(at(56, { mono: true }));
    await expect.poll(word).not.toBeNull();
  });
});
