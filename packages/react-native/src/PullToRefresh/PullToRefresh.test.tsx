import { act, userEvent } from '@testing-library/react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { AccessibilityInfo } from 'react-native';
import { pulledBy } from '../../test/pulled-by.ts';
import { render } from '../../test/render.tsx';
import { Text } from '../Text/Text.tsx';
import { PullToRefresh } from './PullToRefresh.tsx';

const adult = { audience: 'adult' } as const;
const user = userEvent.setup();
const pull = (translationY: number) =>
  act(async () => fireGestureHandler(getByGestureTestId('pull'), [{ state: State.BEGAN }, { state: State.ACTIVE, translationY: 0 }, { translationY }, { state: State.END, translationY }]));
const list = (refreshing: boolean, onRefresh = () => {}) => (
  <PullToRefresh refreshing={refreshing} onRefresh={onRefresh}>
    <Text>Deniz</Text>
  </PullToRefresh>
);

const wait = (ms: number) => act(async () => new Promise((done) => setTimeout(done, ms)));

describe('PullToRefresh', () => {
  it('yeterince çekip bırakınca yeniler ve eşikte bir kez titrer', async () => {
    const onRefresh = jest.fn();
    const { play } = await render(list(false, onRefresh), adult);
    await pull(200);
    expect(onRefresh).toHaveBeenCalledTimes(1);
    expect(play.mock.calls).toEqual([['step']]);
  });

  it('bırakınca amblem yerinde kalır, gösterge onun üstünde belirir', async () => {
    const { getByText } = await render(list(false), adult);
    // Çizimin durduğu alan kelimesi değişse de aynıdır.
    const area = getByText('Pull to refresh', { includeHiddenElements: true }).parent!;
    const drawings = () => area.queryAll(({ type }) => type === 'RNSVGSvgView').length;
    const emblem = drawings();
    expect(emblem).toBeGreaterThan(0);
    await pull(200);
    expect(drawings()).toBe(emblem * 2);
  });

  it('az çekince hiçbir şey olmaz', async () => {
    const onRefresh = jest.fn();
    const { play } = await render(list(false, onRefresh), adult);
    await pull(100);
    expect(onRefresh).not.toHaveBeenCalled();
    expect(play).not.toHaveBeenCalled();
  });

  it('yenileme hiç başlamazsa sayfa yerine döner', async () => {
    const onRefresh = jest.fn();
    const { getByText } = await render(list(false, onRefresh), adult);
    await pull(200);
    expect(onRefresh).toHaveBeenCalledTimes(1);
    await wait(300);
    expect(pulledBy(getByText('Deniz'))).toBe(80);
    await wait(300);
    // Durum `act` bitince çizilir, dönüş ondan sonra oynar.
    await wait(400);
    expect(pulledBy(getByText('Deniz'))).toBe(0);
  });

  it('yenileme bir an sonra başlarsa sayfa bitene kadar aşağıda bekler', async () => {
    const { getByText, update } = await render(list(false), adult);
    await pull(200);
    await wait(100);
    await update(list(true));
    await wait(1200);
    expect(pulledBy(getByText('Deniz'))).toBe(80);
    await update(list(false));
    await wait(600);
    expect(pulledBy(getByText('Deniz'))).toBe(0);
  });

  it('görünen buton da yeniler; sürerken basılmaz, bitince söylenir', async () => {
    const onRefresh = jest.fn();
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    say.mockClear();
    const { getByRole, getByText, queryByText, update } = await render(list(false, onRefresh), adult);
    expect(queryByText('Up to date')).toBeNull();
    await user.press(getByRole('button', { name: 'Refresh' }));
    expect(onRefresh).toHaveBeenCalledTimes(1);
    await update(list(true, onRefresh));
    await user.press(getByRole('button', { name: 'Refreshing' }));
    expect(onRefresh).toHaveBeenCalledTimes(1);
    await update(list(false, onRefresh));
    expect(getByText('Up to date')).toBeTruthy();
    expect(say.mock.calls.map(([text]) => text)).toEqual(['Refreshing', 'Up to date']);
    say.mockRestore();
  });
});
