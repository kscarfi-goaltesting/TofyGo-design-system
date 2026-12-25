import { userEvent } from '@testing-library/react-native';
import { resetWarnings } from '@ds/core';
import { PassportIcon } from '@ds/icons';
import { render } from '../../test/render.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Indicator } from './Indicator.tsx';

const user = userEvent.setup();

describe('Indicator', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    resetWarnings();
  });

  it('anlamını ekran okuyucu okur, altındaki buton basılır kalır', async () => {
    const onPress = jest.fn();
    const { getByLabelText, getByRole } = await render(
      <Indicator label="New stamp">
        <IconButton icon={PassportIcon} label="Passport" variant="secondary" onPress={onPress} />
      </Indicator>,
    );
    expect(getByLabelText('New stamp')).toBeOnTheScreen();
    await user.press(getByRole('button', { name: 'Passport' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('yeni bir şey yoksa okunmaz, yeri kalır', async () => {
    const { queryByLabelText, getByTestId } = await render(<Indicator label="New" visible={false} testID="dot" />);
    expect(queryByLabelText('New')).toBeNull();
    expect(getByTestId('dot').children).toHaveLength(1);
  });

  it('yetişkinde 9’dan fazlası "9+" yazılır, ekran okuyucu tam sayıyı duyar', async () => {
    const { getByText, getByLabelText } = await render(<Indicator label="New messages" count={12} />, { audience: 'adult' });
    expect(getByText('9+')).toBeOnTheScreen();
    expect(getByLabelText('New messages: 12')).toBeOnTheScreen();
  });

  it('sayı sıfıra inince rozet son sayısıyla gider, "0" yazılmaz', async () => {
    const { update, queryByText, queryByLabelText, getByText } = await render(<Indicator label="New messages" count={2} />, { audience: 'adult' });
    await update(<Indicator label="New messages" count={0} />);
    expect(queryByText('0', { includeHiddenElements: true })).toBeNull();
    expect(getByText('2', { includeHiddenElements: true })).toBeTruthy();
    expect(queryByLabelText(/New messages/)).toBeNull();
    await update(<Indicator label="New messages" count={3} />);
    expect(getByText('3')).toBeOnTheScreen();
  });

  it('çocuk ekranında sayı yazılmaz, geliştirici uyarılır', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { queryByText, getByLabelText } = await render(<Indicator label="New stamps" count={3} />);
    expect(queryByText('3')).toBeNull();
    expect(getByLabelText('New stamps')).toBeOnTheScreen();
    expect(warn).toHaveBeenCalledTimes(1);
  });
});
