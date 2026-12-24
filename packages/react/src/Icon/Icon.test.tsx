import { iconSizes } from '@tofygo/core';
import { StarIcon } from '@tofygo/icons';
import { describe, expect, it } from 'vitest';
import { cdp } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Icon } from './Icon.tsx';

const running = (container: Element) => container.querySelector('svg')!.getAnimations({ subtree: true });

describe('Icon', () => {
  it('adı yoksa süstür, varsa resimdir', async () => {
    const { container, getByRole } = await render(
      <>
        <Icon icon={StarIcon} />
        <Icon icon={StarIcon} label="Favourite" />
      </>,
    );
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(1);
    await expect.element(getByRole('img', { name: 'Favourite' })).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('boylar 24, 32 ve 48 px', async () => {
    const { getByTestId } = await render(iconSizes.map((size) => <Icon key={size} icon={StarIcon} size={size} testID={size} />));
    expect(iconSizes.map((size) => getByTestId(size).element().getBoundingClientRect().width)).toEqual([24, 32, 48]);
  });

  it('`playKey` değişince hareketini bir kez oynar, ilk çizimde oynamaz', async () => {
    const { container, update } = await render(<Icon icon={StarIcon} playKey={1} />);
    expect(running(container)).toHaveLength(0);
    await update(<Icon icon={StarIcon} playKey={2} />);
    const animations = running(container);
    expect(animations.length).toBeGreaterThan(0);
    expect(animations.every((animation) => animation.effect!.getTiming().iterations === 1)).toBe(true);
    await expect.poll(() => running(container)).toHaveLength(0);
  });

  it('`playing` sürerken tekrar eder, durunca son hâline döner', async () => {
    const { container, update } = await render(<Icon icon={StarIcon} playing />);
    const animations = running(container);
    expect(animations.every((animation) => animation.effect!.getTiming().iterations === Infinity)).toBe(true);
    await update(<Icon icon={StarIcon} />);
    expect(running(container)).toHaveLength(0);
  });

  it('yalnızca yeri ve saydamlığı canlanır, azaltılmış harekette kıpırdamaz', async () => {
    const moving = await render(<Icon icon={StarIcon} playing />);
    const known = new Set(['offset', 'computedOffset', 'easing', 'composite', 'transform', 'transformOrigin', 'opacity']);
    const used = running(moving.container).flatMap((animation) => (animation.effect as KeyframeEffect).getKeyframes().flatMap(Object.keys));
    expect(used.filter((name) => !known.has(name))).toEqual([]);
    const still = await render(<Icon icon={StarIcon} playing />, { motion: 'reduce' });
    expect(running(still.container)).toHaveLength(0);
  });

  it('sistemin yüksek karşıtlık renklerinde yanındaki yazının rengini alır', async () => {
    const forced = (value: string) => cdp().send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value }] });
    await forced('active');
    try {
      const { container } = await render(
        <button type="button">
          Save <Icon icon={StarIcon} tone="correct" />
          <Icon icon={StarIcon} tone="ink" />
        </button>,
      );
      const color = getComputedStyle(container.querySelector('button')!).color;
      expect([...container.querySelectorAll('svg')].map((icon) => getComputedStyle(icon).color)).toEqual([color, color]);
    } finally {
      await forced('none');
    }
  });
});
