import { useState } from 'react';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Slider } from './Slider.tsx';

const minutes = (value: number) => `${value} minutes`;
const lane = () => document.querySelector<HTMLElement>('.ds-slider__lane')!;
const centre = () => {
  const { left, width } = document.querySelector('.ds-slider__thumb')!.getBoundingClientRect();
  return left + width / 2;
};
/** Uydurma işaretçi tutulamaz; tarayıcının tutma işi gerçek dokunuşta denenir. */
const pointer = (type: string, x: number, kind = 'touch') => {
  const { top } = lane().getBoundingClientRect();
  lane().dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 7, pointerType: kind, button: type === 'pointermove' ? -1 : 0, clientX: x, clientY: top + 10 }));
};
/** İki rengin WCAG kontrastı. Renkler tarayıcının yazdığı `rgb()` biçimindedir. */
const contrastOf = (...colors: [string, string]) => {
  const light = colors.map((color) => {
    const [r, g, b] = color.match(/[\d.]+/g)!.map((part) => (Number(part) / 255 <= 0.04045 ? Number(part) / 255 / 12.92 : ((Number(part) / 255 + 0.055) / 1.055) ** 2.4)) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  });
  return (Math.max(...light) + 0.05) / (Math.min(...light) + 0.05);
};
const quiet = () => vi.spyOn(Element.prototype, 'setPointerCapture').mockImplementation(() => {});

describe('Slider', () => {
  it('gerçek bir kaydırıcıdır: adı, sınırları ve okunan değeri vardır', async () => {
    const { getByRole, getByText, container } = await render(<Slider label="Daily goal" min={5} max={30} step={5} defaultValue={10} formatValue={minutes} name="goal" />);
    const input = getByRole('slider', { name: 'Daily goal' });
    await expect.element(input).toHaveAttribute('aria-valuetext', '10 minutes');
    await expect.element(input).toHaveAttribute('max', '30');
    await expect.element(input).toHaveAttribute('name', 'goal');
    await expect.element(getByText('10 minutes')).toBeVisible();
    expect(container.querySelectorAll('.ds-slider__notch')).toHaveLength(6);
    await expectNoAxeProblems(container);
  });

  it('klavyeyle adım adım değişir, her adım hissedilir; iş tuş kalkınca bir kez bildirilir', async () => {
    const onChange = vi.fn();
    const onChangeEnd = vi.fn();
    const { getByRole, play } = await render(<Slider label="Daily goal" min={5} max={30} step={5} defaultValue={10} onChange={onChange} onChangeEnd={onChangeEnd} />);
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight>3/}');
    await userEvent.keyboard('{End}');
    await expect.element(getByRole('slider')).toHaveAttribute('aria-valuetext', '30');
    expect(onChange.mock.calls.map(([value]) => value)).toEqual([15, 20, 25, 30]);
    expect(onChangeEnd.mock.calls).toEqual([[25], [30]]);
    expect(play.mock.calls.flat()).toEqual(['step', 'step', 'step', 'select', 'step', 'select']);
  });

  it('şeride basınca topuz oraya gider', async () => {
    const onChangeEnd = vi.fn();
    const { getByRole } = await render(<Slider label="Volume" defaultValue={0} onChangeEnd={onChangeEnd} />);
    const { width, height } = lane().getBoundingClientRect();
    await userEvent.click(lane(), { position: { x: width / 2, y: height / 2 } });
    await expect.element(getByRole('slider')).toHaveAttribute('aria-valuetext', '50');
    expect(onChangeEnd.mock.calls).toEqual([[50]]);
    await expect.element(getByRole('slider')).toHaveFocus();
    await expect.poll(() => Math.abs(centre() - lane().getBoundingClientRect().left - width / 2)).toBeLessThan(2);
  });

  it('topuzdan tutunca sıçramaz, dokunuşu izler, bırakınca en yakın adıma oturur', async () => {
    quiet();
    const onChange = vi.fn();
    const onChangeEnd = vi.fn();
    await render(<Slider label="Daily goal" min={0} max={4} defaultValue={2} onChange={onChange} onChangeEnd={onChangeEnd} />);
    const from = centre();
    const step = (lane().offsetWidth - 28) / 4;
    pointer('pointerdown', from + 10);
    pointer('pointermove', from + 12);
    expect(onChange).not.toHaveBeenCalled();
    pointer('pointermove', from + 10 + step * 0.4);
    await expect.poll(() => centre() - from).toBeCloseTo(step * 0.4, 0);
    expect(onChange).not.toHaveBeenCalled();
    pointer('pointermove', from + 10 + step * 0.8);
    expect(onChange.mock.calls).toEqual([[3]]);
    pointer('pointerup', from + 10 + step * 0.8);
    await expect.poll(() => centre() - from).toBeCloseTo(step, 0);
    expect(onChangeEnd.mock.calls).toEqual([[3]]);
  });

  it('sayfayı kaydıran dokunuş değeri değiştirmez; yarıda kalan sürükleme geri döner', async () => {
    quiet();
    const onChange = vi.fn();
    const onChangeEnd = vi.fn();
    await render(<Slider label="Volume" defaultValue={50} onChange={onChange} onChangeEnd={onChangeEnd} />);
    const { left, width } = lane().getBoundingClientRect();
    pointer('pointerdown', left + width * 0.9);
    pointer('pointercancel', left + width * 0.9);
    expect(onChange).not.toHaveBeenCalled();
    pointer('pointerdown', left + width * 0.9);
    pointer('pointermove', left + width * 0.8);
    pointer('pointercancel', left + width * 0.8);
    expect(onChange).toHaveBeenLastCalledWith(50);
    expect(onChangeEnd).not.toHaveBeenCalled();
  });

  it('denetimli kullanımda ekran belirler, kapalıyken basılmaz', async () => {
    function Half() {
      const [value, setValue] = useState(20);
      return <Slider label="Volume" value={value} onChange={(next) => setValue(Math.min(next, 40))} />;
    }
    const { getByRole, update } = await render(<Half />);
    await userEvent.tab();
    await userEvent.keyboard('{End}');
    await expect.element(getByRole('slider')).toHaveAttribute('aria-valuetext', '40');
    await update(<Slider label="Volume" defaultValue={20} disabled />);
    await expect.element(getByRole('slider')).toBeDisabled();
    await userEvent.click(lane(), { force: true, position: { x: 200, y: 20 } });
    await expect.element(getByRole('slider')).toHaveAttribute('aria-valuetext', '20');
  });

  it('dolu kısımdaki adımlar her temada ve kontrastta görünür', async () => {
    for (const theme of ['light', 'dark'] as const) {
      for (const contrast of ['normal', 'high'] as const) {
        const { container, unmount } = await render(<Slider label="Daily goal" min={5} max={30} step={5} defaultValue={20} />, { theme, contrast });
        const [notch, fill] = ['.ds-slider__notch[data-full]', '.ds-slider__fill'].map((name) => getComputedStyle(container.querySelector(name)!).backgroundColor) as [string, string];
        expect(contrastOf(notch, fill), `${theme} ${contrast}`).toBeGreaterThanOrEqual(3);
        await unmount();
      }
    }
  });

  it('dokunma alanı her boyda en az 48 px, sayfa taşmaz', async () => {
    for (const size of ['sm', 'md', 'lg'] as const) {
      const { container, unmount } = await render(<Slider label="Volume" size={size} defaultValue={100} />);
      const before = getComputedStyle(lane(), '::before');
      expect(lane().offsetHeight - 2 * parseFloat(before.top)).toBeGreaterThanOrEqual(48);
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
      expect(container.querySelector<HTMLElement>('.ds-slider__input')!.offsetWidth).toBe(48);
      await unmount();
    }
  });
});
