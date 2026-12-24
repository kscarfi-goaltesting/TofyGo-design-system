import { act, userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { createToastQueue, type ToastContent } from '@tofygo/core';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Text } from '../Text/Text.tsx';
import { ToastProvider, useToast } from './Toast.tsx';

const user = userEvent.setup();

function Save({ content = { title: 'Report saved', tone: 'correct' } as ToastContent }: { content?: ToastContent }) {
  const toast = useToast();
  return <Button onPress={() => toast.show(content)}>Save</Button>;
}

describe('Toast', () => {
  it('gösterilince belirir, okuyucuya söylenir ve ses verir; kapatınca gider', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const { getByRole, getByText, queryByText, onSound } = await render(<ToastProvider><Save /></ToastProvider>);
    await user.press(getByRole('button', { name: 'Save' }));
    expect(getByText('Report saved')).toBeTruthy();
    expect(say).toHaveBeenCalledWith('Done: Report saved', { queue: true });
    expect(onSound).toHaveBeenCalledWith('notification');
    await user.press(getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(queryByText('Report saved')).toBeNull());
    say.mockRestore();
  });

  it('içindeki iş çalışır ve haberi kapatır', async () => {
    const onPress = jest.fn();
    const { getByRole, queryByText } = await render(<ToastProvider><Save content={{ title: 'Class 4B deleted', action: { label: 'Bring it back', onPress } }} /></ToastProvider>);
    await user.press(getByRole('button', { name: 'Save' }));
    await user.press(getByRole('button', { name: 'Bring it back' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(queryByText('Class 4B deleted')).toBeNull());
  });

  it('yukarı itilince gider', async () => {
    const queue = createToastQueue<ToastContent>();
    const { getByText } = await render(<ToastProvider queue={queue}><Text>Page</Text></ToastProvider>);
    await act(async () => void queue.show({ title: 'Report saved' }, { duration: null }));
    expect(getByText('Report saved')).toBeTruthy();
    await act(async () => fireGestureHandler(getByGestureTestId('toast-drag'), [{ state: State.BEGAN }, { state: State.ACTIVE, translationY: 0 }, { translationY: -40, velocityY: -900 }, { state: State.END, translationY: -40, velocityY: -900 }]));
    await waitFor(() => expect(queue.get().current).toBeNull());
  });
});
