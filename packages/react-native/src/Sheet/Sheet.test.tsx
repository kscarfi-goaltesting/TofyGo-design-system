import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { pulledBy } from '../../test/pulled-by.ts';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { Text } from '../Text/Text.tsx';
import { Sheet } from './Sheet.tsx';

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };
const pull = (translationY: number, velocityY: number) => act(async () => fireGestureHandler(getByGestureTestId('overlay-drag'), [{ state: State.BEGAN }, { state: State.ACTIVE, translationY: 0 }, { translationY, velocityY }, { state: State.END, translationY, velocityY }]));
const words = (onOpenChange: (open: boolean) => void, open = true) => (
  <Sheet open={open} onOpenChange={onOpenChange} title="New words" size="md" testID="words" actions={<Button>Start</Button>}>
    <Text>suitcase, ticket, map</Text>
  </Sheet>
);

const wait = (ms: number) => act(async () => new Promise((done) => setTimeout(done, ms)));

describe('Sheet', () => {
  it('başlığını, içeriğini ve butonunu gösterir; en çok ekranın yarısıdır', async () => {
    const onOpenChange = jest.fn();
    const { getByRole, getByText, getByTestId } = await render(words(onOpenChange));
    await waitFor(() => expect(getByRole('heading', { name: 'New words', ...hidden })).toBeTruthy());
    expect(getByText('suitcase, ticket, map', hidden)).toBeTruthy();
    // Parmağı izleyen kutu panelin boyudur.
    expect(getByTestId('words', hidden).parent).toHaveStyle({ maxHeight: '50%' });
    await user.press(getByRole('button', { name: 'Close', ...hidden }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('hızla aşağı atılınca kapanır, az çekilince açık kalır', async () => {
    const onOpenChange = jest.fn();
    const { getByTestId } = await render(words(onOpenChange));
    await waitFor(() => expect(getByTestId('words', hidden)).toBeTruthy());
    await fireEvent(getByTestId('words', hidden), 'layout', { nativeEvent: { layout: { width: 390, height: 300 } } });
    await pull(10, 40);
    expect(onOpenChange).not.toHaveBeenCalled();
    await pull(60, 900);
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
  });

  it('uygulama kapatmazsa çekilen panel yerine döner', async () => {
    const onOpenChange = jest.fn();
    const { getByTestId } = await render(words(onOpenChange));
    await waitFor(() => expect(getByTestId('words', hidden)).toBeTruthy());
    await pull(300, 40);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    await wait(600);
    expect(pulledBy(getByTestId('words', hidden).parent!)).toBe(0);
  });

  it('kapanırken yeniden açılan panel de yerine döner', async () => {
    const { getByTestId, update } = await render(words(() => {}));
    await waitFor(() => expect(getByTestId('words', hidden)).toBeTruthy());
    await update(words(() => {}, false));
    await update(words(() => {}));
    await wait(600);
    expect(pulledBy(getByTestId('words', hidden).parent!)).toBe(0);
  });

  it('ekranın içinden açılınca da alttaki güvenli payı bırakır', async () => {
    const { getByTestId } = await render(
      <SafeAreaInsetsContext value={{ top: 59, right: 0, bottom: 34, left: 0 }}>
        <SafeAreaScreen>{words(jest.fn())}</SafeAreaScreen>
      </SafeAreaInsetsContext>,
    );
    await waitFor(() => expect(getByTestId('words', hidden)).toHaveStyle({ paddingBottom: 34 }));
  });
});
