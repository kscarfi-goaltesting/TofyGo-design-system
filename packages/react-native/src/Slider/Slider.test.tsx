import { act, fireEvent } from '@testing-library/react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { render } from '../../test/render.tsx';
import { Slider } from './Slider.tsx';

/** `md` topuzu 28 px: şerit 328 px olunca topuzun yolu 300 px'tir. */
const layout = { nativeEvent: { layout: { width: 328, height: 48, x: 0, y: 0 } } };
const drag = (from: number, to: number, end: State = State.END) =>
  act(async () =>
    fireGestureHandler(getByGestureTestId('slider-drag'), [
      { state: State.BEGAN, x: from },
      // Sürükleme başlarken telefon da tarayıcı da `translationX` değerini sıfırdan başlatır.
      { state: State.ACTIVE, x: from + Math.sign(to - from) * 4, translationX: 0 },
      { x: (from + to) / 2, translationX: (to - from) / 2 },
      { x: to, translationX: to - from },
      { state: end, x: to, translationX: to - from },
    ]),
  );

describe('Slider', () => {
  it('adı, sınırları ve değeri okunur', async () => {
    const { getByRole } = await render(<Slider label="Daily goal" min={5} max={30} step={5} defaultValue={10} formatValue={(value) => `${value} minutes`} />);
    expect(getByRole('slider', { name: 'Daily goal' })).toHaveAccessibilityValue({ min: 5, max: 30, now: 10, text: '10 minutes' });
  });

  it('sürükleyince değer değişir, her adım hissedilir; bırakınca bir kez bildirilir', async () => {
    const onChange = jest.fn();
    const onChangeEnd = jest.fn();
    const { getByRole, getByTestId, play } = await render(<Slider testID="goal" label="Daily goal" min={0} max={4} defaultValue={2} onChange={onChange} onChangeEnd={onChangeEnd} />);
    await fireEvent(getByTestId('goal-lane'), 'layout', layout);
    // Topuzun ortası 14 + 150. On piksel sağından tutulur, topuz sıçramaz.
    await drag(174, 174 + 150);
    expect(onChange.mock.calls.map(([value]) => value)).toEqual([3, 4]);
    expect(onChangeEnd.mock.calls).toEqual([[4]]);
    expect(play.mock.calls.flat()).toEqual(['step', 'step', 'select']);
    expect(getByRole('slider')).toHaveAccessibilityValue({ now: 4 });
  });

  it('şeride dokununca topuz oraya gider', async () => {
    const onChangeEnd = jest.fn();
    const { getByTestId } = await render(<Slider testID="volume" label="Volume" defaultValue={0} onChangeEnd={onChangeEnd} />);
    await fireEvent(getByTestId('volume-lane'), 'layout', layout);
    await act(async () => fireGestureHandler(getByGestureTestId('slider-tap'), [{ state: State.BEGAN, x: 164 }, { state: State.ACTIVE, x: 164 }, { state: State.END, x: 164 }]));
    expect(onChangeEnd.mock.calls).toEqual([[50]]);
  });

  it('yarıda kalan sürükleme başladığı değere döner', async () => {
    const onChange = jest.fn();
    const onChangeEnd = jest.fn();
    const { getByTestId } = await render(<Slider testID="volume" label="Volume" defaultValue={50} onChange={onChange} onChangeEnd={onChangeEnd} />);
    await fireEvent(getByTestId('volume-lane'), 'layout', layout);
    await drag(164, 264, State.CANCELLED);
    expect(onChange).toHaveBeenLastCalledWith(50);
    expect(onChangeEnd).not.toHaveBeenCalled();
  });

  it('ekran okuyucu artırıp azaltır; kapalıyken değişmez', async () => {
    const onChangeEnd = jest.fn();
    const step = (actionName: string) => ({ nativeEvent: { actionName } });
    const { getByRole, rerender } = await render(<Slider label="Volume" defaultValue={50} onChangeEnd={onChangeEnd} />);
    await fireEvent(getByRole('slider'), 'accessibilityAction', step('increment'));
    await fireEvent(getByRole('slider'), 'accessibilityAction', step('decrement'));
    await fireEvent(getByRole('slider'), 'accessibilityAction', step('decrement'));
    expect(onChangeEnd.mock.calls).toEqual([[55], [50], [45]]);
    await rerender(<Slider label="Volume" defaultValue={50} onChangeEnd={onChangeEnd} disabled />);
    expect(getByRole('slider')).toBeDisabled();
    await fireEvent(getByRole('slider'), 'accessibilityAction', step('increment'));
    expect(onChangeEnd).toHaveBeenCalledTimes(3);
  });
});
