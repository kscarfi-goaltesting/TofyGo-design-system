import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { timePickerSizes } from '@ds/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { TimePicker } from './TimePicker.tsx';

const adult = { audience: 'adult' } as const;

describe('TimePicker', () => {
  beforeEach(() => page.viewport(1024, 900));
  afterEach(() => page.viewport(390, 800));

  it.each([
    ['1830', '18:30'],
    ['9', '09:00'],
    ['18.45', '18:45'],
  ])('"%s" yazısını %s diye okur', async (typed, time) => {
    const onChange = vi.fn();
    const { getByLabelText } = await render(<TimePicker label="Reminder" onChange={onChange} />, adult);
    const input = getByLabelText('Reminder', { exact: true });
    await userEvent.fill(input, typed);
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith(time);
    await expect.element(input).toHaveValue(time);
  });

  it('okunamayan ve sınırın dışındaki saat ne yapılacağını söyler', async () => {
    const { getByLabelText } = await render(<TimePicker label="Reminder" min="08:00" max="21:00" />, adult);
    const input = getByLabelText('Reminder', { exact: true });
    for (const [typed, said] of [
      ['25:10', 'Enter the time as 18:30.'],
      ['06:30', 'Choose 08:00 or later.'],
      ['22:00', 'Choose 21:00 or earlier.'],
    ] as const) {
      await userEvent.fill(input, typed);
      await userEvent.keyboard('{Enter}');
      await expect.element(input).toHaveAccessibleDescription(said);
    }
  });

  it('liste seçili saati ortada açar, oklarla gezilir, Enter seçip kapatır', async () => {
    const onChange = vi.fn();
    const { getByRole, play } = await render(<TimePicker label="Reminder" defaultValue="18:30" onChange={onChange} />, adult);
    const button = getByRole('button', { name: 'Open the list of times: Reminder' });
    (button.element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    const selected = page.getByRole('option', { selected: true });
    await expect.element(selected).toHaveFocus();
    const list = page.getByRole('listbox', { name: 'Reminder' }).element();
    const row = selected.element() as HTMLElement;
    expect(Math.abs(row.offsetTop + row.offsetHeight / 2 - list.scrollTop - list.clientHeight / 2)).toBeLessThanOrEqual(row.offsetHeight / 2);
    // Üst kenarda satır tamdır, alttaki yarım kalır: listenin devam ettiği görünür.
    expect(list.scrollTop % row.offsetHeight).toBe(0);
    expect((list.clientHeight / row.offsetHeight) % 1).toBeCloseTo(0.5);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('19:00');
    expect(play).toHaveBeenLastCalledWith('select');
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
    await expect.element(button).toHaveFocus();
  });

  it('seçili saate yeniden basmak listeyi kapatır, değeri bozmaz', async () => {
    const onChange = vi.fn();
    const { getByRole, getByLabelText } = await render(<TimePicker label="Reminder" defaultValue="18:30" onChange={onChange} />, adult);
    await userEvent.click(getByRole('button', { name: 'Open the list of times: Reminder' }));
    await userEvent.click(page.getByRole('option', { name: '18:30' }));
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
    await expect.element(getByLabelText('Reminder', { exact: true })).toHaveValue('18:30');
  });

  it('dar pencerede alttan gelir, aralık ve sınır listeye uyar, erişilebilirlik sorunu yoktur', async () => {
    await page.viewport(390, 800);
    const { getByRole } = await render(<TimePicker label="Reminder" step={60} min="08:00" max="11:00" optional defaultValue="09:00" />, adult);
    await userEvent.click(getByRole('button', { name: 'Open the list of times: Reminder' }));
    const dialog = page.getByRole('dialog', { name: 'Reminder' });
    await expect.element(dialog).toHaveAttribute('data-form', 'sheet');
    expect(page.getByRole('option').elements().map((row) => row.textContent)).toEqual(['08:00', '09:00', '10:00', '11:00']);
    await expect.poll(() => dialog.element().getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(document.body);
    await userEvent.click(page.getByRole('button', { name: 'Clear the time' }));
    await expect.element(dialog).not.toBeInTheDocument();
  });

  it('kapalıyken liste açılmaz', async () => {
    const { getByRole } = await render(<TimePicker label="Reminder" disabled />, adult);
    await userEvent.click(getByRole('button', { name: 'Open the list of times: Reminder' }), { force: true });
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
  });

  it.each(timePickerSizes.map((size, index) => [size, [32, 40, 48, 56][index]!] as const))('%s boyu %i px’tir', async (size, height) => {
    const { container } = await render(<TimePicker label="Reminder" size={size} />, adult);
    expect(container.querySelector('.ds-field__box')!.getBoundingClientRect().height).toBe(height);
  });

  it('okunamayan ve sınır dışı değer formu durdurur; tarayıcı alanın altındaki cümleyi söyler', async () => {
    const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
    const { getByLabelText, getByRole } = await render(
      <form ref={(form) => form?.addEventListener('submit', onSubmit)}>
        <TimePicker label="Reminder" name="when" min="08:00" />
        <Button submit>Save</Button>
      </form>,
      adult,
    );
    const input = getByLabelText('Reminder', { exact: true });
    const control = input.element() as HTMLInputElement;
    for (const wrong of ['99:99', '06:00']) {
      await userEvent.fill(input, wrong);
      await userEvent.keyboard('{Enter}');
      await userEvent.click(getByRole('button', { name: 'Save' }));
      expect(onSubmit).not.toHaveBeenCalled();
      await expect.poll(() => document.querySelector('.ds-field__foot')!.textContent).toContain(control.validationMessage);
      expect(control.validationMessage).not.toBe('');
    }
    await userEvent.fill(input, '18:30');
    // Cümle kalkarken altındaki buton yukarı kayar; ona, yerine oturunca basılır.
    await expect.poll(() => document.querySelector('.ds-field__said')).toBeNull();
    await expect.poll(() => document.getAnimations().length).toBe(0);
    await userEvent.click(getByRole('button', { name: 'Save' }));
    expect(control.validationMessage).toBe('');
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});
