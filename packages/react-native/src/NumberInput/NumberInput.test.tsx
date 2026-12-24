import { AccessibilityInfo } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { NumberInput } from './NumberInput.tsx';

const user = userEvent.setup();

describe('NumberInput', () => {
  it('butonlar adım adım değiştirir, yeni değeri söyler ve sınırda durur', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const onChange = jest.fn();
    const { getByRole, getByLabelText } = await render(<NumberInput label="Daily time" defaultValue={55} min={5} max={60} step={5} unit="minutes" onChange={onChange} />, { audience: 'adult' });
    await user.press(getByRole('button', { name: 'Increase: Daily time' }));
    expect(getByLabelText('Daily time')).toHaveDisplayValue('60');
    expect(say).toHaveBeenLastCalledWith('60 minutes', { queue: true });
    expect(getByRole('button', { name: 'Increase: Daily time' })).toBeDisabled();
    expect(onChange.mock.calls).toEqual([[60]]);
  });

  it('yazarken karışmaz, çıkınca sınıra çeker ve nedenini yazar', async () => {
    const onChange = jest.fn();
    const { getByLabelText, getByText } = await render(<NumberInput label="Daily time" defaultValue={20} min={5} max={60} onChange={onChange} />, { audience: 'adult' });
    const input = getByLabelText('Daily time');
    await fireEvent(input, 'focus');
    await fireEvent.changeText(input, '500');
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent(input, 'blur');
    expect(onChange.mock.calls).toEqual([[60]]);
    expect(getByText('Between 5 and 60', { includeHiddenElements: true })).toBeOnTheScreen();
  });
});
