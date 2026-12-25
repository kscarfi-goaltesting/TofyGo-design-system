import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { createToastQueue, resetWarnings, type ToastContent } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import type { TestInstance } from 'test-renderer';
import { escapeOf } from '../../test/escape-of.ts';
import { render } from '../../test/render.tsx';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { Button } from '../Button/Button.tsx';
import { Dialog } from '../Dialog/Dialog.tsx';
import { pickStage, putLayer, type StageLayer } from '../internal/toast-stage.ts';
import { Sheet } from '../Sheet/Sheet.tsx';
import { Text } from '../Text/Text.tsx';
import { ToastProvider, useToast } from './Toast.tsx';

const user = userEvent.setup();

function Save({ content = { title: 'Report saved', tone: 'correct' } as ToastContent }: { content?: ToastContent }) {
  const toast = useToast();
  return <Button onPress={() => toast.show(content)}>Save</Button>;
}

const hidden = { includeHiddenElements: true };
/** Öğenin çizildiği pencere. Kökte `null`. */
const windowOf = (item: TestInstance): string | null => {
  for (let node: TestInstance | null = item; node; node = node.parent) if (node.type === 'Modal') return String(node.props['aria-label']);
  return null;
};
const layered = (queue: ReturnType<typeof createToastQueue<ToastContent>>, dialog: boolean, sheet = false) => (
  <ToastProvider queue={queue}>
    <Dialog open={dialog} onOpenChange={() => {}} title="Class">
      <Sheet open={sheet} onOpenChange={() => {}} title="Words">
        <Text>First words</Text>
      </Sheet>
    </Dialog>
  </ToastProvider>
);
const show = (queue: ReturnType<typeof createToastQueue<ToastContent>>) => act(async () => void queue.show({ title: 'Report saved' }));
const wait = (ms: number) => act(async () => new Promise((done) => setTimeout(done, ms)));

describe('Toast', () => {
  let queue = createToastQueue<ToastContent>();
  beforeEach(() => {
    queue = createToastQueue<ToastContent>();
  });
  // Bekleyen süre testi açık tutmasın.
  afterEach(() => act(async () => queue.clear()));

  it('gösterilince belirir, okuyucuya söylenir ve ses verir; kapatınca gider', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const { getByRole, getByText, queryByText, play } = await render(<ToastProvider><Save /></ToastProvider>);
    await user.press(getByRole('button', { name: 'Save' }));
    expect(getByText('Report saved')).toBeTruthy();
    expect(say).toHaveBeenCalledWith('Done: Report saved', { queue: true });
    expect(play).toHaveBeenCalledWith('notice');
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

  it('hata okunup kapatılana kadar durur; uygulama süre verdiyse o geçerlidir', async () => {
    const failed = { title: 'The report was not saved', tone: 'danger' } as const;
    const pause = jest.spyOn(queue, 'pause');
    const { getByText, queryByText } = await render(<ToastProvider queue={queue}><Text>Page</Text></ToastProvider>, { audience: 'adult' });
    await act(async () => void queue.show(failed));
    expect(getByText(failed.title)).toBeTruthy();
    expect(pause).toHaveBeenCalledWith('focus');
    await act(async () => queue.clear());
    await waitFor(() => expect(queryByText(failed.title)).toBeNull());
    pause.mockClear();
    await act(async () => void queue.show(failed, { duration: 60_000 }));
    expect(getByText(failed.title)).toBeTruthy();
    expect(pause).not.toHaveBeenCalled();
  });

  it('kitlesini çağıran ekrandan alır: çocuk ekranından gelen kırmızı haber uyarır, yetişkininki uyarmaz', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const failed = { title: 'The report was not saved', tone: 'danger' } as const;
    for (const [root, screen, warned] of [['adult', 'child', 1], ['child', 'adult', 0]] as const) {
      resetWarnings();
      warn.mockClear();
      const { getByRole, getByText, unmount } = await render(
        <ToastProvider>
          <AppProvider audience={screen}>
            <Save content={failed} />
          </AppProvider>
        </ToastProvider>,
        { audience: root },
      );
      await user.press(getByRole('button', { name: 'Save' }));
      expect(StyleSheet.flatten(getByText(failed.title).props.style).fontSize).toBe(getTokens({ audience: screen }).notice.type.title.fontSize);
      expect([root, screen, warn.mock.calls.length]).toEqual([root, screen, warned]);
      await unmount();
    }
    warn.mockRestore();
  });

  it('yukarı itilince gider', async () => {
    const { getByText } = await render(<ToastProvider queue={queue}><Text>Page</Text></ToastProvider>);
    await act(async () => void queue.show({ title: 'Report saved' }, { duration: null }));
    expect(getByText('Report saved')).toBeTruthy();
    await act(async () => fireGestureHandler(getByGestureTestId('toast-drag'), [{ state: State.BEGAN }, { state: State.ACTIVE, translationY: 0 }, { translationY: -40, velocityY: -900 }, { state: State.END, translationY: -40, velocityY: -900 }]));
    await waitFor(() => expect(queue.get().current).toBeNull());
  });

  it('açık pencere varken onun içinde çizilir, yalnızca bir kez', async () => {
    const { getAllByText } = await render(layered(queue, true));
    await show(queue);
    expect(getAllByText('Report saved', hidden).map(windowOf)).toEqual(['Class']);
  });

  it('iç içe pencerelerde en üsttekinde çizilir', async () => {
    const { getAllByText } = await render(layered(queue, true, true));
    await show(queue);
    expect(getAllByText('Report saved', hidden).map(windowOf)).toEqual(['Words']);
  });

  it('ekrandayken pencere açılıp kapanınca yer değiştirir; süresi, sesi ve cümlesi baştan başlamaz', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    say.mockClear();
    const { getByText, queryByText, update, play } = await render(layered(queue, false));
    await act(async () => void queue.show({ title: 'Report saved' }, { duration: 1500 }));
    expect(windowOf(getByText('Report saved'))).toBeNull();
    await wait(400);
    await update(layered(queue, true));
    expect(windowOf(getByText('Report saved', hidden))).toBe('Class');
    await update(layered(queue, false));
    await wait(400);
    expect(windowOf(getByText('Report saved'))).toBeNull();
    expect(play.mock.calls).toEqual([['notice']]);
    expect(say.mock.calls.filter(([text]) => text === 'Report saved')).toHaveLength(1);
    await wait(1200);
    expect(queryByText('Report saved')).toBeNull();
    say.mockRestore();
  });

  it('görünmüş haber kapanan pencereyle iner, kapanırken gelen haber doğrudan köke gelir', () => {
    const layer = (id: string, closing = false, parent: string | null = null): StageLayer => ({ id, closing, parent });
    expect(pickStage([layer('a', true)], 'a', true)).toBe('a');
    expect(pickStage([layer('a', true)], 'a', false)).toBeNull();
    expect(pickStage([layer('a', true)], null, true)).toBeNull();
    expect(pickStage([layer('a'), layer('b', true)], 'b', true)).toBe('b');
    expect(pickStage([layer('a', true), layer('b')], 'a', true)).toBe('b');
    expect(pickStage([], 'a', true)).toBeNull();
    // React içteki katmanı önce yazar.
    expect(putLayer([layer('in', false, 'out')], layer('out')).map(({ id }) => id)).toEqual(['out', 'in']);
  });

  it('VoiceOver’ın kapatma hareketi haberi kapatır', async () => {
    const { getByText } = await render(<ToastProvider queue={queue}><Text>Page</Text></ToastProvider>);
    await show(queue);
    await fireEvent(escapeOf(getByText('Report saved')), 'accessibilityEscape');
    expect(queue.get().current).toBeNull();
  });
});
