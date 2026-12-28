import { AccessibilityInfo } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Stack } from '../Stack/Stack.tsx';
import { PasswordField } from './PasswordField.tsx';

const user = userEvent.setup();

describe('PasswordField', () => {
  it('gizli başlar, göster butonu açar ve durumu söyler', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const { getByLabelText, getByRole } = await render(<PasswordField label="Password" defaultValue="sea-train-9" />, { audience: 'adult' });
    expect(getByLabelText('Password')).toHaveProp('secureTextEntry', true);
    await user.press(getByRole('button', { name: 'Show password' }));
    expect(getByLabelText('Password')).toHaveProp('secureTextEntry', false);
    expect(say).toHaveBeenLastCalledWith('The password is visible.', { queue: true });
  });

  it('yan yana dizide kutusu kalan yerin hepsini doldurur', async () => {
    const { container } = await render(
      <Stack direction="horizontal">
        <PasswordField label="Password" />
      </Stack>,
      { audience: 'adult' },
    );
    const asking = container.queryAll((node) => styleOf(node).flexGrow === 1 && Number(styleOf(node).width) >= 200);
    expect(asking).toHaveLength(1);
  });

  it('kurallar durumuyla birlikte okunur, gönder tuşu yazıyı verir', async () => {
    const onSubmit = jest.fn();
    const { getByLabelText } = await render(
      <PasswordField label="New password" purpose="new" onSubmit={onSubmit} rules={[{ id: 'length', label: 'At least 10 letters', met: true }, { id: 'number', label: 'One number', met: false }]} />,
      { audience: 'adult' },
    );
    expect(getByLabelText('At least 10 letters, done')).toBeOnTheScreen();
    expect(getByLabelText('One number, not yet')).toBeOnTheScreen();
    const input = getByLabelText('New password');
    expect(input).toHaveProp('autoComplete', 'new-password');
    await fireEvent.changeText(input, 'sea-train');
    await fireEvent(input, 'submitEditing');
    expect(onSubmit).toHaveBeenCalledWith('sea-train');
  });

  it('alandan çıkınca yazılanla haber verir', async () => {
    const onBlur = jest.fn();
    const { getByLabelText } = await render(<PasswordField label="Password" onBlur={onBlur} />);
    await fireEvent.changeText(getByLabelText('Password'), 'name');
    expect(onBlur).not.toHaveBeenCalled();
    await fireEvent(getByLabelText('Password'), 'blur');
    expect(onBlur.mock.calls).toEqual([['name']]);
  });
});
