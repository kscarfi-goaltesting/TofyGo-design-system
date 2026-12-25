import type { ReactElement } from 'react';
import { userEvent } from 'vitest/browser';
import { FormContext, type FormErrors, type FormScope } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { render } from '../../test/render.tsx';
import * as T from '../index.ts';

const options = [
  { value: 'a', label: 'Izmir' },
  { value: 'b', label: 'Van' },
];
const type = (text: string) => async (root: Element) => {
  await userEvent.fill(root.querySelector('input, textarea')!, text);
  await userEvent.tab();
};
const press = (selector: string) => (root: Element) => userEvent.click(root.querySelector(selector)!);

/** Forma bağlanan her hazır alan ve değerini değiştiren iş. */
const fields: Record<string, [draw: (name: string) => ReactElement, change?: (root: Element) => Promise<unknown>]> = {
  TextField: [(name) => <T.TextField name={name} label="Field" />, type('Ada')],
  Textarea: [(name) => <T.Textarea name={name} label="Field" />, type('Ada')],
  PasswordField: [(name) => <T.PasswordField name={name} label="Field" />, type('secret')],
  NumberInput: [(name) => <T.NumberInput name={name} label="Field" />, type('4')],
  PinInput: [(name) => <T.PinInput name={name} label="Field" />, type('1234')],
  DatePicker: [(name) => <T.DatePicker name={name} label="Field" />, type('12/23/2026')],
  TimePicker: [(name) => <T.TimePicker name={name} label="Field" />, type('18:30')],
  TagInput: [(name) => <T.TagInput name={name} label="Field" />, async (root) => {
    await userEvent.fill(root.querySelector('input')!, 'Art');
    await userEvent.keyboard('{Enter}');
  }],
  Combobox: [(name) => <T.Combobox name={name} label="Field" options={options} />, async (root) => {
    await userEvent.fill(root.querySelector('input')!, 'Van');
    await userEvent.keyboard('{ArrowDown}{Enter}');
  }],
  Select: [(name) => <T.Select name={name} label="Field" options={options} />, async (root) => {
    await userEvent.click(root.querySelector('button')!);
    await userEvent.keyboard('{ArrowDown}{Enter}');
  }],
  RadioGroup: [(name) => <T.RadioGroup name={name} label="Field" options={options} />, press('.ds-choice')],
  CheckboxGroup: [(name) => <T.CheckboxGroup name={name} label="Field" options={options} />, press('.ds-choice')],
  Checkbox: [(name) => <T.Checkbox name={name} label="Field" />, press('.ds-choice')],
  FileUpload: [(name) => <T.FileUpload name={name} label="Field" onPick={() => {}} />],
  Fieldset: [(name) => <T.Fieldset name={name} legend="Field"><T.TextField label="Inside" /></T.Fieldset>],
};

/** Formun alana verdikleri. */
function scopeOf(errors: FormErrors) {
  const places = new Map<string, () => void>();
  const changed = vi.fn();
  const scope: FormScope = {
    errors,
    saving: false,
    submit: () => {},
    register: (name, focus) => {
      places.set(name, focus);
      return () => places.delete(name);
    },
    report: () => () => {},
    focus: (name) => {
      places.get(name)?.();
      return places.has(name);
    },
    changed,
  };
  return { scope, changed };
}

describe('hazır alan forma adıyla bağlanır', () => {
  it.each(Object.keys(fields))('%s: formun hatasını gösterir, odağı alır, değişince haber verir', async (component) => {
    const [draw, change] = fields[component]!;
    const { scope, changed } = scopeOf({ mine: 'Fix this.', other: 'Not here.' });
    const { container, getByText } = await render(<FormContext value={scope}>{draw('mine')}</FormContext>, { audience: 'adult' });
    await expect.element(getByText('Fix this.')).toBeVisible();
    expect(container.textContent).not.toContain('Not here.');
    expect(container.querySelector('[aria-invalid="true"]') ?? container.querySelector('[data-status="danger"]')).not.toBeNull();

    expect(scope.focus('mine')).toBe(true);
    expect(container.contains(document.activeElement)).toBe(true);
    expect(document.activeElement!.matches('input, textarea, button')).toBe(true);

    if (!change) return;
    await change(container);
    await expect.poll(() => changed.mock.calls.length).toBeGreaterThan(0);
    expect(changed).toHaveBeenLastCalledWith('mine');
  });

  it('formun dışında ve adı olmayan alanda hiçbir şey değişmez', async () => {
    const { scope } = scopeOf({ mine: 'Fix this.' });
    const { container, getByText } = await render(
      <>
        <T.TextField name="mine" label="Outside" message="Own words." />
        <FormContext value={scope}>
          <T.TextField label="Nameless" />
        </FormContext>
      </>,
    );
    await expect.element(getByText('Own words.')).toBeVisible();
    expect(container.textContent).not.toContain('Fix this.');
  });
});
