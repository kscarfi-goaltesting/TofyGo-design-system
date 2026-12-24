import { AccessibilityInfo } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { NumberPad } from './NumberPad.tsx';

const user = userEvent.setup();

describe('NumberPad', () => {
  it('tuşlar yazar ve siler, yeni sayı okunur, telefonun klavyesi açılmaz', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const onChange = jest.fn();
    const { getByRole, getByLabelText } = await render(<NumberPad label="Your answer" onChange={onChange} />);
    for (const name of ['1', '0', 'Delete', 'Delete']) await user.press(getByRole('button', { name }));
    expect(onChange.mock.calls).toEqual([['1'], ['10'], ['1'], ['']]);
    expect(say.mock.calls.map(([text]) => text)).toEqual(['1', '10', '1', 'Empty']);
    expect(getByLabelText('Your answer')).toHaveProp('showSoftInputOnFocus', false);
  });

  it('boşken onaylamaz, bağlı klavyeden yazılan da onaylanır', async () => {
    const onSubmit = jest.fn();
    const { getByRole, getByLabelText } = await render(<NumberPad label="Your answer" maxLength={2} onSubmit={onSubmit} />);
    expect(getByRole('button', { name: 'Check' })).toBeDisabled();
    await fireEvent.changeText(getByLabelText('Your answer'), '5a67');
    await user.press(getByRole('button', { name: 'Check' }));
    expect(onSubmit.mock.calls).toEqual([['56']]);
  });
});
