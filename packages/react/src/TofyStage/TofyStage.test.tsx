import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { TofyStage } from './TofyStage.tsx';

describe('TofyStage', () => {
  it('hareket oynar, sesi tam yerinde ister, bitince haber verir', async () => {
    const onEnd = vi.fn();
    const { container, onSound } = await render(<TofyStage motion="stamp" onEnd={onEnd} />);
    await expect.poll(() => container.querySelector('[data-playing] svg')).not.toBeNull();
    await expect.poll(() => onEnd.mock.calls, { timeout: 5000 }).toEqual([['stamp']]);
    expect(onSound).toHaveBeenCalledExactlyOnceWith('stamp');
  });

  it('azaltılmış harekette oynamaz ama uygulamayı bekletmez', async () => {
    const onEnd = vi.fn();
    const { container, onSound } = await render(<TofyStage motion="jump" onEnd={onEnd} />, { motion: 'reduce' });
    await expect.poll(() => onEnd.mock.calls).toEqual([['jump']]);
    expect(container.querySelector('[data-playing]')).toBeNull();
    expect(onSound).not.toHaveBeenCalled();
    await expect.poll(() => container.querySelector('.tg-tofy-stage__still svg')).not.toBeNull();
  });

  it('dokunuş hareketi keser, sıradaki iş beklemez', async () => {
    const onEnd = vi.fn();
    const { container } = await render(<TofyStage motion="high-five" onEnd={onEnd} />);
    await expect.poll(() => container.querySelector('[data-playing]')).not.toBeNull();
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => onEnd.mock.calls, { timeout: 400 }).toEqual([['high-five']]);
  });

  it('Tofy’ye dokununca selam verir', async () => {
    const { container, getByRole } = await render(<TofyStage motion="breathe" interactive />);
    await getByRole('button', { name: 'Say hi to Tofy' }).click();
    await expect.poll(() => container.querySelector('.tg-tofy-stage')!.getAttribute('data-motion-name')).toBe('hello');
    await expectNoAxeProblems(container);
  });

  it('ekranda aynı anda tek Tofy oynar', async () => {
    const { container } = await render(
      <>
        <TofyStage motion="listen" testID="first" />
        <TofyStage motion="speak" testID="second" />
      </>,
    );
    await expect.poll(() => container.querySelectorAll('[data-playing]').length).toBe(1);
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(container.querySelectorAll('[data-playing]').length).toBe(1);
  });

  it('anlatımı vardır; süs olunca okuyucu atlar', async () => {
    const { container, getByRole, update } = await render(<TofyStage motion="rest" paused />);
    await expect.element(getByRole('img')).toHaveAccessibleName();
    await update(<TofyStage motion="rest" paused alt="" />);
    expect(container.querySelector('.tg-tofy-stage')!.getAttribute('aria-hidden')).toBe('true');
  });
});
