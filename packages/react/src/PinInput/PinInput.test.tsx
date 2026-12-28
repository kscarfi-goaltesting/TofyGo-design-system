import { getTokens } from '@ds/tokens/native';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { PinInput } from './PinInput.tsx';

const cells = (container: Element) => [...container.querySelectorAll('.ds-pin-input__cell')].map((cell) => cell.textContent);

describe('PinInput', () => {
  it('tek bir alandır, kaç karakter istediğini söyler', async () => {
    const { getByRole, container } = await render(<PinInput label="Class code" description="Your teacher has it." length={6} status="not-yet" message="Not yet. Look once more." />);
    expect(container.querySelectorAll('input')).toHaveLength(1);
    await expect.element(getByRole('textbox', { name: 'Class code' })).toHaveAccessibleDescription('Your teacher has it. Not yet. Look once more. 6 digits');
    await expectNoAxeProblems(container);
  });

  it('yapıştırılan kod ayıklanır, dolunca bir kez haber verir', async () => {
    const [onChange, onComplete] = [vi.fn(), vi.fn()];
    const { getByRole, container } = await render(<PinInput label="Class code" length={6} onChange={onChange} onComplete={onComplete} />);
    await userEvent.fill(getByRole('textbox'), '12-34 56');
    expect(cells(container)).toEqual(['1', '2', '3', '4', '5', '6']);
    await userEvent.type(getByRole('textbox'), '7');
    expect(onChange.mock.calls).toEqual([['123456']]);
    expect(onComplete.mock.calls).toEqual([['123456']]);
  });

  it('harfler büyür, Türkçe ı da I olur', async () => {
    const { getByRole, container } = await render(<PinInput label="Class code" kind="letters" />, { locale: 'tr' });
    await userEvent.type(getByRole('textbox'), 'bı7?');
    expect(cells(container)).toEqual(['B', 'I', '7', '']);
  });

  it('imleç ortaya gitmez: yazı sona eklenir, silme sondan başlar', async () => {
    const { getByRole, container } = await render(<PinInput label="Class code" />);
    await userEvent.type(getByRole('textbox'), '12');
    await userEvent.keyboard('{ArrowLeft}{Home}3');
    expect(cells(container)).toEqual(['1', '2', '3', '']);
    await userEvent.keyboard('{Home}{Backspace}');
    expect(cells(container)).toEqual(['1', '2', '', '']);
  });

  it('dolu kutuya dokununca imleç araya girmez: yazı sona eklenir', async () => {
    const { container } = await render(<PinInput label="Class code" defaultValue="24" />);
    await userEvent.click(container.querySelector('input')!, { position: { x: 12, y: 24 } });
    await userEvent.keyboard('9');
    expect(cells(container)).toEqual(['2', '4', '9', '']);
  });

  it('gizli kod yazıda görünmez', async () => {
    const { container } = await render(<PinInput label="Parent code" secret defaultValue="24" />, { audience: 'adult' });
    expect(container.textContent).not.toMatch(/24/);
    expect(container.querySelectorAll('.ds-pin-input__dot')).toHaveLength(2);
    expect(container.querySelector('input')).toHaveAttribute('type', 'password');
  });

  it('mesajla gelen kod yalnızca yetişkine önerilir', async () => {
    const { container, update } = await render(<PinInput label="Code" />, { audience: 'adult' });
    expect(container.querySelector('input')).toHaveAttribute('autocomplete', 'one-time-code');
    await update(<PinInput label="Code" kind="letters" />);
    expect(container.querySelector('input')).toHaveAttribute('autocomplete', 'off');
  });

  it('dar kapta kutular birlikte daralır', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 240 }}>
        <PinInput label="Class code" length={6} size="xl" />
      </div>,
    );
    const widths = [...container.querySelectorAll('.ds-pin-input__cell')].map((cell) => Math.round(cell.getBoundingClientRect().width));
    expect(new Set(widths).size).toBe(1);
    expect(container.querySelector('.ds-pin-input')!.getBoundingClientRect().width).toBeLessThanOrEqual(240);
  });

  it('sayfa alana kayınca odak halkası kesilmez', async () => {
    const { getByRole } = await render(<PinInput label="Class code" />);
    const { offset, lineWidth } = getTokens();
    const { scrollMarginBlockStart, scrollMarginBlockEnd } = getComputedStyle(getByRole('textbox').element());
    expect([scrollMarginBlockStart, scrollMarginBlockEnd].map(parseFloat)).toEqual([offset.focus + lineWidth.focus, offset.focus + lineWidth.focus]);
  });
});
