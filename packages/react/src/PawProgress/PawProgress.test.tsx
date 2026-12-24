import { userEvent } from 'vitest/browser';
import { pawProgressSizes, resetWarnings, type PawSkillSet } from '@tofygo/core';
import { describe, expect, it, vi } from 'vitest';
import { easeOf } from '../../test/ease.ts';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { PawProgress } from './PawProgress.tsx';

const full = (container: Element) => [...container.querySelectorAll('.tg-paw__toe')].map((toe) => toe.hasAttribute('data-full'));
const all: PawSkillSet = { reading: true, listening: true, speaking: true, writing: true };

describe('PawProgress', () => {
  it('dört parmağı tek cümlede okur, yüzde söylemez', async () => {
    const { container, getByRole } = await render(<PawProgress city="London" skills={{ writing: true, reading: true }} showLabels />);
    await expect.element(getByRole('img', { name: 'London. Reading and writing done, listening and speaking next.' })).toBeVisible();
    expect(container.textContent).not.toContain('%');
    await expectNoAxeProblems(container);
  });

  it('parmakların sırası verinin sırasından gelmez', async () => {
    const { container } = await render(<PawProgress skills={{ writing: true, reading: true }} />);
    expect(full(container)).toEqual([true, false, false, true]);
  });

  it('yeni parmak kendi notasını çalar, ilk çizim sessizdir', async () => {
    const { onSound, onHaptic, update } = await render(<PawProgress skills={{ reading: true }} />);
    await update(<PawProgress skills={{ reading: true, listening: true, speaking: true }} />);
    await expect.poll(() => onSound.mock.calls.flat()).toEqual(['paw-listening', 'paw-speaking']);
    expect(onHaptic).toHaveBeenCalledWith('stamp');
  });

  it('dokunuş dolumu bitirir, renk kalır', async () => {
    const { container, update } = await render(<PawProgress skills={{}} />);
    await update(<PawProgress skills={all} />);
    expect(container.querySelector('[data-playing]')).not.toBeNull();
    await userEvent.click(document.body);
    expect(container.querySelector('[data-playing]')).toBeNull();
    expect(full(container)).toEqual([true, true, true, true]);
    for (const layer of container.querySelectorAll('.tg-paw__full')) expect(getComputedStyle(layer).opacity).toBe('1');
  });

  it('dolu parmak boşalmaz; yeni şehirde pati baştan başlar', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container, update } = await render(<PawProgress skills={{ reading: true }} cityId="london" />);
    await update(<PawProgress skills={{}} cityId="london" />);
    expect(full(container)).toEqual([true, false, false, false]);
    expect(warn).toHaveBeenCalledOnce();
    await update(<PawProgress skills={{}} cityId="tokyo" />);
    expect(full(container)).toEqual([false, false, false, false]);
    warn.mockRestore();
  });

  it('boyları ölçekle aynıdır', async () => {
    const { container } = await render(pawProgressSizes.map((size) => <PawProgress key={size} skills={{}} size={size} />));
    expect([...container.querySelectorAll('.tg-paw-progress__paw')].map((paw) => paw.getBoundingClientRect().width)).toEqual([48, 96, 160, 280]);
  });

  it('parmak token eğrileriyle kalkar, basar ve oturur', async () => {
    const { container, update } = await render(<PawProgress skills={{}} />);
    await update(<PawProgress skills={{ reading: true }} />);
    const toe = container.querySelector('.tg-paw__toe')!;
    const [press] = toe.getAnimations();
    expect((press!.effect as KeyframeEffect).getKeyframes().slice(0, 3).map(({ easing }) => easing)).toEqual([easeOf(toe, 'lift'), easeOf(toe, 'press'), easeOf(toe, 'settle')]);
  });

  it('sıradaki parmak kesik kenarla bekler, adı kalın yazar', async () => {
    const { container, update } = await render(<PawProgress skills={{ reading: true, listening: true }} current="writing" showLabels />);
    const next = () => [...container.querySelectorAll('.tg-paw__toe')].map((toe) => toe.hasAttribute('data-next'));
    expect(next()).toEqual([false, false, false, true]);
    expect(getComputedStyle(container.querySelector('.tg-paw__toe[data-next] > :first-child')!).strokeDasharray).not.toBe('none');
    const weight = (text: string) => Number(getComputedStyle([...container.querySelectorAll('.tg-paw-progress__label')].find((label) => label.textContent === text)!).fontWeight);
    expect(weight('Writing')).toBeGreaterThan(weight('Reading'));
    expect(weight('Speaking')).toBe(weight('Reading'));
    await expectNoAxeProblems(container);
    // Dolan parmak artık sıradaki değildir.
    await update(<PawProgress skills={{ reading: true, listening: true, writing: true }} current="writing" showLabels />);
    expect(next()).toEqual([false, false, false, false]);
  });

  it.each(['light', 'dark'] as const)('%s temada bekleyen becerinin ikonu yazısıyla aynı renktedir', async (theme) => {
    const { container } = await render(<PawProgress skills={{ reading: true }} current="listening" showLabels />, { theme });
    const icons = [...container.querySelectorAll<SVGElement>('.tg-icon')];
    expect(icons).toHaveLength(4);
    for (const icon of icons.slice(1)) expect(getComputedStyle(icon).color).toBe(getComputedStyle(icon.parentElement!).color);
  });

  it.skipIf(!canForceColors)('yüksek karşıtlıkta dolu parmak doludur, boş parmak yalnızca çizgidir', () =>
    withForcedColors(async () => {
      const { container } = await render(<PawProgress skills={{ reading: true }} />);
      const [done, waiting] = container.querySelectorAll('.tg-paw__toe');
      const paint = (toe: Element, part: string) => getComputedStyle(toe.querySelector(part)!);
      expect(paint(done!, '.tg-paw__full').opacity).toBe('1');
      expect(paint(done!, '.tg-paw__full').fill).toBe(getComputedStyle(container.querySelector('.tg-paw')!).color);
      expect(paint(waiting!, ':first-child').fill).toBe('none');
      expect(paint(waiting!, ':first-child').stroke).not.toBe('none');
      expect(paint(waiting!, '.tg-paw__full').opacity).toBe('0');
    }));
});
