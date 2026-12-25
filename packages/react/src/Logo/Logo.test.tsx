import { describe, expect, it } from 'vitest';
import { brand, logoShape } from '@ds/brand';
import { logoKinds, logoSizes } from '@ds/core';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { Logo } from './Logo.tsx';

/** Markanın logo dosyası: hangi zeminde hangi sürüm durur, sürümün renkleri ne. */
const files = import.meta.glob<{ colors: Record<string, string[]>; forSurface: Record<string, string>; fillRule?: string }>('../../../../brands/*/logo/logo.json', { eager: true, import: 'default' });
const file = files[`../../../../brands/${brand.id}/logo/logo.json`]!;
/** Markanın klasörü başka yerdeyse (`DS_BRANDS`) dosyası buradan okunamaz. */
const away = file === undefined;
const { width, height, gap, icon } = logoShape;
/** Biçimlerin eni ve boyu, dosyadaki birimle. */
const shapes = { wordmark: [width, height], horizontal: [icon.horizontal + gap + width, height], stacked: [width, icon.stacked + gap + height], 'app-icon': [1, 1] } as const;

const colors = (root: Element) => [...root.querySelectorAll('.ds-logo__word path')].map((part) => getComputedStyle(part).fill);
/** Yüzeydeki sürümün renkleri. Tek parçalı logoda ikinci renk kullanılmaz. */
const colorsOn = (surface: string) => file.colors[file.forSurface[surface]!]!.slice(0, logoShape.letters.second ? 2 : 1).map(rgbOf);

describe('Logo', () => {
  it('adıyla okunur, yanında ad yazıyorsa susar', async () => {
    const screen = await render(
      <>
        <Logo />
        <Logo decorative />
      </>,
    );
    expect(screen.getByRole('img', { name: brand.name, exact: true }).elements()).toHaveLength(1);
    await expectNoAxeProblems(screen.container);
  });

  it.skipIf(away)('rengi yüzeye göre marka dosyasındaki sürümle aynıdır', async () => {
    for (const tone of ['page', 'record', 'welcome', 'accent', 'success', 'play', 'finale'] as const) {
      const screen = await render(
        <Surface tone={tone}>
          <Logo />
        </Surface>,
      );
      expect(colors(screen.container), tone).toEqual(colorsOn(tone));
      await screen.unmount();
    }
    const light = await render(<Logo />);
    expect(colors(light.container)).toEqual(colorsOn('default'));
    // Kapanış yüzeyi koyu temadadır: koyu sayfadaki logo da odur.
    const dark = await render(<Logo />, { theme: 'dark' });
    expect(colors(dark.container)).toEqual(colorsOn('finale'));
  });

  it.skipIf(away)('harflerin içi marka dosyasının dediği gibi boş kalır', async () => {
    const { container } = await render(<Logo />);
    for (const part of container.querySelectorAll('.ds-logo__word path')) expect(getComputedStyle(part).fillRule).toBe(file.fillRule ?? 'nonzero');
  });

  it('marka yüzeyinde tek renktir, yanındaki yazıyla aynı', async () => {
    const { container, getByText } = await render(
      <Surface tone="brand">
        <Logo />
        <Text>Go</Text>
      </Surface>,
    );
    expect(new Set(colors(container))).toEqual(new Set([getComputedStyle(getByText('Go').element()).color]));
  });

  it('boy yazının yüksekliğidir, oran bozulmaz', async () => {
    for (const size of logoSizes) {
      const screen = await render(
        <div style={{ width: 600 }}>
          {logoKinds.map((kind) => (
            <Logo key={kind} kind={kind} size={size} testID={kind} />
          ))}
        </div>,
      );
      const tall = { sm: 32, md: 48, lg: 96 }[size];
      const box = (kind: string, part?: string) => {
        const logo = screen.getByTestId(kind).element();
        return (part ? logo.querySelector(part)! : logo).getBoundingClientRect();
      };
      for (const kind of logoKinds) expect(box(kind).width / box(kind).height, `${kind} ${size}`).toBeCloseTo(shapes[kind][0] / shapes[kind][1], 1);
      for (const kind of ['wordmark', 'horizontal', 'stacked']) expect(box(kind, '.ds-logo__word').height, `${kind} ${size}`).toBeCloseTo(tall, 0);
      for (const kind of ['horizontal', 'stacked'] as const) expect(box(kind, '.ds-logo__icon').width, `${kind} ${size}`).toBeCloseTo((icon[kind] * tall) / height, 0);
      expect(box('app-icon').width).toBe(tall);
      await screen.unmount();
    }
  });

  it('dar kapta küçülür, taşmaz', async () => {
    const screen = await render(
      <div style={{ width: 200 }}>
        <Logo kind="horizontal" size="lg" testID="logo" />
      </div>,
    );
    const box = screen.getByTestId('logo').element().getBoundingClientRect();
    expect(box.width).toBe(200);
    expect(box.width / box.height).toBeCloseTo(shapes.horizontal[0] / shapes.horizontal[1], 1);
  });

  it('tek renkte simge çizilmez', async () => {
    const screen = await render(<Logo kind="horizontal" mono />);
    expect(screen.container.querySelector('.ds-logo__icon')).toBeNull();
    expect(new Set(colors(screen.container)).size).toBe(1);
  });

  it('64 pikselden dar yerde kendiliğinden uygulama simgesine geçer, yer açılınca yazı döner; eni değişmez', async () => {
    const at = (width: number, props = {}) => (
      <div style={{ width }}>
        <Logo size="sm" testID="logo" {...props} />
      </div>
    );
    const screen = await render(at(56));
    const word = () => screen.container.querySelector('.ds-logo__word');
    const icon = () => screen.container.querySelector('.ds-logo__icon');
    expect(word()).toBeNull();
    expect(icon()!.getBoundingClientRect().width).toBe(32);
    expect(screen.getByTestId('logo').element().getBoundingClientRect().width).toBe(56);
    await expect.element(screen.getByRole('img', { name: brand.name })).toBeVisible();
    await screen.update(at(64));
    await expect.poll(word).not.toBeNull();
    expect(icon()).toBeNull();
    await screen.update(at(56, { mono: true }));
    await expect.poll(word).not.toBeNull();
  });
});
