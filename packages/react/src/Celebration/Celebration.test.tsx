import { cityNames, type CityName } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { celebrationMotion, enMessages, isCharacterPose } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Celebration, type CelebrationProps } from './Celebration.tsx';

const base: CelebrationProps = { kind: 'task', title: 'Task done!', stars: 3, ink: 2, onAction: () => {} };
const shown = (container: Element) => [...container.querySelectorAll('.ds-celebration__part')].map((part) => part.hasAttribute('data-shown'));
const character = (container: Element) => container.querySelector('.ds-character-stage')?.getAttribute('data-motion-name');
/** Karakterden beklenen. Maskotu olmayan markada sahne yoktur. */
const plays = (motion: string) => (hasCharacter ? motion : undefined);

describe('Celebration', () => {
  it('buton ilk andan çalışır, odak başlıktadır, her şey baştan okunur', async () => {
    const onAction = vi.fn();
    const { container, getByRole, getByText } = await render(<Celebration {...base} onAction={onAction} />);
    await expect.element(getByRole('heading', { level: 1, name: 'Task done!' })).toHaveFocus();
    await expect.element(getByRole('region', { name: 'Task done!' })).toBeVisible();
    expect(container.textContent).toContain('2 more ink drops');
    await userEvent.click(getByRole('button', { name: 'Continue' }));
    expect(onAction).toHaveBeenCalledOnce();
    await expect.element(getByText('2 more ink drops')).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('görevde önce yıldızlar, sonra başlık, sonra mürekkep gelir', async () => {
    const { container } = await render(<Celebration {...base} />);
    expect(shown(container)).toEqual([false, false, false]);
    await expect.poll(() => shown(container), { interval: 10 }).toEqual([true, false, false]);
    await expect.poll(() => shown(container), { interval: 10 }).toEqual([true, true, false]);
    await expect.poll(() => shown(container)).toEqual([true, true, true]);
  });

  it('dokununca son kareye geçer', async () => {
    const { container } = await render(<Celebration {...base} />);
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => shown(container)).toEqual([true, true, true]);
    expect(container.querySelector('[data-playing="settle"]')).toBeNull();
  });

  it('damga ile çakma dönüşümlüdür; yeni görev baştan oynar', async () => {
    const { container, update } = await render(<Celebration {...base} taskNumber={1} />);
    await expect.poll(() => character(container)).toBe(plays('stamp'));
    await update(<Celebration {...base} taskNumber={2} />);
    expect(shown(container)).toEqual([false, false, false]);
    await expect.poll(() => character(container)).toBe(plays('high-five'));
  });

  it('şehirde damga basılır, ardından karakter zıplar', async () => {
    const { container, getByRole } = await render(<Celebration kind="city" city="london" title="We were here!" actionLabel="Next city" onAction={() => {}} />);
    await expect.element(getByRole('button', { name: 'Next city' })).toBeVisible();
    // Damga ezginin tok sesini bekler: o ana dek yeri boştur, karakter nefes alır.
    const stamp = () => container.querySelector('.ds-stamp')!.hasAttribute('data-playing');
    expect(stamp()).toBe(false);
    expect(character(container)).toBe(plays('breathe'));
    await expect.poll(stamp).toBe(true);
    expect(character(container)).toBe(plays('breathe'));
    await expect.poll(() => character(container), { timeout: 2000 }).toBe(plays('jump'));
    await expectNoAxeProblems(container);
  });

  it('ezgi bir kez istenir; içindeki damga ve karakter ayrıca ses istemez', async () => {
    const { container, play, stop, update } = await render(<Celebration {...base} taskNumber={1} />);
    await expect.poll(() => play.mock.calls).toEqual([['task-done']]);
    expect(stop).not.toHaveBeenCalled();
    // Yeni kutlama gelince eskisinin ezgisi susar.
    await update(<Celebration kind="city" city="london" title="We were here!" onAction={() => {}} />);
    expect(stop).toHaveBeenCalledOnce();
    await expect.poll(() => play.mock.calls).toEqual([['task-done'], ['city-done']]);
    await expect.poll(() => character(container), { timeout: 2000 }).toBe(plays('jump'));
    expect(play).toHaveBeenCalledTimes(2);
    expect(stop).toHaveBeenCalledOnce();
    // Dokunup geçen çocuğa ezginin kalanı çalınmaz.
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => stop.mock.calls.length).toBe(2);
  });

  it('azaltılmış harekette ezgi hemen başlar, ekran kalkınca susar', async () => {
    const { play, stop, update } = await render(<Celebration {...base} />, { motion: 'reduce' });
    await expect.poll(() => play.mock.calls).toEqual([['task-done', true]]);
    expect(stop).not.toHaveBeenCalled();
    await update(<p>Next</p>);
    expect(stop).toHaveBeenCalledOnce();
  });

  it('karakter ekranın üstünde kesilmez, buton ilk ekranda kalır', async () => {
    const { width, height } = { width: innerWidth, height: innerHeight };
    for (const [wide, high] of [[390, 740], [820, 1180], [1280, 800], [1280, 720]] as const) {
      await page.viewport(wide, high);
      const { container, unmount } = await render(<Celebration {...base} />, { motion: 'reduce' });
      const box = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();
      expect(box('.ds-button').bottom, `${wide}×${high}`).toBeLessThanOrEqual(high);
      if (hasCharacter) {
        const frame = box('.ds-character-stage__still');
        expect(frame.top + characterMotions[celebrationMotion('task', base.taskNumber)].trim.top * frame.height, `${wide}×${high}`).toBeGreaterThanOrEqual(0);
      }
      await unmount();
    }
    await page.viewport(width, height);
  });

  it('yatay telefonda çizim cümlenin yanına geçer, buton ilk ekranda kalır', async () => {
    const { width, height } = { width: innerWidth, height: innerHeight };
    await page.viewport(844, 390);
    for (const props of [base, { ...base, kind: 'city', city: 'london', stars: undefined } satisfies CelebrationProps]) {
      const { container, unmount } = await render(<Celebration {...props} />);
      const box = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();
      await expect.poll(() => box('.ds-button').bottom).toBeLessThanOrEqual(390);
      if (hasCharacter || props.kind === 'city') {
        expect(box('.ds-state-screen__art').left).toBeGreaterThanOrEqual(box('.ds-button').right);
        expect(box('.ds-state-screen__art').height).toBeGreaterThan(150);
      }
      await unmount();
    }
    await page.viewport(width, height);
  });

  it('sonunda karakter şehrin eşyasıyla durur; eşyası çizilmemiş şehirde sevinen karesiyle', async () => {
    // Hangi şehrin eşyası çizili, marka söyler.
    const [drawn, plain] = [cityNames.find((city) => isCharacterPose(city)), cityNames.find((city) => !isCharacterPose(city))];
    const at = (city: CityName) => <Celebration kind="city" city={city} title="We were here!" onAction={() => {}} />;
    const { container, getByRole, update } = await render(at(drawn ?? plain!));
    const pose = () => container.querySelector('.ds-character-stage[data-posed]')?.getAttribute('data-pose');
    expect(pose()).toBeUndefined();
    await userEvent.click(getByRole('heading', { level: 1 }));
    await expect.poll(pose).toBe(drawn);
    if (drawn) await expect.element(getByRole('img', { name: enMessages.CharacterStage[drawn] })).toBeInTheDocument();
    if (!plain) return;
    await update(at(plain));
    await userEvent.click(getByRole('heading', { level: 1 }));
    await expect.poll(() => character(container)).toBe(plays('correct'));
    expect(pose()).toBeUndefined();
  });

  it('damgadan sonra iz silinmez, beşlikten sonra sevinen kare kalır', async () => {
    const task = (taskNumber: number) => <Celebration key={taskNumber} kind="task" taskNumber={taskNumber} title="Task done!" onAction={() => {}} />;
    const { container, getByRole, update } = await render(task(1));
    await userEvent.click(getByRole('heading', { level: 1 }));
    await expect.poll(() => container.querySelector('.ds-character-stage:not([data-playing])') !== null).toBe(hasCharacter);
    expect(character(container)).toBe(plays('stamp'));
    await update(task(2));
    await userEvent.click(getByRole('heading', { level: 1 }));
    await expect.poll(() => character(container)).toBe(plays('correct'));
  });

  it('yıldızı ve mürekkebi olmayan görevde yalnızca başlık vardır', async () => {
    const { container } = await render(<Celebration kind="task" title="Task done!" onAction={() => {}} />);
    expect(shown(container)).toHaveLength(1);
  });
});
