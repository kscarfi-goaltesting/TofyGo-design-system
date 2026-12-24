import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { RadioGroup } from './RadioGroup.tsx';

const user = userEvent.setup();
const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard', disabled: true },
];

describe('RadioGroup', () => {
  it('her seçenek sırasını söyler, dokunulan seçilir', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<RadioGroup label="How hard?" options={levels} defaultValue="easy" onChange={onChange} />);
    expect(getByRole('radio', { name: 'Medium' })).toHaveAccessibilityValue({ text: '2 of 3' });
    await user.press(getByRole('radio', { name: 'Medium' }));
    expect(getByRole('radio', { name: 'Medium' })).toBeChecked();
    expect(getByRole('radio', { name: 'Easy' })).not.toBeChecked();
    expect(onChange.mock.calls).toEqual([['medium']]);
  });

  it('seçili olana ve kapalı olana dokunuş ses çıkarmaz', async () => {
    const onChange = jest.fn();
    const { getByRole, onSound } = await render(<RadioGroup label="How hard?" options={levels} defaultValue="easy" onChange={onChange} />);
    await user.press(getByRole('radio', { name: 'Easy' }));
    await user.press(getByRole('radio', { name: 'Hard' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(onSound).not.toHaveBeenCalled();
  });
});
