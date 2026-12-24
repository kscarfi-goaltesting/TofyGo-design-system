import { userEvent, waitFor } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Text } from '../Text/Text.tsx';
import { Popover } from './Popover.tsx';

const user = userEvent.setup();

describe('Popover', () => {
  it('butonuyla açılır, kapatma butonuyla kapanır', async () => {
    const onOpenChange = jest.fn();
    const { getByRole, getByText, queryByText } = await render(
      <Popover trigger={<Button>About this word</Button>} title="Suitcase" onOpenChange={onOpenChange}>
        <Text>You put your clothes in it.</Text>
      </Popover>,
    );
    const button = getByRole('button', { name: 'About this word' });
    expect(button).toBeCollapsed();
    expect(queryByText('You put your clothes in it.')).toBeNull();
    await user.press(button);
    await waitFor(() => expect(getByText('You put your clothes in it.', { includeHiddenElements: true })).toBeTruthy());
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    await user.press(getByRole('button', { name: 'Close', includeHiddenElements: true }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    await waitFor(() => expect(queryByText('You put your clothes in it.', { includeHiddenElements: true })).toBeNull());
  });

  it('dışarıdan yönetilir', async () => {
    const onOpenChange = jest.fn();
    const { getByRole, getByText } = await render(
      <Popover trigger={<Button>About this word</Button>} title="Suitcase" open onOpenChange={onOpenChange}>
        <Text>You put your clothes in it.</Text>
      </Popover>,
    );
    await waitFor(() => expect(getByText('Suitcase', { includeHiddenElements: true })).toBeTruthy());
    await user.press(getByRole('button', { name: 'Close', includeHiddenElements: true }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(getByText('Suitcase', { includeHiddenElements: true })).toBeTruthy();
  });
});
