import { act, userEvent } from '@testing-library/react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { AccessibilityInfo } from 'react-native';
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

describe('PullToRefresh', () => {
  it('yeterince çekip bırakınca yeniler ve eşikte bir kez titrer', async () => {
    const onRefresh = jest.fn();
    const { onHaptic } = await render(list(false, onRefresh), adult);
    await pull(200);
    expect(onRefresh).toHaveBeenCalledTimes(1);
    expect(onHaptic.mock.calls).toEqual([['tap']]);
  });

  it('az çekince hiçbir şey olmaz', async () => {
    const onRefresh = jest.fn();
    const { onHaptic } = await render(list(false, onRefresh), adult);
    await pull(100);
    expect(onRefresh).not.toHaveBeenCalled();
    expect(onHaptic).not.toHaveBeenCalled();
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
