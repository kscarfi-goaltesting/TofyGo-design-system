import { getTokens } from '@ds/tokens/native';
import { describe, expect, it } from 'vitest';
import { curveSets, expectSameMotion, segmentFrames } from '../../test/ease.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Spinner } from './Spinner.tsx';

describe('Spinner', () => {
  it('ilk saniye boştur, sonra belirir ve duyurur', async () => {
    const { container, getByRole } = await render(<Spinner />);
    expect(getByRole('status').element().textContent).toBe('');
    expect(container.querySelector('svg')).toBeNull();
    await expect.poll(() => getByRole('status').element().textContent, { timeout: 2500 }).toBe('Loading');
    expect(container.querySelector('svg')).not.toBeNull();
    await expectNoAxeProblems(container);
  });

  it('bekleme bitince amblem birden değil solarak belirir', async () => {
    const { container } = await render(<Spinner />);
    const fades = () => container.getAnimations({ subtree: true }).filter((each) => (each as CSSAnimation).animationName === 'ds-fade');
    expect(fades()).toEqual([]);
    await expect.poll(() => fades().map(({ effect }) => (effect as KeyframeEffect).target?.classList[0]), { timeout: 2500, interval: 20 }).toEqual(['ds-emblem']);
  });

  it('yanında yazısı varsa okuyucu göstergeyi atlar', async () => {
    const { container, getByRole } = await render(<Spinner delayed={false} label="" />);
    expect(container.querySelector('.ds-spinner')!.getAttribute('aria-hidden')).toBe('true');
    await expect.element(getByRole('status')).not.toBeInTheDocument();
  });

  it('dört parça sırayla dolar; azaltılmış harekette dolu durur', async () => {
    const moving = await render(<Spinner delayed={false} />);
    const delays = [...moving.container.querySelectorAll('.ds-emblem__segment')].map((segment) => parseFloat(getComputedStyle(segment).animationDelay));
    expect(delays).toEqual([0, 0.48, 0.96, 1.44]);
    const still = await render(<Spinner delayed={false} />, { motion: 'reduce' });
    const segments = [...still.container.querySelectorAll('.ds-emblem__segment')];
    expect(segments.map((segment) => parseFloat(getComputedStyle(segment).animationDuration))).toEqual([0, 0, 0, 0]);
    expect(segments.map((segment) => getComputedStyle(segment.querySelector('.ds-emblem__full')!).opacity)).toEqual(['1', '1', '1', '1']);
  });

  it.each(curveSets)('parça %s kalkar, basar ve oturur, sonra durur; üç hareketi tek hareket gibi görünür', async (_, style) => {
    const { container } = await render(
      <div style={style}>
        <Spinner delayed={false} />
      </div>,
    );
    const segments = [...container.querySelectorAll('.ds-emblem__segment')];
    expect(segments).toHaveLength(4);
    const { motion, delay } = getTokens();
    const { duration } = motion.loading;
    // Son iki an: turun sonunda durur, ikinci turda yeniden basar.
    segments.forEach((segment, index) =>
      expectSameMotion(segment, segmentFrames(segment, duration), { duration, delay: index * delay.loadingSegment, iterations: Infinity }, [0, 60, 120, 160, 200, 270, 340, duration - 1, duration + 60]),
    );
  });
});
