import { hasCharacter } from '@ds/brand';
import { enMessages } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { CharacterStage } from './CharacterStage.tsx';

// Maskotu olmayan markada sahne boştur; onu internal/bare-brand.test.tsx denetler.
describe.runIf(hasCharacter)('CharacterStage', () => {
  it('hareket oynar, sesi tam yerinde ister, bitince haber verir', async () => {
    const onEnd = vi.fn();
    const { container, onSound } = await render(<CharacterStage motion="stamp" onEnd={onEnd} />);
    await expect.poll(() => container.querySelector('[data-playing] svg')).not.toBeNull();
    await expect.poll(() => onEnd.mock.calls, { timeout: 5000 }).toEqual([['stamp']]);
    expect(onSound).toHaveBeenCalledExactlyOnceWith('stamp');
  });

  it('azaltılmış harekette oynamaz ama uygulamayı bekletmez', async () => {
    const onEnd = vi.fn();
    const { container, onSound } = await render(<CharacterStage motion="jump" onEnd={onEnd} />, { motion: 'reduce' });
    await expect.poll(() => onEnd.mock.calls).toEqual([['jump']]);
    expect(container.querySelector('[data-playing]')).toBeNull();
    expect(onSound).not.toHaveBeenCalled();
    await expect.poll(() => container.querySelector('.ds-character-stage__still svg')).not.toBeNull();
  });

  it('dokunuş hareketi keser, sıradaki iş beklemez', async () => {
    const onEnd = vi.fn();
    const { container } = await render(<CharacterStage motion="high-five" onEnd={onEnd} />);
    await expect.poll(() => container.querySelector('[data-playing]')).not.toBeNull();
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => onEnd.mock.calls, { timeout: 400 }).toEqual([['high-five']]);
  });

  it('karaktere dokununca selam verir', async () => {
    const { container, getByRole } = await render(<CharacterStage motion="breathe" interactive />);
    await getByRole('button', { name: enMessages.CharacterStage.greet }).click();
    await expect.poll(() => container.querySelector('.ds-character-stage')!.getAttribute('data-motion-name')).toBe('hello');
    await expectNoAxeProblems(container);
  });

  it('ekranda aynı anda tek karakter oynar', async () => {
    const { container } = await render(
      <>
        <CharacterStage motion="listen" testID="first" />
        <CharacterStage motion="speak" testID="second" />
      </>,
    );
    await expect.poll(() => container.querySelectorAll('[data-playing]').length).toBe(1);
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(container.querySelectorAll('[data-playing]').length).toBe(1);
  });

  it('önce hareketi oynar, sonra pozunda kalır', async () => {
    const { container, getByRole } = await render(<CharacterStage motion="high-five" pose="passport" size="xl" />);
    const stage = container.querySelector('.ds-character-stage')!;
    await expect.poll(() => stage.hasAttribute('data-playing')).toBe(true);
    expect(stage.hasAttribute('data-posed')).toBe(false);
    await expect.element(getByRole('img')).toHaveAccessibleName(enMessages.CharacterStage.passport);
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => stage.hasAttribute('data-posed')).toBe(true);
    await expect.poll(() => container.querySelector('.ds-character-stage__pose svg')).not.toBeNull();
    await expect.poll(() => stage.hasAttribute('data-playing')).toBe(false);
  });

  it('hareketsiz verilen poz ve azaltılmış hareket baştan durur', async () => {
    const { container, update } = await render(<CharacterStage pose="passport" />, { motion: 'reduce' });
    const posed = () => container.querySelector('.ds-character-stage')!.hasAttribute('data-posed');
    expect(posed()).toBe(true);
    await update(<CharacterStage motion="hello" pose="passport" />);
    expect(posed()).toBe(true);
  });

  it('tam ekran boyu dar kaba sığar, kareyi kutuyla birlikte küçültür', async () => {
    const { container } = await render(
      <div style={{ width: 200 }}>
        <CharacterStage motion="hello" size="xl" paused />
      </div>,
    );
    const stage = container.querySelector<HTMLElement>('.ds-character-stage')!;
    expect(stage.offsetWidth).toBe(200);
    expect(stage.parentElement!.scrollWidth).toBe(200);
    // Karenin saydam payı kutunun dışındadır: kare kutudan geniş, oranı bozulmamış.
    const frame = stage.querySelector('.ds-character-stage__still')!.getBoundingClientRect();
    expect(frame.width).toBeGreaterThan(200);
    expect(frame.width).toBeCloseTo(frame.height, 0);
  });

  it('anlatımı vardır; süs olunca okuyucu atlar', async () => {
    const { container, getByRole, update } = await render(<CharacterStage motion="rest" paused />);
    await expect.element(getByRole('img')).toHaveAccessibleName();
    await update(<CharacterStage motion="rest" paused alt="" />);
    expect(container.querySelector('.ds-character-stage')!.getAttribute('aria-hidden')).toBe('true');
  });
});
