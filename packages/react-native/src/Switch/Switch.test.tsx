import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Switch } from './Switch.tsx';

const user = userEvent.setup();

describe('Switch', () => {
  it('anahtar olarak okunur, dokununca döner, sesleri ayrıdır', async () => {
    const onChange = jest.fn();
    const { getByRole, onSound } = await render(<Switch label="Sound" description="Stories are read out loud." onChange={onChange} />);
    const row = getByRole('switch', { name: 'Sound' });
    expect(row).not.toBeChecked();
    expect(row.props.accessibilityHint).toBe('Stories are read out loud.');
    await user.press(row);
    expect(getByRole('switch')).toBeChecked();
    await user.press(row);
    expect(onChange.mock.calls).toEqual([[true], [false]]);
    expect(onSound.mock.calls).toEqual([['switch-on'], ['switch-off']]);
  });

  it('kapalıyken dönmez', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<Switch label="Sound" disabled onChange={onChange} />);
    await user.press(getByRole('switch'));
    expect(getByRole('switch')).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
  });
});
