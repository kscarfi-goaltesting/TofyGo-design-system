import { wordNames } from '@ds/art';
import type { AudioAdapterEvent, CreateAudio } from '@ds/core';
import { page, userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { emblemHits, expectEmblem } from '../../test/emblem.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { FlashCard } from './FlashCard.tsx';

const card = <FlashCard text="umbrella" word="umbrella" back="It keeps you dry in the rain." />;

describe('FlashCard', () => {
  it('hangi yüzün açık olduğunu söyler, kapalı yüzü söylemez', async () => {
    const { container, getByRole } = await render(card);
    const button = getByRole('button', { name: 'Front side. umbrella', exact: true });
    await expect.element(button).toBeVisible();
    await expect.element(button).toHaveAccessibleDescription('Turn the card');
    await userEvent.click(button);
    await expect.element(getByRole('button', { name: 'Back side. It keeps you dry in the rain.', exact: true })).toBeVisible();
    await vi.waitFor(() => expect(container.querySelector('[role=status]')!.textContent).toBe('It keeps you dry in the rain.'));
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('alçak ekranda kart ve çizimi küçülür, alttaki butona yer kalır', async () => {
    const { container } = await render(card);
    const height = () => Math.round(container.querySelector('.ds-flash-card')!.getBoundingClientRect().height);
    // Çizimi olmayan markada yalnızca kart küçülür.
    const picture = () => (wordNames.length ? Math.round(container.querySelector('.ds-word-face__art')!.getBoundingClientRect().height) : 0);
    try {
      await page.viewport(390, 844);
      await expect.poll(() => [height(), picture()]).toEqual([400, wordNames.length && 200]);
      await page.viewport(375, 667);
      await expect.poll(picture).toBe(wordNames.length && 167);
      await expect.poll(height).toBeLessThan(340);
    } finally {
      await page.viewport(390, 800);
      await expect.poll(() => window.innerHeight).toBe(800);
    }
  });

  it('klavyeyle döner ve geri döner', async () => {
    const onFlip = vi.fn();
    const { play } = await render(<FlashCard text="key" back="It opens a door." onFlip={onFlip} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onFlip.mock.calls).toEqual([[true], [false]]);
    expect(play).toHaveBeenCalledWith('card-flip');
  });

  it('uygulama yönetiyorsa kart kendiliğinden dönmez', async () => {
    const onFlip = vi.fn();
    const { getByRole, update } = await render(<FlashCard text="key" back="It opens a door." flipped={false} onFlip={onFlip} />);
    await userEvent.click(getByRole('button'));
    expect(onFlip).toHaveBeenCalledWith(true);
    await expect.element(getByRole('button', { name: 'Front side. key' })).toBeVisible();
    await update(<FlashCard text="key" back="It opens a door." flipped onFlip={onFlip} />);
    await expect.element(getByRole('button', { name: 'Back side. It opens a door.' })).toBeVisible();
  });

  it('dönerken gelen dokunuş kartı yeniden çevirir, dönüşü bekletmez', async () => {
    const onFlip = vi.fn();
    const { container, getByRole } = await render(<FlashCard text="key" back="It opens a door." onFlip={onFlip} />);
    await userEvent.dblClick(getByRole('button'));
    expect(onFlip.mock.calls).toEqual([[true], [false]]);
    await vi.waitFor(() => expect(container.querySelector('.ds-flip')!.hasAttribute('data-turning')).toBe(false));
    await expect.element(getByRole('button', { name: 'Front side. key' })).toBeVisible();
  });

  it('dinlemek kartı çevirmez', async () => {
    const play = vi.fn();
    const createAudio: CreateAudio = () => ({ play, pause: vi.fn(), seek: vi.fn(), setRate: vi.fn(), dispose: vi.fn() });
    const onFlip = vi.fn();
    const { container, getByRole } = await render(<FlashCard text="key" back="It opens a door." audio="key.mp3" onFlip={onFlip} />, { createAudio });
    await userEvent.click(getByRole('button', { name: 'Listen: key' }));
    expect(play).toHaveBeenCalledOnce();
    expect(onFlip).not.toHaveBeenCalled();
    expect(container.querySelector('button button')).toBeNull();
  });

  it('Türkçe arka yüz Türkçe okunur', async () => {
    const { container } = await render(<FlashCard text="key" back="anahtar" backLang="tr" defaultFlipped />);
    expect(container.querySelector('.ds-flash-card__meaning')!.getAttribute('lang')).toBe('tr');
  });

  it('uzun cümlede iki yüz birlikte uzar', async () => {
    const { container } = await render(
      <div style={{ width: 240 }}>
        <FlashCard text="key" back={'We take the small yellow umbrella and we walk to the station. '.repeat(4)} />
      </div>,
    );
    const [front, back] = [...container.querySelectorAll<HTMLElement>('.ds-flash-card__face')];
    expect(back!.offsetHeight).toBeGreaterThan(400);
    expect(front!.offsetHeight).toBe(back!.offsetHeight);
  });

  it('yüzde 200 yazıda kelime tek parça kalır, sığacağı kadar küçülür', async () => {
    document.documentElement.style.fontSize = '200%';
    try {
      const { container } = await render(
        <div style={{ width: 342 }}>
          <FlashCard text="umbrella" word="umbrella" back="It keeps you dry in the rain." />
        </div>,
      );
      const word = container.querySelector<HTMLElement>('.ds-word-face__text')!;
      const line = document.createRange();
      line.selectNodeContents(word);
      expect(line.getClientRects()).toHaveLength(1);
      expect(parseFloat(getComputedStyle(word).fontSize)).toBeGreaterThan(36);
      expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('ses gelmeyince sözün yeri yazıyla birlikte büyür: buton kelimenin üstüne binmez', async () => {
    let emit: (event: AudioAdapterEvent) => void = () => {};
    const createAudio: CreateAudio = (_source, send) => {
      emit = send;
      return { play: vi.fn(), pause: vi.fn(), seek: vi.fn(), setRate: vi.fn(), dispose: vi.fn() };
    };
    try {
      for (const size of ['100%', '200%']) {
        document.documentElement.style.fontSize = size;
        const { container, getByRole, getByText, unmount } = await render(
          <div style={{ width: 342 }}>
            <FlashCard text="umbrella" word="umbrella" back="It keeps you dry." audio="umbrella.mp3" />
          </div>,
          { createAudio },
        );
        await userEvent.click(getByRole('button', { name: 'Listen: umbrella' }));
        emit({ type: 'error' });
        await expect.element(getByText('No sound right now. Try again.')).toBeVisible();
        const [word, listen] = ['.ds-word-face__text', '.ds-flash-card__audio'].map((part) => container.querySelector(part)!.getBoundingClientRect());
        expect(word!.bottom, size).toBeLessThanOrEqual(listen!.top);
        await unmount();
      }
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('amblem izi hiçbir yüzde yazının ve dinle butonunun altına girmez', async () => {
    const createAudio: CreateAudio = () => ({ play: vi.fn(), pause: vi.fn(), seek: vi.fn(), setRate: vi.fn(), dispose: vi.fn() });
    const long = 'It is raining, so we take the small yellow umbrella and we walk to the station together.';
    const cards = [
      <FlashCard text="umbrella" word="umbrella" back="It keeps you dry." />,
      <FlashCard text="umbrella" word="umbrella" back={long} audio="umbrella.mp3" />,
      <FlashCard text="because" back={long} />,
      <FlashCard text={long} back="It keeps you dry." audio="umbrella.mp3" />,
    ];
    for (const width of [280, 342])
      for (const [index, ui] of cards.entries()) {
        const { container, unmount } = await render(<div style={{ width }}>{ui}</div>, { createAudio });
        const faces = [...container.querySelectorAll('.ds-flash-card__face')];
        expect(faces.map((face) => emblemHits(face, '.ds-word-face__text, .ds-flash-card__meaning'))).toEqual([[], []]);
        expect(emblemHits(container, '.ds-audio-button__press')).toEqual([]);
        // Kısa yazıda iz iki yüzde de görünür.
        if (width === 342 && index === 0) faces.forEach(expectEmblem);
        await unmount();
      }
  });
});
