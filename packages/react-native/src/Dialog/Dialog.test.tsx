import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Dialog } from './Dialog.tsx';

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };
const dialog = (open: boolean, onOpenChange: (open: boolean) => void, closeOnOutsidePress = true) => (
  <Dialog open={open} onOpenChange={onOpenChange} title="Delete Class 4B?" description="Its reports are deleted too." closeOnOutsidePress={closeOnOutsidePress} actions={<Button>Keep class</Button>} />
);

describe('Dialog', () => {
  it('açıkken içeriğini gösterir, kapatma butonu ve dışarısı kapatır', async () => {
    const onOpenChange = jest.fn();
    const { getByRole, getByText, getByTestId, queryByText, update } = await render(dialog(true, onOpenChange), { audience: 'adult' });
    await waitFor(() => expect(getByRole('heading', { name: 'Delete Class 4B?', ...hidden })).toBeTruthy());
    expect(getByText('Its reports are deleted too.', hidden)).toBeTruthy();
    expect(getByRole('button', { name: 'Keep class', ...hidden })).toBeTruthy();
    await user.press(getByRole('button', { name: 'Close', ...hidden }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    await fireEvent(getByTestId('overlay-outside', hidden), 'responderRelease');
    expect(onOpenChange).toHaveBeenCalledTimes(2);
    await update(dialog(false, onOpenChange));
    await waitFor(() => expect(queryByText('Delete Class 4B?', hidden)).toBeNull());
  });

  it('istenirse dışarıya dokunmak kapatmaz', async () => {
    const onOpenChange = jest.fn();
    const { getByTestId, getByText } = await render(dialog(true, onOpenChange, false), { audience: 'adult' });
    await waitFor(() => expect(getByText('Delete Class 4B?', hidden)).toBeTruthy());
    await fireEvent(getByTestId('overlay-outside', hidden), 'responderRelease');
    expect(onOpenChange).not.toHaveBeenCalled();
  });
});
