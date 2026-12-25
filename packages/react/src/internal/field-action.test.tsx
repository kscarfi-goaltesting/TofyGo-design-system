import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Combobox } from '../Combobox/Combobox.tsx';
import { DatePicker } from '../DatePicker/DatePicker.tsx';
import { NumberInput } from '../NumberInput/NumberInput.tsx';
import { PasswordField } from '../PasswordField/PasswordField.tsx';
import { SearchField } from '../SearchField/SearchField.tsx';
import { Select } from '../Select/Select.tsx';
import { TimePicker } from '../TimePicker/TimePicker.tsx';

const options = [{ value: 'van', label: 'Van' }];
/** Hap alanda ikon, uçtaki yarım dairenin ortasındadır: kenardan yarım boy. */
const centers = { rounded: { sm: 24, md: 28, lg: 28 }, pill: { sm: 20, md: 24, lg: 28 } };

describe.each(['rounded', 'pill'] as const)('alanın sonundaki ikon, %s', (shape) => {
  it.each(['sm', 'md', 'lg'] as const)('her alanda kenara aynı uzaklıktadır: %s', async (size) => {
    const { container } = await render(
      <div style={{ inlineSize: 320 }}>
        <Select size={size} shape={shape} label="Select" options={options} defaultValue="van" />
        <Combobox size={size} shape={shape} label="Combobox" options={options} defaultValue="van" />
        <SearchField size={size} shape={shape} label="SearchField" defaultValue="van" />
        <PasswordField size={size} shape={shape} label="PasswordField" defaultValue="van" />
        <DatePicker size={size} shape={shape} label="DatePicker" defaultValue="2026-10-14" />
        <TimePicker size={size} shape={shape} label="TimePicker" defaultValue="08:30" />
      </div>,
      { audience: 'adult' },
    );
    const found = [...container.querySelectorAll('.ds-field')].map((field) => {
      const icon = [...field.querySelectorAll('.ds-field__box .ds-icon')].filter((node) => node.checkVisibility()).at(-1)!.getBoundingClientRect();
      return [field.querySelector('.ds-field__label')!.textContent, Math.round(field.querySelector('.ds-field__box')!.getBoundingClientRect().right - icon.x - icon.width / 2)];
    });
    expect(found).toEqual(['Select', 'Combobox', 'SearchField', 'PasswordField', 'DatePicker', 'TimePicker'].map((name) => [name, centers[shape][size]]));
  });
});

describe('kapalı alan', () => {
  it('artırıp azaltan buton zeminini bırakır, ikonu soluklaşır', async () => {
    const { container, getByRole } = await render(<NumberInput label="Minutes" min={5} max={60} defaultValue={5} />, { audience: 'adult' });
    const [less, more] = [...container.querySelectorAll('.ds-field-action')].map((button) => getComputedStyle(button));
    expect(less!.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(more!.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    expect(less!.color).not.toBe(more!.color);
    await expect.element(getByRole('spinbutton').or(getByRole('textbox')).first()).toBeVisible();
  });

  it.each(['light', 'dark'] as const)('boşken yer tutucusu, doluyken yazısı aynı soluklukta: %s', async (theme) => {
    const { container } = await render(<SearchField label="Search" placeholder="Try “bus”" disabled />, { audience: 'adult', theme });
    const control = container.querySelector('.ds-field__control')!;
    expect(getComputedStyle(control, '::placeholder').color).toBe(getComputedStyle(control).color);
  });
});
