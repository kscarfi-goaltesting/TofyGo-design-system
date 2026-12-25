import { brand, emblemShape, logoGlyphs } from '@ds/brand';
import { timing } from '@ds/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { AppOpening } from './AppOpening.tsx';

const phaseOf = (container: Element) => container.querySelector('.ds-app-opening')!.getAttribute('data-phase');
/** Animasyonun başladığı andan yerine değdiği ana kadar, milisaniye. */
const landsAt = (element: Element) => Math.max(...element.getAnimations().map((animation) => Number(animation.effect!.getComputedTiming().endTime)));

describe('AppOpening', () => {
  afterEach(() => vi.restoreAllMocks());

  it('amblem bastığı anda, harfler sırayla iner; sonuncusu sesin son notasında', async () => {
    const { container, play } = await render(<AppOpening onFinish={() => {}} />);
    expect(play.mock.calls).toEqual([['app-open']]);
    const letters = [...container.querySelectorAll('.ds-app-opening__letter')];
    expect(letters).toHaveLength(logoGlyphs.length);
    const lands = letters.map(landsAt);
    expect(lands).toEqual([...lands].sort((a, b) => a - b));
    expect(lands[0]).toBe(emblemShape.own ? timing.launchWord : timing.launchPress);
    expect(lands.at(-1)).toBe(timing.launchEnd);
    const stamp = container.querySelector('.ds-app-opening__emblem');
    expect(stamp !== null).toBe(emblemShape.own);
    if (stamp) expect(stamp.getAnimations().map((each) => (each as CSSAnimation).animationName + Number(each.effect!.getComputedTiming().endTime))).toContain(`ds-app-opening-press${timing.launchPress}`);
  });

  it('bir kez biter', async () => {
    const onFinish = vi.fn();
    const { container } = await render(<AppOpening onFinish={onFinish} />);
    expect(phaseOf(container)).toBe('playing');
    await expect.poll(() => onFinish.mock.calls.length, { timeout: 4000 }).toBe(1);
    expect(phaseOf(container)).toBe('ended');
  });

  it('dokununca ve her tuşta son kareye geçer', async () => {
    // Olay doğrudan gönderilir: yavaş makinede farenin yolu açılıştan uzun sürebilir, o zaman açılış zaten kendisi biter.
    const touch = (root: Element) => root.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch', isPrimary: true }));
    for (const act of [touch, () => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true }))]) {
      const onFinish = vi.fn();
      const { container, unmount } = await render(<AppOpening onFinish={onFinish} />);
      expect(onFinish).not.toHaveBeenCalled();
      act(container.querySelector('.ds-app-opening')!);
      await expect.poll(() => onFinish.mock.calls.length, { timeout: timing.launch / 2 }).toBe(1);
      expect(container.querySelector('.ds-app-opening__letter')!.getAnimations()).toHaveLength(0);
      await unmount();
    }
  });

  it('uygulama hazır değilse son karede bekler; bekleme işareti logoyu kıpırdatmaz', async () => {
    const onFinish = vi.fn();
    const { container, getByRole, update } = await render(<AppOpening ready={false} onFinish={onFinish} />);
    await userEvent.click(container.querySelector('.ds-app-opening')!);
    expect(phaseOf(container)).toBe('waiting');
    const top = () => container.querySelector('.ds-app-opening__word')!.getBoundingClientRect().top;
    const before = top();
    await expect.element(getByRole('status'), { timeout: 4000 }).toBeInTheDocument();
    expect(top()).toBe(before);
    expect(onFinish).not.toHaveBeenCalled();
    await update(<AppOpening ready onFinish={onFinish} />);
    expect(onFinish).toHaveBeenCalledTimes(1);
  });

  it('azaltılmış harekette parçalar oynamaz, hemen biter', async () => {
    const onFinish = vi.fn();
    const { container } = await render(<AppOpening onFinish={onFinish} />, { motion: 'reduce' });
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.ds-app-opening__letter')!.getAnimations()).toHaveLength(0);
  });

  it.runIf(emblemShape.own)('dev iz iki temada da marka yüzeyinin kendi iziyle aynı renktedir', async () => {
    for (const theme of ['light', 'dark'] as const) {
      const { container, unmount } = await render(
        <>
          <AppOpening onFinish={() => {}} />
          <Surface tone="brand" emblem="top-right">
            {null}
          </Surface>
        </>,
        { theme },
      );
      const fill = (place: string) => getComputedStyle(container.querySelector(`${place} .ds-emblem`)!).fill;
      expect([theme, fill('.ds-app-opening__print')]).toEqual([theme, fill('.ds-surface__emblem')]);
      await unmount();
    }
  });

  it('adı markanın adıdır, odak almaz; erişilebilirlik kurallarına uyar', async () => {
    const { container, getByRole } = await render(<AppOpening ready={false} onFinish={() => {}} />);
    await expect.element(getByRole('img', { name: brand.name })).toBeInTheDocument();
    expect(container.querySelector('[tabindex], button, a')).toBeNull();
    await expectNoAxeProblems(container);
  });
});
