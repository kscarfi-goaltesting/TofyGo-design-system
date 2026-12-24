import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ProcessFrames, type ProcessFramesProps } from './ProcessFrames.tsx';

const frame = (id: string) => ({ id, source: '', alt: `picture ${id}` });
const answer = ['a', 'b', 'c', 'd'];
const props = (order: string, extra: Partial<ProcessFramesProps> = {}): ProcessFramesProps => ({ label: 'How it grows', frames: [...order].map(frame), answer, ...extra });
const sorted = (container: Element) => [...container.querySelectorAll('li:not([aria-hidden])')].map((item) => /picture (\w)/.exec(item.textContent)![1]).join('');
const drag = async (grip: Element, dx: number, dy: number, end: 'pointerup' | 'pointercancel' | null = 'pointerup') => {
  const box = grip.getBoundingClientRect();
  const at = (type: string, x: number, y: number) => new PointerEvent(type, { bubbles: true, button: 0, clientX: box.left + 10 + x, clientY: box.top + 10 + y });
  grip.dispatchEvent(at('pointerdown', 0, 0));
  for (const part of [0.1, 0.5, 1, 1]) {
    window.dispatchEvent(at('pointermove', dx * part, dy * part));
    await new Promise(requestAnimationFrame);
  }
  if (end) window.dispatchEvent(at(end, dx, dy));
  await new Promise(requestAnimationFrame);
};

describe('ProcessFrames', () => {
  it('okunan süreçte adımlar sıralı bir listedir ve numarası görünür', async () => {
    const { getByRole, getByText, container } = await render(<ProcessFrames label="How it grows" frames={[{ ...frame('a'), caption: 'It rains.' }, { ...frame('b'), caption: 'It grows.' }]} />);
    await expect.element(getByRole('list', { name: 'How it grows' })).toBeVisible();
    await expect.element(getByText('2', { exact: true })).toBeVisible();
    expect(container.querySelector('li')!.textContent).toContain('Step 1. ');
    expect(container.querySelector('button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('sıralamada numara görünmez, kare butonla taşınır ve yeni yeri duyurulur', async () => {
    const onOrder = vi.fn();
    const { getByRole, container } = await render(<ProcessFrames {...props('bacd', { onOrder })} />);
    expect(container.querySelector('.tg-process-frames__number')).toBeNull();
    await expectNoAxeProblems(container);
    await userEvent.click(getByRole('button', { name: 'Move later: picture b' }));
    expect(sorted(container)).toBe('abcd');
    expect(onOrder.mock.calls).toEqual([[answer]]);
    await expect.element(getByRole('status')).toHaveTextContent('Place 2 of 4: picture b');
  });

  it('klavyeyle taşınca odak aynı butonda kalır, uçta buton iş yapmaz', async () => {
    const onOrder = vi.fn();
    const { getByRole, container } = await render(<ProcessFrames {...props('abcd', { onOrder })} />);
    const later = getByRole('button', { name: 'Move later: picture a' });
    (later.element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    await expect.element(later).toHaveFocus();
    await userEvent.keyboard('{Enter} ');
    await expect.element(later).toHaveFocus();
    expect(sorted(container)).toBe('bcda');
    await expect.element(later).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Enter}');
    expect(onOrder).toHaveBeenCalledTimes(3);
  });

  it('denetlenince yerinde olan kare kilitlenir, öbürü onun üstünden atlar', async () => {
    const onOrder = vi.fn();
    const screen = await render(<ProcessFrames {...props('cbad', { onOrder })} />);
    await screen.update(<ProcessFrames {...props('cbad', { onOrder, checked: true })} />);
    const status = () => [...screen.container.querySelectorAll('.tg-process-frames__card')].map((card) => card.getAttribute('data-status'));
    expect(status()).toEqual(['not-yet', 'correct', 'not-yet', 'correct']);
    expect(screen.container.querySelectorAll('button')).toHaveLength(4);
    await expectNoAxeProblems(screen.container);
    await userEvent.click(screen.getByRole('button', { name: 'Move later: picture c' }));
    expect(onOrder).toHaveBeenCalledWith(answer);
    expect(status()).toEqual([null, 'correct', null, 'correct']);
    // Uygulama denetimi kapatıp yeniden ister.
    await screen.update(<ProcessFrames {...props('cbad', { onOrder, checked: false })} />);
    await screen.update(<ProcessFrames {...props('cbad', { onOrder, checked: true })} />);
    expect(status()).toEqual(['correct', 'correct', 'correct', 'correct']);
    expect(screen.container.querySelector('[data-done]')).not.toBeNull();
    expect(screen.container.querySelector('button')).toBeNull();
  });

  it('görselden sürüklenir, bir kez haber verir', async () => {
    const onOrder = vi.fn();
    const { container } = await render(
      <div style={{ width: 340 }}>
        <ProcessFrames {...props('bacd', { onOrder })} />
      </div>,
    );
    const [first, second] = [...container.querySelectorAll('li')];
    const step = second!.offsetTop - first!.offsetTop;
    await drag(container.querySelector('.tg-process-frames__grip')!, 0, step * 2);
    expect(sorted(container)).toBe('acbd');
    expect(onOrder.mock.calls).toEqual([[['a', 'c', 'b', 'd']]]);
    expect(container.querySelector('[data-held], .tg-process-frames__slot')).toBeNull();
  });

  it('vazgeçilen sürükleme eski sıraya döner', async () => {
    const onOrder = vi.fn();
    const { container } = await render(<ProcessFrames {...props('bacd', { onOrder })} />);
    const [first, second] = [...container.querySelectorAll('li')];
    await drag(container.querySelector('.tg-process-frames__grip')!, second!.offsetLeft - first!.offsetLeft, second!.offsetTop - first!.offsetTop, null);
    expect(sorted(container)).toBe('abcd');
    await userEvent.keyboard('{Escape}');
    expect(sorted(container)).toBe('bacd');
    expect(onOrder).not.toHaveBeenCalled();
  });

  it('dar kapta alt alta, geniş kapta yan yana dizilir', async () => {
    const at = (width: number) => (
      <div style={{ width }}>
        <ProcessFrames {...props('abcd')} />
      </div>
    );
    const { container, update } = await render(at(340));
    const tops = () => new Set([...container.querySelectorAll('li')].map((item) => item.offsetTop)).size;
    expect(tops()).toBe(4);
    await update(at(680));
    expect(tops()).toBe(1);
  });
});
