import { act, fireEvent } from '@testing-library/react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { RangeSlider } from './RangeSlider.tsx';

const layout = { nativeEvent: { layout: { width: 328, height: 48, x: 0, y: 0 } } };
const drag = (from: number, to: number) =>
  act(async () =>
    fireGestureHandler(getByGestureTestId('slider-drag'), [
      { state: State.BEGAN, x: from },
      // Sürükleme başlarken telefon da tarayıcı da `translationX` değerini sıfırdan başlatır.
      { state: State.ACTIVE, x: from + Math.sign(to - from) * 4, translationX: 0 },
      { x: to, translationX: to - from },
      { state: State.END, x: to, translationX: to - from },
    ]),
  );

describe('RangeSlider', () => {
  it('iki topuz ayrı adla okunur, birbirini sınırlar', async () => {
    const { getByRole } = await render(<RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 12]} />);
    expect(getByRole('slider', { name: 'Ages, From' })).toHaveAccessibilityValue({ min: 8, max: 12, now: 9 });
    expect(getByRole('slider', { name: 'Ages, To' })).toHaveAccessibilityValue({ min: 9, max: 15, now: 12 });
  });

  it('tutulan topuz öbürünü geçmez', async () => {
    const onChangeEnd = jest.fn();
    const { getByTestId } = await render(<RangeSlider testID="range" label="Minutes" defaultValue={[20, 60]} onChangeEnd={onChangeEnd} />);
    await fireEvent(getByTestId('range-lane'), 'layout', layout);
    await drag(14 + 60, 14 + 290);
    expect(onChangeEnd.mock.calls).toEqual([[[60, 60]]]);
  });

  it('uçta üst üste duran topuzlardan çekilen yöndeki gider', async () => {
    const onChangeEnd = jest.fn();
    const { getByTestId } = await render(<RangeSlider testID="range" label="Minutes" defaultValue={[100, 100]} onChangeEnd={onChangeEnd} />);
    await fireEvent(getByTestId('range-lane'), 'layout', layout);
    await drag(314, 164);
    expect(onChangeEnd.mock.calls).toEqual([[[50, 100]]]);
  });

  it.each(['light', 'dark'] as const)('kapalıyken seçilen kısım şeritten ayrılır, topuz soluklaşır (%s)', async (theme) => {
    const { slider } = getTokens({ theme });
    const screen = await render(<RangeSlider label="Ages" min={8} max={15} defaultValue={[9, 12]} disabled />, { theme });
    const drawn = JSON.stringify(screen.toJSON());
    for (const color of [slider.full.disabled, slider.empty.disabled, slider.knob.disabled]) expect(drawn).toContain(`"backgroundColor":"${color}"`);
    expect(slider.full.disabled).not.toBe(slider.empty.disabled);
    if (theme === 'dark') expect(drawn).not.toContain(`"backgroundColor":"${slider.knob.default}"`);
  });
});
