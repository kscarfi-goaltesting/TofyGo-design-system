import { hasCharacter } from '@ds/brand';
import { windowLabel } from '@ds/core';
import { act, fireEvent } from '@testing-library/react-native';
import { getTokens } from '@ds/tokens/native';
import { processColor, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { CityWindow } from './CityWindow.tsx';

type Element = Parameters<typeof fireEvent>[0];
/** Pencere butonun ölçülen parçasıdır. Ad alta indiyse son çocuk değildir. */
const sceneOf = (button: Element) => button.children.find((child) => typeof child !== 'string' && child.props.onLayout) as Element;

/** Pencere kendi genişliğini ölçer; testte ölçüyü biz veririz. */
async function show(width: number, enter: () => void, options?: Parameters<typeof render>[1]) {
  const view = await render(<CityWindow city="london" label="Open London" onEnter={enter} />, options);
  const button = view.getByRole('button', { name: 'Open London' });
  await fireEvent(sceneOf(button), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: width * 0.8 } } });
  return { ...view, button };
}

describe('CityWindow', () => {
  afterEach(() => jest.useRealTimers());

  it('dokununca 3000 ms içinde parçanın içine girilir', async () => {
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

  it('şehre girilirken ad silinir: büyüyen yazı pencerenin kenarında kesilmez', async () => {
    // Amblemi yazıya yer bırakmayan markada ad hep altta durur, pencereyle büyümez.
    if (!windowLabel) return;
    const { button, getAllByText } = await show(600, () => {});
    /** Pencerenin içindeki adın kutusu: adı ölçen görünmez kopyayı da o taşır. */
    const label = () => styleOf(getAllByText('London', { includeHiddenElements: true })[0]!.parent!.parent!);
    // Ad, eni ve boyu ölçülünce görünür.
    for (const text of getAllByText('London', { includeHiddenElements: true })) await fireEvent(text, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 60, height: 24 } } });
    expect(label().opacity).toBeUndefined();
    await fireEvent.press(button);
    expect(label().animationName).toEqual([expect.objectContaining({ to: { opacity: 0 } })]);
    // Dokunuş hareketi bitirir: içeride ad görünmez.
    await fireEvent(button, 'startShouldSetResponderCapture');
    expect(label()).toMatchObject({ opacity: getTokens().opacity.hidden });
  });

  it('hareketin bittiği anda dokunulursa da bir kez içeri girilir', async () => {
    jest.useFakeTimers();
    const enter = jest.fn();
    const { button, container } = await show(600, enter);
    await fireEvent.press(button);
    const [screen] = container.queryAll((node) => Boolean(node.props.onStartShouldSetResponderCapture));
    await act(async () => {
      jest.advanceTimersByTime(getTokens().motion.enter.duration);
      (screen!.props.onStartShouldSetResponderCapture as () => void)();
    });
    expect(enter).toHaveBeenCalledTimes(1);
  });

  it('dar yerde düz amblem kalır, şehrin adı yazar', async () => {
    const { getAllByText } = await show(340, () => {});
    expect(getAllByText('London', { includeHiddenElements: true }).length).toBeGreaterThan(0);
  });

  it('dar yerde karakter pencerenin bir ucundan girer, öbür ucundan çıkar', async () => {
    const enter = jest.fn();
    const { button, queryByTestId } = await show(340, enter);
    await fireEvent.press(button);
    // Maskotu olmayan markada beklenecek yürüyüş yoktur, kapı hemen açılır.
    expect(enter).toHaveBeenCalledTimes(hasCharacter ? 0 : 1);
    const drawing = queryByTestId('lottie', { includeHiddenElements: true });
    expect(drawing !== null).toBe(hasCharacter);
    if (!drawing) return;
    const widths: unknown[] = [];
    for (let node = drawing.parent; node && node !== button; node = node.parent) widths.push(StyleSheet.flatten(node.props.style as object)?.['width' as never]);
    expect(widths.filter((width) => width !== undefined && width !== '100%')).toEqual([]);
    await fireEvent(drawing, 'animationFinish', false);
    expect(enter).toHaveBeenCalledTimes(1);
  });

  it('kapanan sekmede ölçü 0 gelse de çizim yerinde durur', async () => {
    const { button, toJSON } = await show(600, () => {});
    const before = JSON.stringify(toJSON());
    await fireEvent(sceneOf(button), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 0, height: 0 } } });
    expect(JSON.stringify(toJSON())).toBe(before);
  });

  it('dar yerde dört parça dört ayrı tondadır', async () => {
    const { toJSON } = await show(340, () => {});
    const { day } = getTokens().cityWindow;
    const drawn = JSON.stringify(toJSON());
    expect(new Set(Object.values(day)).size).toBe(4);
    for (const tone of Object.values(day)) expect(drawn).toContain(`"payload":${processColor(tone) as number}`);
  });

  it('dar pencerenin amblemi koyu temada temanın kendi renklerindedir', async () => {
    const { toJSON } = await show(300, () => {}, { theme: 'dark' });
    const [light, dark] = [getTokens({ theme: 'light' }).cityWindow.day, getTokens({ theme: 'dark' }).cityWindow.day];
    const drawn = JSON.stringify(toJSON());
    expect(dark.evening).not.toBe(light.evening);
    expect(drawn).toContain(`"payload":${processColor(dark.evening) as number}`);
    expect(drawn).not.toContain(`"payload":${processColor(light.evening) as number}`);
  });

  it('gövdeye sığmayan ad amblemin altına iner', async () => {
    const { getAllByText } = await show(340, () => {});
    const names = () => getAllByText('London', { includeHiddenElements: true });
    const before = names().length;
    await fireEvent(names()[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 60 } } });
    // Gövdesi olmayan amblemde ad baştan alttadır.
    expect(names()).toHaveLength(before + (windowLabel ? 1 : 0));
    await fireEvent(names()[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 120, height: 30 } } });
    expect(names()).toHaveLength(before);
  });
});
