import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { RangeSlider } from './RangeSlider.tsx';

const lane = () => document.querySelector<HTMLElement>('.ds-slider__lane')!;
const pointer = (type: string, x: number, pointerType = 'touch') =>
  lane().dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 7, pointerType, button: type === 'pointermove' ? -1 : 0, clientX: x, clientY: lane().getBoundingClientRect().top + 10 }));

describe('RangeSlider', () => {
  it('iki topuz ayrı adla okunur, aralık yazıyla görünür', async () => {
    const { getByRole, getByText, container } = await render(<RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 12]} />);
    await expect.element(getByRole('group', { name: 'Ages' })).toBeVisible();
    await expect.element(getByRole('slider', { name: 'From' })).toHaveAttribute('aria-valuetext', '9');
    await expect.element(getByRole('slider', { name: 'To' })).toHaveAttribute('aria-valuetext', '12');
    await expect.element(getByText('9 to 12')).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('topuzlar birbirini geçmez', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 11]} onChange={onChange} />);
    await userEvent.tab();
    await userEvent.keyboard('{End}');
    await expect.element(getByRole('slider', { name: 'From' })).toHaveAttribute('aria-valuetext', '11');
    await userEvent.tab();
    await userEvent.keyboard('{Home}');
    await expect.element(getByRole('slider', { name: 'To' })).toHaveAttribute('aria-valuetext', '11');
    expect(onChange.mock.calls).toEqual([[[11, 11]]]);
  });

  it('basılan yere yakın olan gider', async () => {
    const onChangeEnd = vi.fn();
    await render(<RangeSlider label="Minutes" defaultValue={[20, 60]} onChangeEnd={onChangeEnd} />);
    const { width, height } = lane().getBoundingClientRect();
    await userEvent.click(lane(), { position: { x: width - 8, y: height / 2 } });
    expect(onChangeEnd.mock.calls).toEqual([[[20, 100]]]);
    await userEvent.click(lane(), { position: { x: 8, y: height / 2 } });
    expect(onChangeEnd).toHaveBeenLastCalledWith([0, 100]);
  });

  it('uçta üst üste duran topuzlardan çekilen yöndeki gider', async () => {
    vi.spyOn(Element.prototype, 'setPointerCapture').mockImplementation(() => {});
    const onChangeEnd = vi.fn();
    await render(<RangeSlider label="Minutes" defaultValue={[100, 100]} onChangeEnd={onChangeEnd} />);
    const { right, width } = lane().getBoundingClientRect();
    pointer('pointerdown', right - 14);
    pointer('pointermove', right - 14 - (width - 28) / 2);
    pointer('pointerup', right - 14 - (width - 28) / 2);
    expect(onChangeEnd.mock.calls).toEqual([[[50, 100]]]);
  });

  it('dolu kısım iki topuzun ortası arasındadır, öncesine renk sızmaz; odak halkası farede çıkmaz, tuşa basınca çıkar', async () => {
    vi.spyOn(Element.prototype, 'setPointerCapture').mockImplementation(() => {});
    await render(<RangeSlider label="Minutes" defaultValue={[20, 60]} />, { motion: 'reduce' });
    const box = (name: string) => document.querySelector(`.ds-slider__${name}`)!.getBoundingClientRect();
    const middles = () => [...document.querySelectorAll('.ds-slider__thumb')].map((thumb) => thumb.getBoundingClientRect()).map(({ left, width }) => left + width / 2);
    const [from, to] = middles();
    expect(box('window').left).toBeCloseTo(from!, 0);
    expect(box('fill').right).toBeCloseTo(to!, 0);
    expect(getComputedStyle(document.querySelector('.ds-slider__window')!).overflow).toBe('hidden');
    pointer('pointerdown', to!, 'mouse');
    const [, held] = document.querySelectorAll('.ds-slider__input');
    expect(document.activeElement).toBe(held);
    const ring = () => getComputedStyle(document.querySelectorAll('.ds-slider__thumb')[1]!).outlineStyle;
    expect(ring()).toBe('none');
    pointer('pointerup', to!, 'mouse');
    await userEvent.keyboard('{ArrowRight}');
    expect(ring()).toBe('solid');
    pointer('pointerdown', to!, 'mouse');
    expect(ring()).toBe('none');
    pointer('pointerup', to!, 'mouse');
  });

  it.each(['light', 'dark'] as const)('kapalıyken seçilen kısım şeritten ayrılır, topuz soluklaşır (%s)', async (theme) => {
    const colors = (name: string) => getComputedStyle(document.querySelector(`.ds-slider__${name}`)!).backgroundColor;
    const { update } = await render(<RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 12]} />, { theme });
    const open = colors('thumb');
    await update(<RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 12]} disabled />);
    expect(colors('fill')).not.toBe(colors('track'));
    if (theme === 'dark') expect(colors('thumb')).not.toBe(open);
  });
});
