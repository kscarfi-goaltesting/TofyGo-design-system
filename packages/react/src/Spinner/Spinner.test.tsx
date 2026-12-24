import { describe, expect, it } from 'vitest';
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

  it('yanında yazısı varsa okuyucu göstergeyi atlar', async () => {
    const { container, getByRole } = await render(<Spinner delayed={false} label="" />);
    expect(container.querySelector('.tg-spinner')!.getAttribute('aria-hidden')).toBe('true');
    await expect.element(getByRole('status')).not.toBeInTheDocument();
  });

  it('dört parmak sırayla dolar; azaltılmış harekette dolu durur', async () => {
    const moving = await render(<Spinner delayed={false} />);
    const delays = [...moving.container.querySelectorAll('.tg-paw__toe')].map((toe) => parseFloat(getComputedStyle(toe).animationDelay));
    expect(delays).toEqual([0, 0.48, 0.96, 1.44]);
    const still = await render(<Spinner delayed={false} />, { motion: 'reduce' });
    const toes = [...still.container.querySelectorAll('.tg-paw__toe')];
    expect(toes.map((toe) => parseFloat(getComputedStyle(toe).animationDuration))).toEqual([0, 0, 0, 0]);
    expect(toes.map((toe) => getComputedStyle(toe.querySelector('.tg-paw__full')!).opacity)).toEqual(['1', '1', '1', '1']);
  });
});
