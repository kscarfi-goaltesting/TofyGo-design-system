import type { ReactNode } from 'react';
import { emblemShape, emblemWindow } from '@ds/brand';
import { FlashcardsIcon } from '@ds/icons';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import * as T from '../index.ts';
import { EmblemWindow } from './emblem-window.tsx';
import { EmblemGlyph } from './emblem.tsx';

// Maskotu ve amblemi olmayan marka: hareket listesi boştur, ona bakan bileşen düşer. Amblemin yerini tutan işaret dört yoldur,
// gövdesi yoktur. Yol, içindeki elipsin tam kutusudur: beklenen yer elle hesaplanır.
vi.mock('@ds/brand', async (original) => {
  const segments = [30, 90, 150, 210].map((cx) => ({ cx, cy: 100, rx: 20, ry: 40, rotate: 15, d: `M${cx - 20} 60h40v80h-40z` }));
  return { ...(await original<typeof import('@ds/brand')>()), character: null, hasCharacter: false, emblemShape: { own: false, viewBox: '0 0 240 200', segments } };
});
vi.mock('@ds/motion', async (original) => ({ ...(await original<typeof import('@ds/motion')>()), characterMotions: {} }));

const noop = () => {};
const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
] as const;

/** Maskotun durduğu ya da köşesine amblem basılan her bileşen. */
const places: Readonly<Record<string, ReactNode>> = {
  Celebration: <T.Celebration kind="task" title="Task done!" stars={3} ink={2} onAction={noop} />,
  'Celebration, şehir': <T.Celebration kind="city" city="london" title="We were here!" onAction={noop} />,
  DayDone: <T.DayDone onClose={noop} />,
  EmptyState: <T.EmptyState title="No friends yet" character="peek-in" />,
  FeedbackBar: <T.FeedbackBar kind="correct" onAction={noop} />,
  FlashCard: <T.FlashCard text="umbrella" word="umbrella" back="It keeps you dry." />,
  GameCard: <T.GameCard title="Flashcards" icon={FlashcardsIcon} done onPress={noop} />,
  HintButton: <T.HintButton hint="Look at the sky in the picture." open />,
  JourneyMap: <T.JourneyMap label="Your journey" stops={stops} current="london" />,
  LoadingState: <T.LoadingState phase="long" />,
  OfflineState: <T.OfflineState size="full" onRetry={noop} />,
  Surface: <T.Surface emblem="top-right">We were here!</T.Surface>,
};

describe('Maskotu olmayan marka', () => {
  it.each(Object.keys(places))('%s maskota yer ayırmaz, köşeye amblem basmaz, sözü kalır', async (name) => {
    const { container } = await render(places[name]);
    expect(container.querySelector('.ds-character-stage, [class*="character"]:empty, .ds-surface__emblem, .ds-face-emblem[data-corner]')).toBeNull();
    expect(container.textContent).not.toBe('');
    await expectNoAxeProblems(container);
  });

  it('EmptyState maskotun yerine simgeyi gösterir', async () => {
    const { container } = await render(places['EmptyState']);
    expect(container.querySelector('.ds-empty-state svg')).not.toBeNull();
  });

  it('CharacterStage hiçbir şey çizmez ama bitişi bekleyen uygulamayı bekletmez', async () => {
    const onEnd = vi.fn();
    const { container } = await render(
      <div id="box">
        <T.CharacterStage motion="hello" onEnd={onEnd} />
      </div>,
    );
    expect(container.querySelector('#box')!.childElementCount).toBe(0);
    await expect.poll(() => onEnd.mock.calls).toEqual([['hello']]);
  });

  it('dar yerde şehre yürüyen olmaz: pencere hemen açılır, sayfa kayar', async () => {
    const enter = vi.fn();
    const city = (screen: string) => (
      <div style={{ width: 340 }}>
        <T.CityWindow city="london" label="Open London" onEnter={enter} />
        <T.ScreenTransition screenKey={screen} kind="city">
          <h1>{screen}</h1>
        </T.ScreenTransition>
      </div>
    );
    const { container, getByRole, update } = await render(city('one'));
    await expect.poll(() => container.querySelector('.ds-city-window__day')).not.toBeNull();
    await getByRole('button', { name: 'Open London' }).click();
    expect(enter).toHaveBeenCalledOnce();
    await update(city('two'));
    expect(container.querySelector('.ds-screen-transition')!.getAttribute('data-playing')).toBe('page');
  });

  // Bilinen hata: cümle karakterin hareketi bitince değişir, karakter yoksa hiç değişmez. HiddenObject düzelince `fails` kalkar.
  it.fails('HiddenObject bulunanı söyler, sonra sıradaki nesneyi sorar', async () => {
    const objects = [
      { id: 'cup', text: 'cup', x: 0.1, y: 0.1, width: 0.2, height: 0.2 },
      { id: 'boat', text: 'boat', x: 0.6, y: 0.6, width: 0.2, height: 0.2 },
    ];
    const { container, getByRole } = await render(<T.HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={objects} />);
    await getByRole('button', { name: 'cup' }).click();
    await userEvent.keyboard('{Enter}');
    const said = () => container.querySelector('.ds-hidden-object__line')!.textContent;
    // İlk cümle gelmediyse sebep başkadır: test burada biter ve `fails` yüzünden düşer.
    if (said() !== 'You found the cup.') return;
    const from = performance.now();
    await expect.poll(said, { timeout: 2500 }).toBe('Find the boat.');
    // Çocuk cümleyi okuyabilmeli.
    expect(performance.now() - from).toBeGreaterThan(1000);
  });
});

describe('Yolu olan, gövdesiz amblem', () => {
  /** Çizimlerin kutusu amblemin biriminde: ortası, yarı eni, yarı boyu. */
  const boxesOf = (container: Element, parts: string) => {
    const svg = container.querySelector('svg.ds-emblem')!.getBoundingClientRect();
    const unit = 240 / svg.width;
    return [...container.querySelectorAll(parts)].map((part) => {
      const box = part.getBoundingClientRect();
      return [box.x + box.width / 2 - svg.x, box.y + box.height / 2 - svg.y, box.width / 2, box.height / 2].map((size) => Math.round(size * unit * 10) / 10);
    });
  };
  const grownBy = (more: (radius: number) => number) => emblemShape.segments.map(({ cx, cy, rx, ry }) => [cx, cy, more(rx), (ry * more(rx)) / rx].map((size) => Math.round(size * 10) / 10));

  it('parça yerinde çizilir: dönmez, elipse çevrilmez', async () => {
    const { container } = await render(
      <div style={{ width: 480 }}>
        <EmblemGlyph flat />
      </div>,
    );
    expect(boxesOf(container, '.ds-emblem path')).toEqual(grownBy((radius) => radius));
    expect(container.querySelector('ellipse')).toBeNull();
  });

  it('şehir penceresinde parça ve çerçevesi kendi ortasından büyür', async () => {
    const { container } = await render(
      <div style={{ width: 480 }}>
        <EmblemWindow city="london" />
      </div>,
    );
    const { segmentScale, frame } = emblemWindow;
    expect(boxesOf(container, '.ds-emblem-window__wait')).toEqual(grownBy((radius) => radius * segmentScale));
    expect(boxesOf(container, '.ds-emblem-window__frame')).toEqual(grownBy((radius) => radius * segmentScale + frame));
    expect(container.querySelectorAll('clipPath path')).toHaveLength(4);
  });

  it('şehrin adı pencerenin altında durur', async () => {
    const { container } = await render(
      <div style={{ width: 720 }}>
        <T.CityWindow city="london" label="Open London" onEnter={noop} />
      </div>,
    );
    await expect.poll(() => container.querySelectorAll('image').length).toBe(4);
    expect(container.querySelector('.ds-city-window__below')!.textContent).toBe('London');
    expect(container.querySelector('.ds-city-window__name[data-visible]')).toBeNull();
  });
});
