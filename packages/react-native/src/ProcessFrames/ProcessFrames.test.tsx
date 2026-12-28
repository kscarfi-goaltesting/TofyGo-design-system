import { AccessibilityInfo, Dimensions, StyleSheet } from 'react-native';
import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { timing } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { ProcessFrames, type ProcessFramesProps } from './ProcessFrames.tsx';

const frame = (id: string) => ({ id, source: '', alt: `picture ${id}` });
const answer = ['a', 'b', 'c', 'd'];
const props = (order: string, extra: Partial<ProcessFramesProps> = {}): ProcessFramesProps => ({ label: 'How it grows', frames: [...order].map(frame), answer, ...extra });
/** Kareler 100 px arayla alt alta durur. */
const measure = async (items: Parameters<typeof fireEvent>[0][]) => {
  for (const [index, item] of items.entries()) await fireEvent(item, 'layout', { nativeEvent: { layout: { x: 0, y: index * 100, width: 340, height: 90 } } });
};
const drag = (to: number, end: State = State.END) =>
  act(async () =>
    fireGestureHandler(getByGestureTestId('frames-drag'), [
      { state: State.BEGAN, x: 20, y: 20 },
      { state: State.ACTIVE, x: 20, y: 20, translationX: 0, translationY: 0 },
      { x: 20, y: 20 + to, translationX: 0, translationY: to },
      { state: end, x: 20, y: 20 + to, translationX: 0, translationY: to },
    ]),
  );

describe('ProcessFrames', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('okunan süreçte numara görünür ve adım okunur', async () => {
    const { getByLabelText, getByText, queryByRole } = await render(<ProcessFrames label="How it grows" frames={[{ ...frame('a'), caption: 'It rains.' }, { ...frame('b'), caption: 'It grows.' }]} />);
    expect(getByLabelText('How it grows')).toBeOnTheScreen();
    expect(getByLabelText('Step 2')).toBeOnTheScreen();
    expect(getByText('2', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(queryByRole('button')).toBeNull();
  });

  it('yanlış sıra denetlenince tek nota ister; ekranla birlikte gelen sonuç sessizdir', async () => {
    const { getByRole, play, update } = await render(<ProcessFrames {...props('dabc', { checked: true })} />);
    expect(play).not.toHaveBeenCalled();
    await update(<ProcessFrames {...props('dabc', { checked: false })} />);
    await userEvent.press(getByRole('button', { name: 'Move later: picture d' }));
    play.mockClear();
    await update(<ProcessFrames {...props('dabc', { checked: true })} />);
    expect(play.mock.calls.map(([moment]) => moment)).toEqual(['not-yet']);
  });

  it('sıralamada numara görünmez, kare butonla taşınır ve yeni yeri duyurulur', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const onOrder = jest.fn();
    const { getByRole, queryByText } = await render(<ProcessFrames {...props('bacd', { onOrder })} />);
    expect(queryByText('1')).toBeNull();
    await userEvent.press(getByRole('button', { name: 'Move later: picture b' }));
    expect(onOrder.mock.calls).toEqual([[answer]]);
    expect(say).toHaveBeenCalledWith('Place 2 of 4: picture b', { queue: true });
    say.mockRestore();
  });

  it('taşınan kare ötekilerin üstünden kalkık geçer, varınca iner; azaltılmış harekette yol yoktur', async () => {
    const { layer, scale } = getTokens();
    for (const motion of ['auto', 'reduce'] as const) {
      const { container, getByRole, getAllByLabelText, unmount } = await render(<ProcessFrames {...props('bacd')} />, { motion });
      const lifted = () => container.queryAll((node) => (styleOf(node).transform as { scale?: number }[] | undefined)?.[0]?.scale === 1 / scale.page).length;
      const above = () => getAllByLabelText(/^Place/).map((item) => styleOf(item).zIndex === layer.raised);
      jest.useFakeTimers();
      await fireEvent.press(getByRole('button', { name: 'Move later: picture b' }));
      expect(lifted()).toBe(motion === 'auto' ? 1 : 0);
      expect(above()).toEqual([false, motion === 'auto', false, false]);
      await act(() => jest.advanceTimersByTime(timing.land));
      expect(lifted()).toBe(0);
      expect(above()).toEqual([false, false, false, false]);
      await unmount();
      jest.useRealTimers();
    }
  });

  it('görselin yanındaki yazının tabanı en uzun kelimesidir: sığmazsa bölünmez, altına iner', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 320, height: 568, scale: 2, fontScale: 1 });
    const captions = ['The rock stopped the water.', 'Underground water rises.'];
    const { getByText } = await render(<ProcessFrames label="How it grows" frames={captions.map((caption, index) => ({ ...frame(answer[index]!), caption }))} answer={['a', 'b']} />);
    // Bu telefonda görselin yanında 88 px kalır.
    const fits = captions.map((caption) => (StyleSheet.flatten(getByText(caption).parent!.props.style) as { width: number }).width <= 88);
    expect(fits).toEqual([true, false]);
    window.mockRestore();
  });

  it('denetlenince yerinde olan kare kilitlenir, öbürü onun üstünden atlar', async () => {
    const onOrder = jest.fn();
    const { getAllByRole, getByRole, queryByRole, getByLabelText, update } = await render(<ProcessFrames {...props('cbad', { onOrder })} />);
    await update(<ProcessFrames {...props('cbad', { onOrder, checked: true })} />);
    expect(getByLabelText('Place 2 of 4. In place')).toBeOnTheScreen();
    expect(getByLabelText('Place 1 of 4. Not yet')).toBeOnTheScreen();
    expect(getAllByRole('button')).toHaveLength(4);
    await userEvent.press(getByRole('button', { name: 'Move later: picture c' }));
    expect(onOrder).toHaveBeenCalledWith(answer);
    await update(<ProcessFrames {...props('cbad', { onOrder, checked: false })} />);
    await update(<ProcessFrames {...props('cbad', { onOrder, checked: true })} />);
    expect(queryByRole('button')).toBeNull();
  });

  it('basılı tutup sürüklenir, bir kez haber verir', async () => {
    const onOrder = jest.fn();
    const { getAllByLabelText } = await render(<ProcessFrames {...props('bacd', { onOrder })} />);
    await measure(getAllByLabelText(/^Place/));
    await drag(200);
    expect(onOrder.mock.calls).toEqual([[['a', 'c', 'b', 'd']]]);
  });

  it('yarıda kalan sürükleme eski sıraya döner', async () => {
    const onOrder = jest.fn();
    const { getAllByLabelText, getAllByRole } = await render(<ProcessFrames {...props('bacd', { onOrder })} />);
    await measure(getAllByLabelText(/^Place/));
    await drag(100, State.CANCELLED);
    expect(onOrder).not.toHaveBeenCalled();
    expect(getAllByRole('img').map((item) => item.props['aria-label'])).toEqual(['picture b', 'picture a', 'picture c', 'picture d']);
  });

  it('denetimin sonucu tek cümleyle duyurulur, ilk çizimde susar', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    say.mockClear();
    const { update } = await render(<ProcessFrames {...props('bacd')} />);
    expect(say).not.toHaveBeenCalled();
    await update(<ProcessFrames {...props('bacd', { checked: true })} />);
    expect(say.mock.calls.map(([text]) => text)).toEqual(['2 of 4 in place. Not yet.']);
    say.mockRestore();
  });
});
