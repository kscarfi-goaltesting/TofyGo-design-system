import { act, fireEvent } from '@testing-library/react-native';
import { getTokens } from '@tofygo/tokens/native';
import { processColor } from 'react-native';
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
    const { getAllByText } = await show(340, () => {});
    expect(getAllByText('London', { includeHiddenElements: true }).length).toBeGreaterThan(0);
  });

  it('kapanan sekmede ölçü 0 gelse de çizim yerinde durur', async () => {
    const { button, toJSON } = await show(600, () => {});
    const before = JSON.stringify(toJSON());
    await fireEvent(button.children.at(-1) as Element, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 0, height: 0 } } });
    expect(JSON.stringify(toJSON())).toBe(before);
  });

  it('dar yerde dört parmak dört ayrı tondadır', async () => {
    const { toJSON } = await show(340, () => {});
    const { day } = getTokens().cityWindow;
    const drawn = JSON.stringify(toJSON());
    expect(new Set(Object.values(day)).size).toBe(4);
    for (const tone of Object.values(day)) expect(drawn).toContain(`"payload":${processColor(tone) as number}`);
  });

  it('yastığa sığmayan ad patinin altına iner', async () => {
    const { getAllByText } = await show(340, () => {});
    const names = () => getAllByText('London', { includeHiddenElements: true });
    const before = names().length;
    await fireEvent(names()[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 60 } } });
    expect(names()).toHaveLength(before + 1);
    await fireEvent(names()[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 120, height: 30 } } });
    expect(names()).toHaveLength(before);
  });
});
