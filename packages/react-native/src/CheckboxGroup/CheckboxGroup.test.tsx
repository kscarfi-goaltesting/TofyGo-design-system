import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { CheckboxGroup } from './CheckboxGroup.tsx';

const user = userEvent.setup();
const days = [
  { value: 'mon', label: 'Monday' },
  { value: 'wed', label: 'Wednesday' },
  { value: 'fri', label: 'Friday', disabled: true },
];

describe('CheckboxGroup', () => {
  it('soruyu çevre söyler, seçilenler listenin sırasıyla gelir', async () => {
    const onChange = jest.fn();
    const { getByRole, getByLabelText } = await render(<CheckboxGroup label="Which days?" options={days} onChange={onChange} />);
    expect(getByLabelText('Which days?')).toBeOnTheScreen();
    await user.press(getByRole('checkbox', { name: 'Wednesday' }));
    await user.press(getByRole('checkbox', { name: 'Monday' }));
    expect(onChange.mock.calls).toEqual([[['wed']], [['mon', 'wed']]]);
    await user.press(getByRole('checkbox', { name: 'Wednesday' }));
    expect(onChange).toHaveBeenLastCalledWith(['mon']);
  });

  it('kapalı seçenek ve salt okunur grup dokunuşu saymaz', async () => {
    const onChange = jest.fn();
    const { getByRole, update } = await render(<CheckboxGroup label="Which days?" options={days} onChange={onChange} />);
    await user.press(getByRole('checkbox', { name: 'Friday' }));
    expect(getByRole('checkbox', { name: 'Friday' })).toBeDisabled();
    await update(<CheckboxGroup label="Which days?" options={days} readOnly onChange={onChange} />);
    await user.press(getByRole('checkbox', { name: 'Monday' }));
    expect(onChange).not.toHaveBeenCalled();
  });
});
