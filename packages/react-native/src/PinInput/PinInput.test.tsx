import { fireEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { PinInput } from './PinInput.tsx';

/** Telefon gibi: dokunulan yere imleç gelir, rakam imlecin olduğu yere yazılır. */
async function tapAndType(input: TestInstance, at: number, digit: string) {
  await fireEvent(input, 'selectionChange', { nativeEvent: { selection: { start: at, end: at } } });
  const { value, selection = { start: at, end: at } } = input.props as { value: string; selection?: { start: number; end: number } };
  await fireEvent.changeText(input, value.slice(0, selection.start) + digit + value.slice(selection.end));
}

describe('PinInput', () => {
  it('tek alandır, kaç karakter istediğini söyler', async () => {
    const { getByLabelText } = await render(<PinInput label="Class code" description="Your teacher has it." />);
    const input = getByLabelText('Class code');
    expect(input.props.accessibilityHint).toBe('Your teacher has it. 4 digits');
    expect(input).toHaveProp('autoComplete', 'off');
  });

  it('yapıştırılan kod ayıklanır, dolunca bir kez haber verir', async () => {
    const onComplete = jest.fn();
    const { getByLabelText, getByText } = await render(<PinInput label="Class code" length={6} onComplete={onComplete} />);
    await fireEvent.changeText(getByLabelText('Class code'), '12-34 56');
    expect(getByText('6', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(onComplete.mock.calls).toEqual([['123456']]);
  });

  it('dolu kutuya dokununca imleç araya girmez: yazı sona eklenir', async () => {
    const onChange = jest.fn();
    const { getByLabelText } = await render(<PinInput label="Class code" defaultValue="24" onChange={onChange} />);
    await tapAndType(getByLabelText('Class code'), 0, '9');
    expect(onChange.mock.calls).toEqual([['249']]);
    await tapAndType(getByLabelText('Class code'), 1, '6');
    expect(onChange).toHaveBeenLastCalledWith('2496');
  });

  it('seçilen kod seçili kalır, üstüne yenisi yazılır', async () => {
    const onChange = jest.fn();
    const { getByLabelText } = await render(<PinInput label="Class code" defaultValue="24" onChange={onChange} />);
    const input = getByLabelText('Class code');
    await fireEvent(input, 'selectionChange', { nativeEvent: { selection: { start: 0, end: 2 } } });
    expect(input.props.selection).toEqual({ start: 0, end: 2 });
    await fireEvent.changeText(input, '7');
    expect(onChange).toHaveBeenLastCalledWith('7');
    expect(input.props.selection).toEqual({ start: 1, end: 1 });
  });

  it('gizli kod yazıda görünmez, yetişkine mesajdaki kod önerilir', async () => {
    const { getByLabelText, queryByText } = await render(<PinInput label="Parent code" secret defaultValue="24" />, { audience: 'adult' });
    expect(queryByText('2', { includeHiddenElements: true })).toBeNull();
    expect(getByLabelText('Parent code')).toHaveProp('secureTextEntry', true);
    expect(getByLabelText('Parent code')).toHaveProp('autoComplete', 'one-time-code');
  });

  it('klavyenin bitti tuşu formu sayfayla birlikte yenilemez', async () => {
    const { getByLabelText } = await render(<PinInput label="Class code" />);
    expect(getByLabelText('Class code')).toHaveProp('onSubmitEditing', expect.any(Function));
  });
});
