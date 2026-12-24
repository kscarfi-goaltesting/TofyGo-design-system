import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { SegmentedControl } from './SegmentedControl.tsx';

const user = userEvent.setup();
const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

describe('SegmentedControl', () => {
  it('açık olan ilk seçenek seçilidir', async () => {
    const { getByRole } = await render(<SegmentedControl label="Level" options={levels} />);
    expect(getByRole('radio', { name: 'Easy' })).toBeChecked();
  });

  it('dokununca değişir, seçiliye dokunmak bir şey yapmaz', async () => {
    const onChange = jest.fn();
    const { getByRole, onSound } = await render(<SegmentedControl label="Level" options={levels} onChange={onChange} />);
    await user.press(getByRole('radio', { name: 'Easy' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(onSound).not.toHaveBeenCalled();
    await user.press(getByRole('radio', { name: 'Hard' }));
    expect(getByRole('radio', { name: 'Hard' })).toBeChecked();
    expect(onChange.mock.calls).toEqual([['hard']]);
    expect(onSound.mock.calls).toEqual([['select']]);
  });

  it('denetimli kullanımda değeri ekran belirler', async () => {
    const { getByRole, update } = await render(<SegmentedControl label="Level" options={levels} value="easy" />);
    await user.press(getByRole('radio', { name: 'Hard' }));
    expect(getByRole('radio', { name: 'Easy' })).toBeChecked();
    await update(<SegmentedControl label="Level" options={levels} value="hard" />);
    expect(getByRole('radio', { name: 'Hard' })).toBeChecked();
  });

  it('kapalı seçenek seçilmez', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<SegmentedControl label="Level" options={levels.map((level) => ({ ...level, disabled: level.value === 'hard' }))} onChange={onChange} />);
    expect(getByRole('radio', { name: 'Hard' })).toBeDisabled();
    await user.press(getByRole('radio', { name: 'Hard' }));
    expect(onChange).not.toHaveBeenCalled();
  });
});
