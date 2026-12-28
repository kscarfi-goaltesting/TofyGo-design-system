import { userEvent } from 'vitest/browser';
import type { ReactNode } from 'react';
import { cities, dayTimes } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { isDrawnCity, windowLabel } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { describe, expect, it, vi } from 'vitest';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { CityWindow } from './CityWindow.tsx';

const Wide = ({ children, width = 600 }: { children: ReactNode; width?: number }) => <div style={{ inlineSize: width }}>{children}</div>;

describe('CityWindow', () => {
  it.skipIf(!isDrawnCity('rio'))('geniş yerde dört parçada dört şehir görünür', async () => {
    const { container, getByRole } = await render(
      <Wide>
        <CityWindow city="rio" label="Open Rio de Janeiro" onEnter={() => {}} />
      </Wide>,
    );
    await expect.element(getByRole('button', { name: 'Open Rio de Janeiro' })).toBeVisible();
    await expect.poll(() => container.querySelectorAll('image').length).toBe(4);
    // Şehir kendi saatinin parçasında durur.
    expect([...container.querySelectorAll('.ds-emblem-window__segment')].map((segment) => segment.hasAttribute('data-own'))).toEqual(dayTimes.map((time) => time === cities.rio.time));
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

  it('şehre girilirken ad silinir: büyüyen yazı pencerenin kenarında kesilmez', async () => {
    const { container, getByRole } = await render(
      <Wide>
        <CityWindow city="london" label="Open London" onEnter={() => {}} />
      </Wide>,
    );
    await expect.poll(() => container.querySelectorAll('image').length).toBe(4);
    const shown = () => getComputedStyle(container.querySelector('.ds-city-window__name')!).opacity;
    expect(shown()).toBe('1');
    await getByRole('button').click();
    await expect.poll(shown).toBe('0');
    expect(container.querySelector('[data-phase="entering"]')).not.toBeNull();
    // İçeri girilip geri dönülünce ad yerindedir.
    await getByRole('button').click();
    await expect.poll(shown).toBe('1');
  });

  it('hareketin bittiği anda dokunulursa da bir kez içeri girilir', async () => {
    const enter = vi.fn();
    const { container, getByRole } = await render(
      <Wide>
        <CityWindow city="london" label="Open London" onEnter={enter} />
      </Wide>,
    );
    await expect.poll(() => container.querySelectorAll('image').length).toBe(4);
    await getByRole('button').click();
    await expect.poll(() => container.querySelector('[data-phase="entering"]')).not.toBeNull();
    container.querySelector('.ds-city-window__view')!.dispatchEvent(new AnimationEvent('animationend', { animationName: 'ds-city-window-enter', bubbles: true }));
    window.dispatchEvent(new PointerEvent('pointerdown'));
    expect(enter).toHaveBeenCalledOnce();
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
    const character = container.querySelector('[data-motion-name="pass-by"]');
    expect(character !== null).toBe(hasCharacter);
    // Pencerenin bir ucundan girer, öbür ucundan çıkar; görünmeyen bir çizgide kesilmez.
    if (character) {
      const [stage, scene] = [character, container.querySelector('.ds-city-window__scene')!].map((element) => element.getBoundingClientRect());
      expect([stage!.left, stage!.right]).toEqual([scene!.left, scene!.right]);
      expect(stage!.top + stage!.height / 2).toBeCloseTo(scene!.top + scene!.height / 2, 0);
    }
    // Maskotu olmayan markada beklenecek yürüyüş yoktur, kapı hemen açılır.
    expect(enter).toHaveBeenCalledTimes(hasCharacter ? 0 : 1);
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
    // Adın yeri amblemin gövdesidir. Gövdesi olmayan amblemde ad hep alttadır.
    const rests = async () => {
      await expect.poll(windowLabel ? inside : below).not.toBeNull();
      expect((windowLabel ? below : inside)()).toBeNull();
    };
    await rests();
    try {
      at(2);
      await expect.poll(below).not.toBeNull();
      expect(inside()).toBeNull();
      expect(below()!.scrollWidth).toBeLessThanOrEqual(below()!.clientWidth);
      expect(below()!.getBoundingClientRect().top).toBeGreaterThanOrEqual(container.querySelector('.ds-city-window__scene')!.getBoundingClientRect().bottom);
      at(1);
      await rests();
    } finally {
      at(1);
    }
  });

  it('resimli pencere koyu temada da aydınlıktır, dar yerdeki amblem temanın renklerini alır', async () => {
    const { container, update } = await render(
      <Wide width={300}>
        <CityWindow city="london" label="Open London" onEnter={() => {}} />
      </Wide>,
      { theme: 'dark' },
    );
    const { day } = getTokens({ theme: 'dark' }).cityWindow;
    await expect.poll(() => container.querySelectorAll('.ds-city-window__day [data-segment]').length).toBe(4);
    const fills = [...container.querySelectorAll('.ds-city-window__day [data-segment]')].map((toe) => getComputedStyle(toe).fill);
    expect(fills).toEqual([day.morning, day.noon, day.afternoon, day.evening].map(rgbOf));
    expect(container.querySelector('[data-lit]')).toBeNull();
    await update(
      <Wide>
        <CityWindow city="london" label="Open London" onEnter={() => {}} />
      </Wide>,
    );
    await expect.poll(() => container.querySelector('[data-lit]')).not.toBeNull();
  });
});
