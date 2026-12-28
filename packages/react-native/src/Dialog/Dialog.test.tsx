import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { escapeOf } from '../../test/escape-of.ts';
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
    // Geri tuşu ve VoiceOver'ın kapatma hareketi yine çalışır.
    await fireEvent(escapeOf(getByText('Delete Class 4B?', hidden)), 'accessibilityEscape');
    expect(onOpenChange.mock.calls).toEqual([[false]]);
  });

  it('kapanırken klavyenin ya da ekran okuyucunun ikinci basışı işi yinelemez', async () => {
    const save = jest.fn();
    const Save = () => {
      const [open, setOpen] = useState(true);
      const finish = () => {
        save();
        setOpen(false);
      };
      return <Dialog open={open} onOpenChange={setOpen} title="Save the class?" actions={<Button onPress={finish}>Save</Button>} />;
    };
    const { findByRole } = await render(<Save />, { audience: 'adult' });
    const button = await findByRole('button', { name: 'Save', ...hidden });
    // Android bu basışları `click` olarak yollar: dokunuşa kapalı panel onları durdurmaz.
    await fireEvent(button, 'click', { nativeEvent: {} });
    await fireEvent(button, 'click', { nativeEvent: {} });
    expect(save).toHaveBeenCalledTimes(1);
  });

  it('kapanınca okuyucunun imleci onu açan butona döner', async () => {
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    const Page = () => {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button testID="ask" onPress={() => setOpen(true)}>
            Delete
          </Button>
          {dialog(open, setOpen)}
        </>
      );
    };
    const { getByRole, getByTestId, queryByText } = await render(<Page />, { audience: 'adult' });
    const focused = () => (focus.mock.lastCall![0] as unknown as { props?: { testID?: string } }).props?.testID;
    await user.press(getByTestId('ask'));
    await waitFor(() => expect(getByRole('heading', { name: 'Delete Class 4B?', ...hidden })).toBeTruthy());
    await user.press(getByRole('button', { name: 'Close', ...hidden }));
    await waitFor(() => expect(queryByText('Delete Class 4B?', hidden)).toBeNull());
    expect(focused()).toBe('ask');
    focus.mockRestore();
  });

  it('kapanırken son göründüğü hâliyle gider: aynı anda temizlenen seçim başlığını değiştirmez', async () => {
    const at = (open: boolean, count: number) => <Dialog open={open} onOpenChange={() => {}} title={`Give a task to ${count} children`} actions={<Button>{`Send to ${count}`}</Button>} />;
    const { getByText, queryByText, update } = await render(at(true, 2), { audience: 'adult' });
    await waitFor(() => expect(getByText('Give a task to 2 children', hidden)).toBeTruthy());
    await update(at(false, 6));
    expect(getByText('Give a task to 2 children', hidden)).toBeTruthy();
    expect(getByText('Send to 2', hidden)).toBeTruthy();
    await waitFor(() => expect(queryByText(/Give a task/, hidden)).toBeNull());
    await update(at(true, 6));
    await waitFor(() => expect(getByText('Give a task to 6 children', hidden)).toBeTruthy());
  });
});
