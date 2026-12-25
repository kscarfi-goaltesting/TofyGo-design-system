import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Combobox } from '../Combobox/Combobox.tsx';
import { DatePicker } from '../DatePicker/DatePicker.tsx';
import { PasswordField } from '../PasswordField/PasswordField.tsx';
import { SearchField } from '../SearchField/SearchField.tsx';
import { Select } from '../Select/Select.tsx';
import { TimePicker } from '../TimePicker/TimePicker.tsx';

const options = [{ value: 'van', label: 'Van' }];
const centers = { sm: 24, md: 28, lg: 28 };

describe('alanın sonundaki ikon', () => {
  it.each(['sm', 'md', 'lg'] as const)('her alanda kenara aynı uzaklıktadır: %s', async (size) => {
    const { container } = await render(
      <div style={{ inlineSize: 320 }}>
        <Select size={size} label="Select" options={options} defaultValue="van" />
        <Combobox size={size} label="Combobox" options={options} defaultValue="van" />
        <SearchField size={size} label="SearchField" defaultValue="van" />
        <PasswordField size={size} label="PasswordField" defaultValue="van" />
        <DatePicker size={size} label="DatePicker" defaultValue="2026-10-14" />
        <TimePicker size={size} label="TimePicker" defaultValue="08:30" />
      </div>,
      { audience: 'adult' },
    );
    const found = [...container.querySelectorAll('.ds-field')].map((field) => {
      const icon = [...field.querySelectorAll('.ds-field__box .ds-icon')].filter((node) => node.checkVisibility()).at(-1)!.getBoundingClientRect();
      return [field.querySelector('.ds-field__label')!.textContent, Math.round(field.querySelector('.ds-field__box')!.getBoundingClientRect().right - icon.x - icon.width / 2)];
    });
    expect(found).toEqual(['Select', 'Combobox', 'SearchField', 'PasswordField', 'DatePicker', 'TimePicker'].map((name) => [name, centers[size]]));
  });
});
