import { page, userEvent } from 'vitest/browser';
import { createRef } from 'react';
import { controlSizes, resetWarnings } from '@ds/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Fieldset } from '../Fieldset/Fieldset.tsx';
import { Select, type SelectProps } from './Select.tsx';

const options = ['Ankara', 'Iğdır', 'Isparta', 'İstanbul', 'Işık', 'Sivas'].map((label) => ({ value: label, label }));
const select = (props: Partial<SelectProps> = {}) => <Select label="City" placeholder="Pick a city" options={options} {...props} />;
const row = (name: string) => page.getByRole('option', { name });
const settled = () => expect.poll(() => document.querySelector('.ds-overlay')?.getAnimations({ subtree: true }).length ?? 0).toBe(0);

describe('Select', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(() => page.viewport(414, 896));

  it('adı ve değeriyle okunur, dokununca liste açılır, seçince kapanır ve odak alana döner', async () => {
    const onChange = vi.fn();
    const { getByRole, play } = await render(select({ onChange }));
    const field = getByRole('button', { name: 'City Pick a city' });
    await expect.element(field).toHaveAttribute('aria-haspopup', 'listbox');
    await userEvent.click(field);
    expect(play).toHaveBeenLastCalledWith('tap');
    await expect.element(field).toHaveAttribute('aria-expanded', 'true');
    await expect.element(page.getByRole('listbox', { name: 'City' })).toBeVisible();
    await userEvent.click(row('Sivas'));
    expect(onChange).toHaveBeenCalledExactlyOnceWith('Sivas');
    expect(play).toHaveBeenLastCalledWith('select');
    await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
    await expect.element(getByRole('button', { name: 'City Sivas' })).toHaveFocus();
  });

  it('odak halkası klavyede çizilir, fareyle seçince çizilmez', async () => {
    const { container, getByRole } = await render(select());
    const ring = () => getComputedStyle(container.querySelector('.ds-field__box')!).outlineStyle;
    await userEvent.click(getByRole('button', { name: 'City Pick a city' }));
    await userEvent.click(row('Sivas'));
    await expect.element(getByRole('button', { name: 'City Sivas' })).toHaveFocus();
    expect(ring()).toBe('none');
    await userEvent.keyboard('{Enter}');
    await expect.element(row('Sivas')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect.element(getByRole('button', { name: 'City Sivas' })).toHaveFocus();
    expect(ring()).toBe('solid');
  });

  it('seçili satırdan açılır, ok tuşlarıyla gezilir, Enter seçer, Esc değiştirmeden kapatır', async () => {
    const onChange = vi.fn();
    await render(select({ defaultValue: 'Isparta', onChange }));
    await userEvent.keyboard('{Tab}{Enter}');
    await expect.element(row('Isparta')).toHaveFocus();
    await expect.element(row('Isparta')).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowDown}{Escape}');
    await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
    await expect.element(page.getByRole('button', { name: 'City Isparta' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(row('Isparta')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('İstanbul');
  });

  it('yazınca Türkçe harfi tanır: "ışık" Işık’ı, "is" İstanbul’u, "isi" Işık’ı bulur', async () => {
    await render(select());
    const typed = async (text: string, name: string) => {
      (page.getByRole('button').element() as HTMLElement).focus();
      await userEvent.keyboard('{Enter}');
      await expect.element(page.getByRole('listbox')).toBeVisible();
      // Test aracı Türkçe harfte tuş olayı üretmez; Türkçe klavyenin olayı elle verilir.
      for (const key of text) document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
      await expect.element(row(name)).toHaveFocus();
      await userEvent.keyboard('{Escape}');
      await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
      await new Promise((resolve) => setTimeout(resolve, 1050));
    };
    await typed('ışık', 'Işık');
    await typed('İstanbul', 'İstanbul');
    await typed('isi', 'Işık');
  });

  it('liste kapalıyken yazılan harf doğrudan seçer, tek boşluk listeyi açar', async () => {
    const onChange = vi.fn();
    await render(select({ onChange }));
    await userEvent.keyboard('{Tab}ist');
    expect(onChange).toHaveBeenLastCalledWith('İstanbul');
    await new Promise((resolve) => setTimeout(resolve, 1050));
    await userEvent.keyboard(' ');
    await expect.element(page.getByRole('listbox')).toBeVisible();
  });

  it('kapalı seçenek seçilmez', async () => {
    const onChange = vi.fn();
    await render(select({ onChange, options: [{ value: 'a', label: 'Ankara', disabled: true }, { value: 'i', label: 'Izmir' }] }));
    await userEvent.click(page.getByRole('button'));
    await expect.element(row('Ankara')).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(row('Ankara'), { force: true });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('dışarıdan yönetilen değer onaylanmadan değişmez', async () => {
    const { getByRole, update } = await render(select({ value: 'Ankara' }));
    await userEvent.click(getByRole('button'));
    await userEvent.click(row('Sivas'));
    await expect.element(getByRole('button', { name: 'City Ankara' })).toBeInTheDocument();
    await update(select({ value: 'Sivas' }));
    await expect.element(getByRole('button', { name: 'City Sivas' })).toBeInTheDocument();
  });

  it('dar pencerede liste alttan gelir ve başlığı görünür', async () => {
    await page.viewport(390, 760);
    const { getByRole } = await render(select());
    await userEvent.click(getByRole('button', { name: 'City Pick a city' }));
    await expect.element(page.getByRole('heading', { name: 'City' })).toBeVisible();
    await userEvent.click(page.getByRole('button', { name: 'Close', exact: true }));
    await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
  });

  it('uzun listede seçili satır görünür açılır', async () => {
    const many = Array.from({ length: 60 }, (_, index) => ({ value: `${index}`, label: `Word ${index}` }));
    await render(select({ options: many, defaultValue: '50' }));
    await userEvent.click(page.getByRole('button'));
    const chosen = row('Word 50');
    await expect.element(chosen).toBeInTheDocument();
    await settled();
    const box = chosen.element().getBoundingClientRect();
    const body = chosen.element().closest('.ds-overlay__body')!.getBoundingClientRect();
    expect(box.top).toBeGreaterThanOrEqual(body.top - 1);
    expect(box.bottom).toBeLessThanOrEqual(body.bottom + 1);
  });

  it('butonla aynı yüksekliktedir, liste alanla aynı genişliktedir ve kutunun kenarı da basılır', async () => {
    const { container } = await render(<div style={{ inlineSize: 400 }}>{controlSizes.map((size) => <Select key={size} size={size} label={size} options={options} />)}</div>);
    const boxes = [...container.querySelectorAll('.ds-field__box')].map((box) => box.getBoundingClientRect());
    expect(boxes.map((box) => box.height)).toEqual([32, 40, 48, 56, 64]);
    const middle = boxes[2]!;
    const target = document.elementFromPoint(middle.left + 4, middle.top + middle.height / 2)!;
    await userEvent.click(target);
    await expect.element(page.getByRole('listbox')).toBeVisible();
    await settled();
    expect(document.querySelector('.ds-overlay__panel')!.getBoundingClientRect().width).toBeCloseTo(middle.width, 0);
  });

  it('kapalıyken odaklanır ama açılmaz; kapalı Fieldset de onu kapatır', async () => {
    const { getByRole, update } = await render(select({ defaultValue: 'Ankara', disabled: true }));
    const field = getByRole('button', { name: 'City Ankara' });
    await expect.element(field).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Tab}');
    await expect.element(field).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(field, { force: true });
    expect(document.querySelector('[role="listbox"]')).toBeNull();
    await update(
      <Fieldset legend="Trip" disabled>
        {select({ defaultValue: 'Ankara' })}
      </Fieldset>,
    );
    await expect.element(field).toHaveAttribute('aria-disabled', 'true');
  });

  it('salt okunurken değeri kopyalanabilir bir yazıdır, liste yoktur', async () => {
    const { getByRole } = await render(select({ readOnly: true, defaultValue: 'Ankara' }));
    await expect.element(getByRole('textbox', { name: 'City' })).toHaveValue('Ankara');
    await expect.element(getByRole('textbox')).toHaveAttribute('readonly');
    await expect.element(getByRole('button')).not.toBeInTheDocument();
  });

  it('formda adıyla gönderilir', async () => {
    const { container } = await render(<form>{select({ name: 'city', defaultValue: 'Ankara' })}</form>);
    expect(new FormData(container.querySelector('form')!).get('city')).toBe('Ankara');
  });

  it('erişilebilirlik sorunu yok', async () => {
    await render(
      <>
        {select({ description: 'For the map', optional: true })}
        {select({ label: 'Second', status: 'danger', message: 'Pick a city to go on.' })}
        {select({ label: 'Third', readOnly: true, defaultValue: 'Ankara' })}
        {select({ label: 'Fourth', disabled: true })}
      </>,
      { audience: 'adult' },
    );
    await expect.element(page.getByRole('button', { name: 'Second Pick a city' })).toHaveAccessibleDescription('Pick a city to go on.');
    await expect.element(page.getByRole('button', { name: 'Second Pick a city' })).toHaveAttribute('aria-invalid', 'true');
    await expectNoAxeProblems(document.body);
    await userEvent.click(page.getByRole('button', { name: 'City optional Pick a city' }));
    await expect.element(row('Ankara')).toBeVisible();
    await settled();
    await expectNoAxeProblems(document.body);
  });

  it('salt okunurken de ref, id ve testID aynı öğededir', async () => {
    const ref = createRef<HTMLButtonElement>();
    await render(select({ readOnly: true, defaultValue: 'Sivas', ref, id: 'city', testID: 'city-field' }));
    expect(ref.current).toBe(document.getElementById('city'));
    expect(ref.current).toBe(document.querySelector('[data-testid="city-field"]'));
    expect(ref.current).toHaveProperty('value', 'Sivas');
  });

  it('elliden çok seçenekte geliştiriciye Combobox önerir', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const many = (count: number) => Array.from({ length: count }, (_, index) => ({ value: String(index), label: `Class ${index}` }));
    const { update } = await render(select({ options: many(50) }));
    expect(warn).not.toHaveBeenCalled();
    await update(select({ options: many(51) }));
    expect(warn).toHaveBeenCalledOnce();
    expect(warn.mock.lastCall![0]).toContain('Combobox');
    warn.mockRestore();
  });
});
