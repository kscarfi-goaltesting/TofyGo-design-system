import { userEvent } from 'vitest/browser';
import { pawProgressSizes, resetWarnings, type PawSkillSet } from '@tofygo/core';
import { describe, expect, it, vi } from 'vitest';
import { easeOf } from '../../test/ease.ts';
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
});
