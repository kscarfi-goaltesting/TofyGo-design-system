import { useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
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

  it('dokunuş beklemez: hareketi bitirir', async () => {
    const onEnd = vi.fn();
    const { container, update } = await render(screen('one', { onEnd }));
    await update(screen('two', { onEnd, direction: 'back' }));
    expect(box(container).getAttribute('data-direction')).toBe('back');
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    expect(onEnd).toHaveBeenCalledOnce();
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
});
