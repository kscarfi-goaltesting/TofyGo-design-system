import { userEvent } from 'vitest/browser';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { CityWindow } from './CityWindow.tsx';

const Wide = ({ children, width = 600 }: { children: ReactNode; width?: number }) => <div style={{ inlineSize: width }}>{children}</div>;

describe('CityWindow', () => {
  it('geniş yerde dört parçada dört şehir görünür', async () => {
    const { container, getByRole } = await render(
      <Wide>
        <CityWindow city="rio" label="Open Rio de Janeiro" onEnter={() => {}} />
      </Wide>,
    );
    await expect.element(getByRole('button', { name: 'Open Rio de Janeiro' })).toBeVisible();
    await expect.poll(() => container.querySelectorAll('image').length).toBe(4);
    // Rio öğleden sonradır: üçüncü parça.
    expect([...container.querySelectorAll('.ds-emblem-window__segment')].map((segment) => segment.hasAttribute('data-own'))).toEqual([false, false, true, false]);
    await expectNoAxeProblems(container);
  });

  it('dokunulunca içine girilir, ikinci dokunuş beklemeden bitirir', async () => {
    const enter = vi.fn();
    const { container, getByRole } = await render(
      <Wide>
        <CityWindow city="london" label="Open London" onEnter={enter} />
      </Wide>,
    );
    await expect.poll(() => container.querySelectorAll('image').length).toBe(4);
    await getByRole('button').click();
    expect(container.querySelector('[data-phase="entering"]')).not.toBeNull();
    expect(enter).not.toHaveBeenCalled();
    await getByRole('button').click();
    expect(enter).toHaveBeenCalledOnce();
    await expect.poll(() => container.querySelector('[data-phase="idle"]')).not.toBeNull();
    // Aynı şehirde hareket bir daha oynamaz.
    await getByRole('button').click();
    expect(enter).toHaveBeenCalledTimes(2);
  });

  it('kapanıp açılan sekmede şehirler yeniden yüklenmez', async () => {
    const { container } = await render(
      <Wide>
        <CityWindow city="london" label="Open London" onEnter={() => {}} />
      </Wide>,
    );
    await expect.poll(() => container.querySelectorAll('image').length).toBe(4);
    const [tab, view] = [container.querySelector<HTMLElement>('div')!, container.querySelector('image')];
    const frame = () => new Promise(requestAnimationFrame);
    for (const display of ['none', '']) {
      tab.style.display = display;
      for (let n = 0; n < 3; n++) await frame();
    }
    expect(container.querySelector('image')).toBe(view);
  });

  it('dar yerde düz amblem kalır, karakter geçer', async () => {
    const enter = vi.fn();
    const { container, getByRole } = await render(
      <Wide width={340}>
        <CityWindow city="london" label="Open London" onEnter={enter} />
      </Wide>,
    );
    await expect.poll(() => container.querySelector('.ds-emblem')).not.toBeNull();
    expect(container.querySelector('image')).toBeNull();
    await getByRole('button').click();
    expect(container.querySelector('[data-motion-name="pass-by"]')).not.toBeNull();
    await userEvent.click(document.body);
    await expect.poll(() => enter.mock.calls.length).toBe(1);
  });

  it('azaltılmış harekette hemen içeri girer', async () => {
    const enter = vi.fn();
    const { getByRole } = await render(<CityWindow city="london" label="Open London" onEnter={enter} />, { motion: 'reduce' });
    await getByRole('button').click();
    expect(enter).toHaveBeenCalledOnce();
  });

  it('dar yerde dört parça dört ayrı tondadır', async () => {
    const { container } = await render(
      <Wide width={340}>
        <CityWindow city="london" label="Open London" onEnter={() => {}} />
      </Wide>,
    );
    await expect.poll(() => container.querySelectorAll('.ds-city-window__day [data-segment]').length).toBe(4);
    const fills = [...container.querySelectorAll('.ds-city-window__day [data-segment]')].map((segment) => getComputedStyle(segment).fill);
    expect(new Set([...fills, getComputedStyle(container.querySelector('.ds-city-window__day')!).fill]).size).toBe(5);
  });

  it.each([
    ['new-york', 272],
    ['istanbul', 272],
    ['rio', 340],
  ] as const)('%s adı büyük yazıda amblemin altına iner, kelime bölünmez', async (city, width) => {
    const at = (scale: number) => (document.documentElement.style.fontSize = scale === 1 ? '' : `${scale * 100}%`);
    const { container } = await render(
      <Wide width={width}>
        <CityWindow city={city} label="Open" onEnter={() => {}} />
      </Wide>,
    );
    const inside = () => container.querySelector('.ds-city-window__name[data-visible]');
    const below = () => container.querySelector<HTMLElement>('.ds-city-window__below');
    await expect.poll(inside).not.toBeNull();
    expect(below()).toBeNull();
    try {
      at(2);
      await expect.poll(below).not.toBeNull();
      expect(inside()).toBeNull();
      expect(below()!.scrollWidth).toBeLessThanOrEqual(below()!.clientWidth);
      expect(below()!.getBoundingClientRect().top).toBeGreaterThanOrEqual(container.querySelector('.ds-city-window__scene')!.getBoundingClientRect().bottom);
      at(1);
      await expect.poll(inside).not.toBeNull();
      expect(below()).toBeNull();
    } finally {
      at(1);
    }
  });
});
