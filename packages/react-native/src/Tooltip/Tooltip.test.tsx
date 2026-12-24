import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { PrinterIcon } from '@tofygo/icons';
import { render } from '../../test/render.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Tooltip } from './Tooltip.tsx';

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };

describe('Tooltip', () => {
  it('bilgi butonuna dokununca açılır, dışarı dokununca kapanır', async () => {
    const { getByRole, getByText, getByTestId, queryByText } = await render(<Tooltip content="One stamp for each city." />);
    const button = getByRole('button', { name: 'More info' });
    expect(button).toHaveProp('accessibilityHint', 'One stamp for each city.');
    await user.press(button);
    await waitFor(() => expect(getByText('One stamp for each city.', hidden)).toBeTruthy());
    await fireEvent(getByTestId('overlay-outside', hidden), 'responderRelease');
    await waitFor(() => expect(queryByText('One stamp for each city.', hidden)).toBeNull());
  });

  it('iş yapan butonda uzun basınca açılır, kısa dokunuş işi yapar', async () => {
    const onPress = jest.fn();
    const { getByRole, getByText, queryByText } = await render(
      <Tooltip content="Prints both sides of the page.">
        <IconButton icon={PrinterIcon} label="Print" onPress={onPress} />
      </Tooltip>,
    );
    await user.press(getByRole('button', { name: 'Print' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(queryByText('Prints both sides of the page.', hidden)).toBeNull();
    await fireEvent(getByRole('button', { name: 'Print' }), 'longPress');
    await waitFor(() => expect(getByText('Prints both sides of the page.', hidden)).toBeTruthy());
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
