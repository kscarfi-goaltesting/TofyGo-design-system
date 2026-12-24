import type { CreateAudio } from '@tofygo/core';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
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

  it('klavyeyle döner ve geri döner', async () => {
    const onFlip = vi.fn();
    const { onSound } = await render(<FlashCard text="key" back="It opens a door." onFlip={onFlip} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onFlip.mock.calls).toEqual([[true], [false]]);
    expect(onSound).toHaveBeenCalledWith('card-flip');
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
    await vi.waitFor(() => expect(container.querySelector('.tg-flip')!.hasAttribute('data-turning')).toBe(false));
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
    expect(container.querySelector('.tg-flash-card__meaning')!.getAttribute('lang')).toBe('tr');
  });

  it('uzun cümlede iki yüz birlikte uzar', async () => {
    const { container } = await render(
      <div style={{ width: 240 }}>
        <FlashCard text="key" back={'We take the small yellow umbrella and we walk to the station. '.repeat(4)} />
      </div>,
    );
    const [front, back] = [...container.querySelectorAll<HTMLElement>('.tg-flash-card__face')];
    expect(back!.offsetHeight).toBeGreaterThan(400);
    expect(front!.offsetHeight).toBe(back!.offsetHeight);
  });
});
