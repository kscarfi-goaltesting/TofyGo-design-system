import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { TimePicker } from './TimePicker.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const hidden = { includeHiddenElements: true };

describe('TimePicker', () => {
  it('ayraçsız yazılan saati okur, sınırın dışındakini söyler', async () => {
    const onChange = jest.fn();
    const { getByLabelText } = await render(<TimePicker label="Reminder" min="08:00" onChange={onChange} />, adult);
    const input = getByLabelText('Reminder');
    await fireEvent.changeText(input, '1830');
    await fireEvent(input, 'blur');
    expect(onChange).toHaveBeenLastCalledWith('18:30');
    expect(input).toHaveProp('value', '18:30');
    await fireEvent.changeText(input, '06:30');
    await fireEvent(input, 'blur');
    expect(input).toHaveProp('accessibilityHint', 'Choose 08:00 or later.');
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('listeden seçilen saat alana yazılır ve panel kapanır', async () => {
    const onChange = jest.fn();
    const { getByLabelText, getByRole, queryByLabelText, onSound } = await render(<TimePicker label="Reminder" step={60} min="08:00" max="11:00" defaultValue="09:00" onChange={onChange} />, adult);
    await user.press(getByRole('button', { name: 'Open the list of times: Reminder' }));
    await waitFor(() => expect(getByLabelText('11:00', hidden)).toBeTruthy());
    expect(queryByLabelText('12:00', hidden)).toBeNull();
    expect(getByLabelText('09:00', hidden)).toBeSelected();
    await user.press(getByLabelText('10:00', hidden));
    expect(onChange).toHaveBeenCalledWith('10:00');
    expect(onSound).toHaveBeenLastCalledWith('select');
    await waitFor(() => expect(queryByLabelText('11:00', hidden)).toBeNull());
    expect(getByLabelText('Reminder')).toHaveProp('value', '10:00');
  });

  it('kapalıyken buton çalışmaz', async () => {
    const { getByRole } = await render(<TimePicker label="Reminder" disabled />, adult);
    expect(getByRole('button', { name: 'Open the list of times: Reminder' })).toBeDisabled();
  });
});
