import { createRef } from 'react';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet, type TextInputInstance } from 'react-native';
import { render } from '../../test/render.tsx';
import { TagInput } from './TagInput.tsx';

const user = userEvent.setup();

describe('TagInput', () => {
  const spoken = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
  beforeEach(() => spoken.mockClear());

  it('klavyenin bitti tuşu ve virgül ekler, ses verir ve okunur; alan boşalır', async () => {
    const onChange = jest.fn();
    const { getByLabelText, onSound, onHaptic } = await render(<TagInput label="Subjects" onChange={onChange} />);
    const field = getByLabelText('Subjects');
    await user.type(field, 'Art', { submitEditing: true });
    expect(onChange).toHaveBeenLastCalledWith(['Art']);
    expect(onSound).toHaveBeenLastCalledWith('select');
    expect(onHaptic).toHaveBeenLastCalledWith('tap');
    expect(spoken).toHaveBeenLastCalledWith('Added: Art', expect.anything());
    await user.type(field, 'Food,');
    expect(onChange).toHaveBeenLastCalledWith(['Art', 'Food']);
    expect(field).toHaveDisplayValue('');
  });

  it('alandan çıkınca yarım kalan yazı da eklenir', async () => {
    const onChange = jest.fn();
    const { getByLabelText } = await render(<TagInput label="Subjects" onChange={onChange} />);
    await user.type(getByLabelText('Subjects'), 'Farm');
    expect(onChange).toHaveBeenCalledWith(['Farm']);
  });

  it('boş alanda geri tuşu son etiketi kaldırır ve okunur', async () => {
    const onChange = jest.fn();
    const { getByLabelText } = await render(<TagInput label="Subjects" defaultValue={['Art', 'Food']} onChange={onChange} />);
    await fireEvent(getByLabelText('Subjects'), 'keyPress', { nativeEvent: { key: 'Backspace' } });
    expect(onChange).toHaveBeenCalledWith(['Art']);
    expect(spoken).toHaveBeenLastCalledWith('Removed: Food', expect.anything());
  });

  it('kaldırma butonu yalnızca kendi etiketini kaldırır', async () => {
    const onChange = jest.fn();
    const { getByRole, queryByText, onSound } = await render(<TagInput label="Subjects" defaultValue={['Art', 'Food']} onChange={onChange} />);
    await user.press(getByRole('button', { name: 'Remove Art' }));
    expect(onChange).toHaveBeenCalledWith(['Food']);
    expect(queryByText('Art')).toBeNull();
    expect(onSound.mock.calls).toEqual([['tap']]);
  });

  it('aynı etiket ve sınır eklenmez, nedeni yazar; yazılan kaybolmaz', async () => {
    const { getByLabelText, getByText } = await render(<TagInput label="Subjects" defaultValue={['Işık']} max={2} />);
    const field = getByLabelText('Subjects');
    await user.type(field, 'IŞIK', { submitEditing: true });
    expect(getByText('Already on the list: IŞIK', { includeHiddenElements: true })).toBeTruthy();
    await user.type(field, 'Art', { submitEditing: true });
    await user.type(field, 'Farm', { submitEditing: true });
    expect(getByText('You can add up to 2.', { includeHiddenElements: true })).toBeTruthy();
    expect(field).toHaveDisplayValue('Farm');
  });

  it('öneriden seçince eklenir ve öneriler kapanır', async () => {
    const onChange = jest.fn();
    const { getByLabelText, getByRole, queryByRole } = await render(<TagInput label="Subjects" suggestions={['Food', 'Işık']} onChange={onChange} />);
    const field = getByLabelText('Subjects');
    await user.type(field, 'isik');
    await user.press(getByRole('button', { name: 'Işık' }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(['Işık']);
    expect(queryByRole('button', { name: 'Işık' })).toBeNull();
  });

  it('salt okunurken ve kapalıyken etiket kaldırılamaz', async () => {
    const { queryByRole, getByText, getByLabelText } = await render(
      <>
        <TagInput label="Read" readOnly defaultValue={['Art']} />
        <TagInput label="Off" disabled defaultValue={['Food']} />
      </>,
    );
    expect(getByText('Art')).toBeTruthy();
    expect(queryByRole('button')).toBeNull();
    expect(getByLabelText('Off')).toBeDisabled();
  });

  it('kaldırma alanları alt alta 8 px aralıklıdır; yazılacak yer ancak alana gelince açılır', async () => {
    const { getByTestId } = await render(<TagInput testID="input" label="Subjects" defaultValue={['Animals', 'Weather']} />);
    const style = () => StyleSheet.flatten(getByTestId('input').props.style);
    expect(StyleSheet.flatten(getByTestId('input').parent!.props.style)).toMatchObject({ columnGap: 8, rowGap: 24 });
    expect(style().minWidth).toBe(0);
    await fireEvent(getByTestId('input'), 'focus');
    expect(style().minWidth).toBe(80);
  });

  it('salt okunurken de ref ve testID aynı öğededir', async () => {
    const ref = createRef<TextInputInstance>();
    const { getByTestId } = await render(<TagInput label="Subjects" defaultValue={['Art']} readOnly testID="subjects" ref={ref} />);
    expect(getByTestId('subjects')).toBeOnTheScreen();
    expect(ref.current).not.toBeNull();
  });

  it('sınırı aşan listeden sığmayanların hepsi alanda bekler', async () => {
    const { getByLabelText, getByText } = await render(<TagInput label="Subjects" defaultValue={['Art']} max={2} />);
    const field = getByLabelText('Subjects');
    await fireEvent.changeText(field, 'Food, Music, Farm');
    expect(getByText('Food')).toBeOnTheScreen();
    expect(field).toHaveDisplayValue('Music, Farm');
  });
});
