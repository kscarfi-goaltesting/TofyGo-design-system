import { act, createRef, type ReactElement, type Ref } from 'react';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { FormContext, type FormErrors, type FormScope } from '@ds/core';
import { AccessibilityInfo, type TextInputInstance } from 'react-native';
import { render } from '../../test/render.tsx';
import * as T from '../index.ts';

const user = userEvent.setup();
const options = [
  { value: 'a', label: 'Izmir' },
  { value: 'b', label: 'Van' },
];
type Screen = Awaited<ReturnType<typeof render>>;
const type = (text: string) => async ({ getByTestId }: Screen) => {
  await fireEvent.changeText(getByTestId('field'), text);
  await fireEvent(getByTestId('field'), 'blur');
};
const press = (name: string) => ({ getByLabelText }: Screen) => user.press(getByLabelText(name));

/** Forma bağlanan her hazır alan ve değerini değiştiren iş. */
const fields: Record<string, [draw: (name: string, ref: Ref<TextInputInstance>) => ReactElement, change?: (screen: Screen) => Promise<unknown>]> = {
  TextField: [(name, ref) => <T.TextField ref={ref} name={name} label="Field" testID="field" />, type('Ada')],
  Textarea: [(name, ref) => <T.Textarea ref={ref} name={name} label="Field" testID="field" />, type('Ada')],
  PasswordField: [(name, ref) => <T.PasswordField ref={ref} name={name} label="Field" testID="field" />, type('secret')],
  NumberInput: [(name, ref) => <T.NumberInput ref={ref} name={name} label="Field" testID="field" />, type('4')],
  PinInput: [(name, ref) => <T.PinInput ref={ref} name={name} label="Field" testID="field" />, type('1234')],
  DatePicker: [(name, ref) => <T.DatePicker ref={ref} name={name} label="Field" testID="field" />, type('12/23/2026')],
  TimePicker: [(name, ref) => <T.TimePicker ref={ref} name={name} label="Field" testID="field" />, type('18:30')],
  TagInput: [(name, ref) => <T.TagInput ref={ref} name={name} label="Field" testID="field" />, async ({ getByTestId }) => {
    await fireEvent.changeText(getByTestId('field'), 'Art');
    await fireEvent(getByTestId('field'), 'submitEditing');
  }],
  RadioGroup: [(name) => <T.RadioGroup name={name} label="Field" options={options} />, press('Izmir')],
  CheckboxGroup: [(name) => <T.CheckboxGroup name={name} label="Field" options={options} />, press('Izmir')],
  Checkbox: [(name) => <T.Checkbox name={name} label="Field" />, press('Field')],
  Select: [(name) => <T.Select name={name} label="Field" options={options} />],
  Combobox: [(name) => <T.Combobox name={name} label="Field" options={options} />],
  FileUpload: [(name) => <T.FileUpload name={name} label="Field" onPick={() => {}} />],
  Fieldset: [(name) => <T.Fieldset name={name} legend="Field"><T.TextField label="Inside" /></T.Fieldset>],
};
const typed = ['TextField', 'Textarea', 'PasswordField', 'NumberInput', 'PinInput', 'DatePicker', 'TimePicker', 'TagInput'];

/** Formun alana verdikleri. */
function scopeOf(errors: FormErrors) {
  const places = new Map<string, () => void>();
  const changed = jest.fn();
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
  it.each(Object.keys(fields))('%s: formun hatasını gösterir, imleci alır, değişince haber verir', async (component) => {
    const [draw, change] = fields[component]!;
    const { scope, changed } = scopeOf({ mine: 'Fix this.', other: 'Not here.' });
    const moved = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    const input = createRef<TextInputInstance>();
    const screen = await render(<FormContext value={scope}>{draw('mine', input)}</FormContext>, { audience: 'adult' });
    expect(screen.getByText('Fix this.', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.queryByText('Not here.', { includeHiddenElements: true })).toBeNull();

    if (typed.includes(component)) {
      await act(async () => scope.focus('mine'));
      expect(input.current!.focus).toHaveBeenCalled();
    } else {
      await act(async () => scope.focus('mine'));
      expect(moved).toHaveBeenCalledWith(expect.anything(), 'focus');
    }
    moved.mockRestore();

    if (!change) return;
    await change(screen);
    expect(changed).toHaveBeenLastCalledWith('mine');
  });

  it('formun dışında ve adı olmayan alanda hiçbir şey değişmez', async () => {
    const { scope } = scopeOf({ mine: 'Fix this.' });
    const { getByText, queryByText } = await render(
      <>
        <T.TextField name="mine" label="Outside" message="Own words." />
        <FormContext value={scope}>
          <T.TextField label="Nameless" />
        </FormContext>
      </>,
    );
    expect(getByText('Own words.', { includeHiddenElements: true })).toBeTruthy();
    expect(queryByText('Fix this.', { includeHiddenElements: true })).toBeNull();
  });
});
