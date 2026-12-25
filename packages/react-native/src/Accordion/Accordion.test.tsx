import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Accordion } from './Accordion.tsx';

const user = userEvent.setup();
const items = [
  { id: 'time', title: 'How long is a day?', content: 'Four short tasks. About ten minutes.' },
  { id: 'voice', title: 'Is the voice kept?', content: 'No. It stays on the device.' },
  { id: 'price', title: 'What does it cost?', content: 'Nothing. The app is free.', disabled: true },
];

describe('Accordion', () => {
  it('biri açılınca öbürü kapanır', async () => {
    const onChange = jest.fn();
    const { getByRole, queryByText } = await render(<Accordion items={items} defaultValue={['time']} onChange={onChange} />);
    expect(getByRole('button', { name: 'How long is a day?' })).toBeExpanded();
    await user.press(getByRole('button', { name: 'Is the voice kept?' }));
    expect(getByRole('button', { name: 'How long is a day?' })).toBeCollapsed();
    expect(queryByText('No. It stays on the device.')).toBeTruthy();
    expect(onChange.mock.calls).toEqual([[['voice']]]);
  });

  it('`multiple` ile ikisi de açık kalır; kapalı bölüm açılmaz', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<Accordion items={items} defaultValue={['time']} onChange={onChange} multiple />);
    await user.press(getByRole('button', { name: 'Is the voice kept?' }));
    expect(onChange).toHaveBeenLastCalledWith(['time', 'voice']);
    expect(getByRole('button', { name: 'What does it cost?' })).toBeDisabled();
    await user.press(getByRole('button', { name: 'What does it cost?' }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
