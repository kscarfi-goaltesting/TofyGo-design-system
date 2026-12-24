import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { NumberInput } from './NumberInput.tsx';

const adult = { audience: 'adult' } as const;

describe('NumberInput', () => {
  it('sayıyı, sınırlarını ve birimini söyler', async () => {
    const { getByRole, container } = await render(<NumberInput label="Daily time" description="On school days." defaultValue={20} min={5} max={60} step={5} unit="minutes" />, adult);
    const input = getByRole('spinbutton', { name: 'Daily time' });
    await expect.element(input).toHaveValue('20');
    await expect.element(input).toHaveAttribute('aria-valuetext', '20 minutes');
    await expect.element(input).toHaveAttribute('aria-valuemin', '5');
    await expect.element(input).toHaveAttribute('aria-valuemax', '60');
    await expectNoAxeProblems(container);
  });

  it('butonlar adım adım değiştirir, sınırda durur ve yeni değeri söyler', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<NumberInput label="Daily time" defaultValue={50} min={5} max={60} step={5} unit="minutes" onChange={onChange} />, adult);
    const more = getByRole('button', { name: 'Increase: Daily time' });
    await userEvent.click(more);
    await userEvent.click(more);
    await expect.element(more).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(more, { force: true });
    expect(onChange.mock.calls).toEqual([[55], [60]]);
    await expect.element(getByRole('status')).toHaveTextContent('60 minutes');
  });

  it('klavyede ok tuşları değiştirir, Tab butonlara uğramaz', async () => {
    const { getByRole } = await render(<NumberInput label="Daily time" defaultValue={20} step={5} />, adult);
    await userEvent.tab();
    await expect.element(getByRole('spinbutton')).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{ArrowDown}');
    await expect.element(getByRole('spinbutton')).toHaveValue('25');
    await userEvent.tab();
    expect(document.activeElement?.closest('.tg-field')).toBeNull();
  });

  it('yazarken karışmaz, çıkınca sınıra çeker ve nedenini yazar', async () => {
    const onChange = vi.fn();
    const { getByRole, getByText } = await render(<NumberInput label="Daily time" defaultValue={20} min={5} max={60} onChange={onChange} />, adult);
    const input = getByRole('spinbutton');
    await userEvent.fill(input, '500');
    await expect.element(input).toHaveValue('500');
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.tab();
    await expect.element(input).toHaveValue('60');
    await expect.element(getByText('Between 5 and 60')).toBeVisible();
    expect(onChange).toHaveBeenCalledExactlyOnceWith(60);
  });

  it('boşaltılınca `null` gelir, Türkçede virgül okunur', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<NumberInput label="Süre" defaultValue={1.5} step={0.5} onChange={onChange} />, { audience: 'adult', locale: 'tr' });
    const input = getByRole('spinbutton');
    await expect.element(input).toHaveValue('1,5');
    await userEvent.fill(input, '2,5');
    await userEvent.keyboard('{Enter}');
    await userEvent.fill(input, '');
    await userEvent.keyboard('{Enter}');
    expect(onChange.mock.calls).toEqual([[2.5], [null]]);
  });

  it('birim sayının hemen yanında durur, tek hanede de', async () => {
    const { container } = await render(
      <>
        <NumberInput label="One" defaultValue={5} unit="minutes" />
        <NumberInput label="Three" defaultValue={120} unit="minutes" />
      </>,
      adult,
    );
    const [one, three] = [...container.querySelectorAll('.tg-number-input__value')].map((value) => {
      const [number, unit] = [...value.children].map((node) => node.getBoundingClientRect());
      return { digits: number!.width, gap: unit!.left - number!.right };
    });
    expect(one!.gap).toBeCloseTo(three!.gap, 1);
    expect(three!.digits / one!.digits).toBeGreaterThan(2.4);
  });

  it('salt okunurken değişmez', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<NumberInput label="Daily time" defaultValue={20} readOnly onChange={onChange} />, adult);
    await userEvent.click(getByRole('spinbutton'));
    await userEvent.keyboard('{ArrowUp}');
    await userEvent.click(getByRole('button', { name: 'Increase: Daily time' }), { force: true });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('düzeltilen sayının cümlesi, basılan butonu parmağın altından kaçırmaz', async () => {
    const onSave = vi.fn();
    const { getByRole, getByText } = await render(
      <>
        <NumberInput label="Daily time" min={5} max={60} />
        <button onClick={onSave}>Save</button>
      </>,
      adult,
    );
    await userEvent.fill(getByRole('spinbutton'), '500');
    await userEvent.click(getByRole('button', { name: 'Save' }));
    await expect.element(getByText('Between 5 and 60')).toBeVisible();
    expect(onSave).toHaveBeenCalledOnce();
  });

  it('form sayıyı her dilde aynı biçimde alır; zorunlu alan boşken gönderilmez', async () => {
    const { container, getByRole } = await render(
      <form>
        <NumberInput label="Weight" name="weight" defaultValue={2.5} step={0.5} required />
      </form>,
      { ...adult, locale: 'tr' },
    );
    const form = container.querySelector('form')!;
    const input = getByRole('spinbutton');
    await expect.element(input).toHaveValue('2,5');
    expect(new FormData(form).getAll('weight')).toEqual(['2.5']);
    await userEvent.fill(input, '');
    await userEvent.tab();
    expect(new FormData(form).getAll('weight')).toEqual(['']);
    expect(form.checkValidity()).toBe(false);
  });
});
