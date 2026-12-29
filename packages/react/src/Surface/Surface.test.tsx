import type { CSSProperties } from 'react';
import { emblemShape } from '@ds/brand';
import { denseTones, isDrawnCity, surfaceTones } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { describe, expect, it } from 'vitest';
import { rgbOf } from '../../test/color.ts';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Card } from '../Card/Card.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { Text } from '../Text/Text.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Surface } from './Surface.tsx';

const [light, dark] = [getTokens({ theme: 'light' }), getTokens({ theme: 'dark' })];

describe('Surface', () => {
  it.each(['light', 'dark'] as const)('%s temada on tonun hepsinde yazı ve buton okunur', async (theme) => {
    const { container } = await render(
      surfaceTones.map((tone) => (
        <Surface key={tone} tone={tone} emblem="top-right">
          <Heading level={2}>{tone}</Heading>
          <Text>Twenty-three days on the road.</Text>
          <Text tone="soft">You can change it later.</Text>
          <Button variant="quiet">Skip</Button>
          <Button variant="secondary">Listen</Button>
        </Surface>
      )),
      { theme },
    );
    await expectNoAxeProblems(container);
  });

  it.each(['light', 'dark'] as const)('%s temada yetişkin alanının hata cümlesi on tonun hepsinde okunur', async (theme) => {
    const { container } = await render(
      surfaceTones.map((tone) => (
        <Surface key={tone} tone={tone}>
          <TextField label={`Class name on ${tone}`} status="danger" message="Write a class name." />
        </Surface>
      )),
      { theme, audience: 'adult' },
    );
    await expectNoAxeProblems(container);
    // Kendisi koyu ya da canlı zeminde hata cümlesi ana metnin rengindedir; anlamı ikon ve cümle taşır.
    const words = [...container.querySelectorAll('.ds-field-message__text, .ds-field__message')].map((message) => getComputedStyle(message).color);
    expect(words.length).toBeGreaterThanOrEqual(surfaceTones.length);
    for (const [index, tone] of surfaceTones.entries()) {
      const surface = container.querySelector(`.ds-surface[data-tone="${tone}"] > .ds-surface__content`)!;
      const style = getComputedStyle(surface);
      expect([index, style.getPropertyValue('--ds-text-danger') === style.getPropertyValue('--ds-text-default')]).toEqual([index, denseTones.includes(tone)]);
    }
  });

  it('sakin zeminde ikincil buton zeminle aynı renkte kalmaz', async () => {
    const { getByRole } = await render(
      <>
        <Surface tone="calm">
          <Button variant="secondary">Listen</Button>
        </Surface>
        <Button variant="secondary">Repeat</Button>
      </>,
      { theme: 'light' },
    );
    const fill = (name: string) => getComputedStyle(getByRole('button', { name }).element()).backgroundColor;
    expect(fill('Listen')).toBe(rgbOf(light.fill.secondary.onCalm));
    expect(fill('Repeat')).toBe(rgbOf(light.fill.secondary.default));
    expect(light.fill.secondary.onCalm).not.toBe(light.tone.calm.surface);
  });

  it.skipIf(!canForceColors)('sistemin yüksek karşıtlık renklerinde kart gibi duran alanın sınırı çizgiyle görünür', async () => {
    const { getByTestId } = await render(
      <>
        <Surface tone="notice" rounded testID="card">The train leaves at nine.</Surface>
        <Surface tone="notice" testID="screen">The train leaves at nine.</Surface>
      </>,
    );
    const lines = () => ['card', 'screen'].map((id) => getComputedStyle(getByTestId(id).element()).outlineStyle);
    expect(lines()).toEqual(['none', 'none']);
    await withForcedColors(async () => {
      expect(lines()).toEqual(['solid', 'none']);
    });
  });

  it('en yakın yüzey kazanır: koyu yüzeydeki açık yüzey açık temadadır', async () => {
    const { getByTestId } = await render(
      <Surface tone="finale">
        <Text testID="outer">Outer</Text>
        <Surface tone="accent">
          <Text testID="inner">Inner</Text>
        </Surface>
      </Surface>,
    );
    expect(getComputedStyle(getByTestId('outer').element()).color).toBe(rgbOf(dark.text.default));
    expect(getComputedStyle(getByTestId('inner').element()).color).toBe(rgbOf(light.text.default));
  });

  it('koyu temada renkli kart ışıklı kalır, aynı ton tam ekranda koyuya döner', async () => {
    const { getByTestId } = await render(
      <>
        <Surface tone="success" testID="card">
          <Text testID="on-card">Yes!</Text>
        </Surface>
        <Surface tone="success" fill testID="screen">
          <Text testID="on-screen">Yes!</Text>
        </Surface>
      </>,
      { theme: 'dark' },
    );
    const style = (id: string) => getComputedStyle(getByTestId(id).element());
    expect([style('card').backgroundColor, style('on-card').color]).toEqual([light.tone.success.surface, light.text.default].map(rgbOf));
    expect([style('screen').backgroundColor, style('on-screen').color]).toEqual([dark.tone.success.surface, dark.text.default].map(rgbOf));
  });

  it.each(['light', 'dark'] as const)('%s temada marka yüzeyinin ana butonu zeminin tersidir; içindeki başka yüzey kendi butonuna döner', async (theme) => {
    const { getByRole } = await render(
      <Surface tone="brand">
        <Button>Continue</Button>
        <Surface tone="finale">
          <Button>Start</Button>
        </Surface>
      </Surface>,
      { theme },
    );
    const colors = (name: string) => { const { backgroundColor, color } = getComputedStyle(getByRole('button', { name }).element()); return [backgroundColor, color]; };
    expect(colors('Continue')).toEqual([dark.fill.inverse.default, dark.text.onPrimary].map(rgbOf));
    expect(colors('Start')).toEqual([dark.fill.primary.default, dark.text.onPrimary].map(rgbOf));
  });

  it.skipIf(!isDrawnCity('london'))('şehir verilince dev izin parçaları dört ayrı pencere olur, okuyucu onları atlar', async () => {
    const { container, rerender } = await render(
      <Surface emblem="bottom-right" city="london">
        We were here!
      </Surface>,
    );
    const emblem = container.querySelector('.ds-surface__emblem')!;
    expect(emblem.querySelectorAll('.ds-emblem-window__segment')).toHaveLength(4);
    expect(emblem.querySelectorAll('.ds-emblem-window__segment[data-own]')).toHaveLength(1);
    expect(emblem.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    // Şehirler 480 pikselden dar amblemde seçilmez.
    expect(emblem.querySelector('svg')!.getBoundingClientRect().width).toBeGreaterThanOrEqual(480);
    await expect.poll(() => new Set([...emblem.querySelectorAll('image')].map((image) => image.getAttribute('href'))).size).toBe(4);
    await rerender(<Surface emblem="bottom-right">We were here!</Surface>);
    expect(container.querySelector('.ds-emblem-window')).toBeNull();
    expect(container.querySelector('.ds-surface__emblem svg') !== null).toBe(emblemShape.own);
  });

  it.skipIf(!isDrawnCity('london')).each([[600, 800, 506.88], [834, 844, 534.76], [1024, 768, 737.28], [390, 844, 480]])('şehir penceresi ekrana göre büyür, dik ekranda alt yarıda kalır (%i × %i)', async (width, height, size) => {
    const { container } = await render(
      <div style={{ display: 'grid', inlineSize: width, blockSize: height }}>
        <Surface fill emblem="bottom-right" city="london">
          We were here!
        </Surface>
      </div>,
    );
    expect(Number.parseFloat(getComputedStyle(container.querySelector('.ds-emblem-window')!).inlineSize)).toBeCloseTo(size, 0);
  });

  it('aynı tonun içindeki kart çizilmez: girintisi, köşesi ve izi kalkar', async () => {
    const { getByTestId } = await render(
      <Surface tone="record" padding="none">
        <Surface tone="record" rounded emblem="top-right" testID="same">
          We were here!
        </Surface>
        <Surface tone="notice" rounded testID="other">
          <Surface tone="record" rounded testID="again">
            Tokyo is next.
          </Surface>
        </Surface>
        <Card>
          <Surface tone="record" rounded testID="card">
            London is next.
          </Surface>
        </Card>
      </Surface>,
    );
    const look = (id: string) => {
      const surface = getByTestId(id).element();
      const { backgroundColor, borderTopLeftRadius } = getComputedStyle(surface);
      const { paddingLeft } = getComputedStyle(surface.querySelector(':scope > .ds-surface__content')!);
      return { ground: backgroundColor !== 'rgba(0, 0, 0, 0)', padding: paddingLeft !== '0px', radius: borderTopLeftRadius };
    };
    // Köşesi keskin markada kartın köşesi de 0 olabilir: beklenen değer token'dandır.
    const card = { ground: true, padding: true, radius: `${light.surface.radius}px` };
    expect(look('same')).toEqual({ ground: false, padding: false, radius: '0px' });
    expect(getByTestId('same').element().querySelector('.ds-surface__emblem')).toBeNull();
    expect(look('other')).toEqual(card);
    expect(look('again')).toEqual(card);
    // Card kendi zeminini çizer: içindeki yüzey yine karttır.
    expect(look('card')).toEqual(card);
  });

  it('koyu temada kart hiçbir zeminde kaybolmaz: rengi zeminden de izden de ayrıdır', async () => {
    const { getByTestId } = await render(
      surfaceTones.map((tone) => (
        <Surface key={tone} tone={tone} fill testID={tone}>
          <Card testID={`card on ${tone}`}>Your week</Card>
        </Surface>
      )),
      { theme: 'dark' },
    );
    for (const tone of surfaceTones) {
      const card = getComputedStyle(getByTestId(`card on ${tone}`).element()).backgroundColor;
      expect([dark.tone[tone].surface, dark.tone[tone].emblem].map(rgbOf), tone).not.toContain(card);
    }
  });

  it('dolu yüzeyin yüksekliği içindeki yüzeye geçmez: iç yüzeyin parçaları kendi enini korur', async () => {
    const { getByTestId } = await render(
      <Surface fill>
        <Surface tone="calm" testID="inside">
          <Text>Privacy notice</Text>
        </Surface>
      </Surface>,
    );
    expect(getComputedStyle(getByTestId('inside').element().querySelector('.ds-surface__content')!).display).toBe('block');
  });

  it('ekranı kaplayan yüzeyde içerik çentiğin ve alt çizginin altına girmez; payı veren ekranın içinde ikinci kez eklenmez', async () => {
    const pad = `${light.surface.padding.lg}px`;
    const { getByText } = await render(
      <div style={{ '--ds-safe-top': '62px', '--ds-safe-bottom': '34px' } as CSSProperties}>
        <Surface fill>
          <Text>alone</Text>
        </Surface>
        <Surface>
          <Text>card</Text>
        </Surface>
        <SafeAreaScreen>
          <Surface tone="calm" fill>
            <Text>inside</Text>
          </Surface>
        </SafeAreaScreen>
      </div>,
    );
    const room = (name: string) => getComputedStyle(getByText(name).element().closest('.ds-surface__content')!).padding;
    expect(room('alone')).toBe(`62px ${pad} 34px`);
    expect(room('card')).toBe(pad);
    expect(room('inside')).toBe(pad);
  });
});
