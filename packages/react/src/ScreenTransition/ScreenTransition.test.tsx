import { useState, type CSSProperties, type ReactNode } from 'react';
import { hasCharacter } from '@ds/brand';
import { resetWarnings } from '@ds/core';
import { HomeIcon } from '@ds/icons';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { NavigationBar } from '../NavigationBar/NavigationBar.tsx';
import { ScreenTransition, type ScreenTransitionProps } from './ScreenTransition.tsx';

const screen = (key: string, extra: Partial<ScreenTransitionProps> = {}) => (
  <div style={{ width: 360 }}>
    <ScreenTransition screenKey={key} {...extra}>
      <h1>Screen {key}</h1>
      <button type="button">Go {key}</button>
    </ScreenTransition>
  </div>
);
const box = (container: Element) => container.querySelector('.ds-screen-transition')!;

describe('ScreenTransition', () => {
  it('ilk ekran hareketsiz gelir ve odağı almaz', async () => {
    const { container, getByRole } = await render(screen('one'));
    await expect.element(getByRole('heading', { name: 'Screen one' })).toBeVisible();
    expect(box(container).hasAttribute('data-playing')).toBe(false);
    expect(document.activeElement).toBe(document.body);
    await expectNoAxeProblems(container);
  });

  it('yeni ekran kayar, odak başlığına gider, eski ekran okunmaz ve sonra kalkar', async () => {
    const onEnd = vi.fn();
    const { container, getByRole, update } = await render(screen('one', { onEnd }));
    await update(screen('two', { onEnd }));
    const leaving = container.querySelector('[data-leaving]')!;
    expect(leaving.textContent).toContain('Screen one');
    expect(leaving.hasAttribute('inert')).toBe(true);
    await expect.element(getByRole('heading', { name: 'Screen two' })).toHaveFocus();
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    expect(onEnd).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });

  it('yeni ekran başından başlar: yukarıda kalan baş görünür olur, kendi kutusunun dışındaki sayfa oynamaz', async () => {
    const inBox = (key: string) => (
      <div style={{ blockSize: 3000, paddingBlockStart: 600 }}>
        <div data-testid="scroller" style={{ blockSize: 300, overflow: 'auto' }}>
          <div style={{ blockSize: 64 }} />
          <ScreenTransition screenKey={key}>
            <h1>Screen {key}</h1>
            <div style={{ blockSize: 900 }} />
          </ScreenTransition>
        </div>
      </div>
    );
    const { getByTestId, update } = await render(inBox('one'));
    const scroller = getByTestId('scroller').element();
    scroller.scrollTop = 500;
    await update(inBox('two'));
    await expect.poll(() => scroller.scrollTop).toBe(64);
    expect(window.scrollY).toBe(0);
    // Başı görünen ekran değişince hiçbir şey kaymaz.
    scroller.scrollTop = 20;
    await update(inBox('three'));
    await expect.poll(() => scroller.querySelector('[data-leaving]')).toBeNull();
    expect(scroller.scrollTop).toBe(20);
  });

  it('dokunuş beklemez: hareketi bitirir', async () => {
    const onEnd = vi.fn();
    const { container, update } = await render(screen('one', { onEnd }));
    await update(screen('two', { onEnd, direction: 'back' }));
    expect(box(container).getAttribute('data-direction')).toBe('back');
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it('giden ekran solmaz, yalnızca kayar: altından uygulamanın zemini parlamaz', async () => {
    const { container, update } = await render(screen('one'));
    await update(screen('two'));
    const properties = container.querySelector('[data-leaving]')!.getAnimations().flatMap((motion) => (motion.effect as KeyframeEffect).getKeyframes().flatMap((frame) => Object.keys(frame)));
    expect(properties).toContain('transform');
    expect(properties).not.toContain('opacity');
  });

  it('kendi odağını seçen ekranın odağı yerinde kalır', async () => {
    const field = (key: string) => (
      <ScreenTransition screenKey={key}>
        <h1>Screen {key}</h1>
        <input key={key} aria-label={`Name ${key}`} autoFocus={key === 'two'} />
      </ScreenTransition>
    );
    const { getByRole, update } = await render(field('one'));
    await update(field('two'));
    await expect.element(getByRole('textbox', { name: 'Name two' })).toHaveFocus();
  });

  it('giden ekran son hâliyle gider, durumunu yitirmez', async () => {
    function Counter() {
      const [count, setCount] = useState(0);
      return (
        <button type="button" onClick={() => setCount(count + 1)}>
          Count {count}
        </button>
      );
    }
    const at = (key: string) => (
      <ScreenTransition screenKey={key}>
        <h1>{key}</h1>
        {key === 'one' && <Counter />}
      </ScreenTransition>
    );
    const { container, getByRole, update } = await render(at('one'));
    await userEvent.click(getByRole('button', { name: 'Count 0' }));
    await update(at('two'));
    expect(container.querySelector('[data-leaving]')!.textContent).toContain('Count 1');
  });

  it('dar kapta yeni şehre karakterle geçilir, geniş kapta sayfa kayar', async () => {
    const at = (key: string, width: number) => (
      <div style={{ width }}>
        <ScreenTransition screenKey={key} kind="city">
          <h1>{key}</h1>
        </ScreenTransition>
      </div>
    );
    const { container, update } = await render(at('one', 360));
    await update(at('two', 360));
    expect(container.querySelector('[data-motion-name="pass-by"]') !== null).toBe(hasCharacter);
    // Yürüyecek karakter yoksa dar kapta da sayfa kayar.
    expect(box(container).getAttribute('data-playing')).toBe(hasCharacter ? 'walk' : 'page');
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => container.querySelector('.ds-character-stage')).toBeNull();
    await update(at('two', 700));
    await new Promise((done) => setTimeout(done, 100));
    await update(at('three', 700));
    expect(container.querySelector('.ds-character-stage')).toBeNull();
    expect(box(container).getAttribute('data-playing')).toBe('page');
  });

  it('giden ekran görüldüğü yerden ve kendi boyunda gider: başına sıçramaz, altındaki buton aşağı kaymaz', async () => {
    const page = (key: string, tall: number) => (
      <div data-testid="scroller" style={{ blockSize: 300, inlineSize: 360, overflow: 'auto', '--ds-screen-height': '300px' } as CSSProperties}>
        <ScreenTransition screenKey={key}>
          <div style={{ flex: '1 0 auto', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minBlockSize: tall }}>
            <h1>Screen {key}</h1>
            <button type="button">Go {key}</button>
          </div>
        </ScreenTransition>
      </div>
    );
    const places = (container: Element) => ['h1', 'button'].map((name) => Math.round(container.querySelector(`[data-leaving] ${name}`)!.getBoundingClientRect().top));
    const { container, getByTestId, getByRole, update } = await render(page('one', 700));
    getByTestId('scroller').element().scrollTop = 400;
    const seen = [getByRole('heading').element(), getByRole('button').element()].map((part) => Math.round(part.getBoundingClientRect().top));
    // Kısa ekrana geçince kaydıracak yer kalmaz, uzun ekrana geçince kutu uzar. İkisinde de eski ekran yerinde kalır.
    await update(page('two', 300));
    expect(getByTestId('scroller').element().scrollTop).toBe(0);
    expect(places(container)).toEqual(seen);
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    const short = Math.round(getByRole('button').element().getBoundingClientRect().top);
    await update(page('three', 900));
    expect(places(container)[1]).toBe(short);
  });

  it('sayfa kayarken alttaki menü yerinde durur', async () => {
    const items = ['Today', 'Passport', 'Journey'].map((label) => ({ id: label, label, icon: HomeIcon }));
    const at = (key: string, direction: 'forward' | 'back') => (
      <div style={{ inlineSize: 700 }}>
        <ScreenTransition screenKey={key} direction={direction}>
          <h1>Screen {key}</h1>
          <NavigationBar items={items} value="Today" onChange={() => {}} />
        </ScreenTransition>
      </div>
    );
    const { container, update } = await render(at('one', 'forward'));
    const left = Math.round(container.querySelector('nav')!.getBoundingClientRect().left);
    for (const [key, direction] of [['two', 'forward'], ['three', 'back']] as const) {
      await update(at(key, direction));
      // Kelimeler ölçülürken yazının kendi hareketi yarıda kalabilir: yalnızca kayanlar tutulur.
      const motions = box(container)
        .getAnimations({ subtree: true })
        .filter((motion) => motion instanceof CSSAnimation && motion.animationName.startsWith('ds-screen-transition'));
      await Promise.all(motions.map((motion) => motion.ready));
      motions.forEach((motion) => {
        motion.pause();
        motion.currentTime = 60;
      });
      const [leaving, coming] = ['[data-leaving]', '.ds-screen-transition__screen:not([data-leaving])'].map((name) => container.querySelector(name)!);
      expect(Math.abs(coming!.getBoundingClientRect().left - left)).toBeGreaterThan(40);
      for (const screenBox of [leaving!, coming!]) expect(Math.abs(screenBox.querySelector('nav')!.getBoundingClientRect().left - left)).toBeLessThan(1);
      motions.forEach((motion) => motion.finish());
      await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    }
  });

  describe.skipIf(!hasCharacter)('yeni şehre yürürken', () => {
    const city = (key: string, inside?: ReactNode) => (
      <div style={{ inlineSize: 360 }}>
        <ScreenTransition screenKey={key} kind="city">
          <h1>{key}</h1>
          {inside}
          <div style={{ blockSize: 2000 }} />
        </ScreenTransition>
      </div>
    );
    const find = (container: Element, name: string) => container.querySelector(`.ds-screen-transition__${name}`)!;

    it('karakter uzun sayfanın değil ekranın ortasındadır', async () => {
      const { container, update } = await render(city('one'));
      await update(city('two'));
      expect(find(container, 'walk').getBoundingClientRect().height).toBeGreaterThan(2000);
      const { top, bottom } = find(container, 'scene').getBoundingClientRect();
      expect([Math.round(top), Math.round(bottom)]).toEqual([0, window.innerHeight]);
    });

    it('geçince zemin yeni ekranın üstünden açılır, dokunuşu yeni ekran alır', async () => {
      const { container, update } = await render(city('one'));
      await update(city('two'));
      expect(getComputedStyle(find(container, 'screen:not([data-leaving])')).opacity).toBe('0');
      window.dispatchEvent(new PointerEvent('pointerdown'));
      await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
      expect(getComputedStyle(find(container, 'screen')).opacity).toBe('1');
      expect(getComputedStyle(find(container, 'walk')).pointerEvents).toBe('none');
      await expect.poll(() => find(container, 'walk')).toBeNull();
    });

    it('iki ekrandaki karakterler bekler, yeni ekrandaki o geçince başlar', async () => {
      resetWarnings();
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const { container, update } = await render(city('one', <CharacterStage key="a" motion="think" />));
      await update(city('two', <CharacterStage key="b" motion="listen" testID="next" />));
      await expect.poll(() => find(container, 'scene').querySelector('[data-playing]'), { timeout: 5000 }).not.toBeNull();
      expect(container.querySelectorAll('.ds-character-stage[data-playing]')).toHaveLength(1);
      window.dispatchEvent(new PointerEvent('pointerdown'));
      await expect.poll(() => container.querySelector('[data-testid="next"]')!.hasAttribute('data-playing'), { timeout: 5000 }).toBe(true);
      expect(warn).not.toHaveBeenCalled();
      warn.mockRestore();
    });
  });
});
