import { act, fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { CityWindow } from './CityWindow.tsx';

type Element = Parameters<typeof fireEvent>[0];

/** Pencere kendi genişliğini ölçer; testte ölçüyü biz veririz. */
async function show(width: number, enter: () => void, options?: Parameters<typeof render>[1]) {
  const view = await render(<CityWindow city="london" label="Open London" onEnter={enter} />, options);
  const button = view.getByRole('button', { name: 'Open London' });
  await fireEvent(button.children.at(-1) as Element, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: width * 0.8 } } });
  return { ...view, button };
}

describe('CityWindow', () => {
  afterEach(() => jest.useRealTimers());

  it('dokununca 3000 ms içinde parmağın içine girilir', async () => {
    jest.useFakeTimers();
    const enter = jest.fn();
    const { button } = await show(600, enter);
    await fireEvent.press(button);
    await act(() => jest.advanceTimersByTimeAsync(2900));
    expect(enter).not.toHaveBeenCalled();
    await act(() => jest.advanceTimersByTimeAsync(200));
    expect(enter).toHaveBeenCalledTimes(1);
  });

  it('ikinci dokunuş beklemeden bitirir', async () => {
    const enter = jest.fn();
    const { button } = await show(600, enter);
    await fireEvent.press(button);
    await fireEvent(button, 'startShouldSetResponderCapture');
    expect(enter).toHaveBeenCalledTimes(1);
  });

  it('dar yerde düz pati kalır, şehrin adı yazar', async () => {
    const { getByText } = await show(340, () => {});
    expect(getByText('London', { includeHiddenElements: true })).toBeTruthy();
  });
});
