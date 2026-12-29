import { act, fireEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { createGestureController, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { getAnimatedStyle } from 'react-native-reanimated';
import { poseSources } from '@ds/art/native';
import { hasCharacter } from '@ds/brand';
import { isCharacterPose, timing, type PassportStamp, type StampMark } from '@ds/core';
import { characterMotions, trimIn } from '@ds/motion';
import { characterStillSources } from '@ds/motion/native/stills';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Button } from '../Button/Button.tsx';
import { StampPress } from './StampPress.tsx';

const stamps: readonly PassportStamp[] = [
  { city: 'istanbul', stamped: true, note: '24 May', mark: { x: 0.2, y: 0.14, turn: -6, ink: 1 } },
  { city: 'london', stamped: true, note: '2 June', mark: { x: 0.84, y: 0.36, turn: 5, ink: 0.2 } },
  { city: 'new-york', stamped: false, note: '19 June' },
  { city: 'tokyo', stamped: false },
];
const page = 328;

const open = async (props: Partial<Parameters<typeof StampPress>[0]> = {}, provider: Parameters<typeof render>[1] = { motion: 'reduce' }) => {
  const onStamp = jest.fn<void, [StampMark]>();
  const screen = await render(
    <StampPress city="new-york" stamps={stamps} onStamp={onStamp} testID="page" {...props}>
      <Button fullWidth>Go to Tokyo</Button>
    </StampPress>,
    provider,
  );
  const list = () => screen.container.queryAll((node) => node.props.role === 'list')[0]!;
  await fireEvent(list(), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: page, height: 400 } } });
  await waitFor(() => expect(getByGestureTestId('stamp-tap')).toBeTruthy());
  /** Basmadan önce silik duran yerler okunmaz. */
  const cities = () => screen.container.queryAll((node) => node.props.role === 'listitem' && !node.props['aria-hidden']).map((item) => item.queryAll((node) => typeof node.props.accessibilityLabel === 'string' || typeof node.props['aria-label'] === 'string')[0]?.props['aria-label'] as string);
  return { ...screen, onStamp, cities };
};
const wait = (ms: number) => act(async () => new Promise((done) => setTimeout(done, ms)));
type Step = 'begin' | 'activate' | 'update' | 'end' | 'fail';
/** Bir hareketin adımları. Her adım ayrı çizilir, parmaktaki gibi. */
const gesture = async (name: string, ...steps: [step: Step, at: object, then?: number][]) => {
  const finger = createGestureController(getByGestureTestId(name));
  for (const [step, at, then] of steps) {
    await act(async () => finger[step](at));
    if (then) await wait(then);
  }
};
/** Parmak o noktaya iner, bekler ve kalkar. */
const hold = (at: { x: number; y: number }, ms = 0) => gesture('stamp-paper-hold', ['begin', at], ['activate', { ...at, translationX: 0 }, ms], ['end', { ...at, translationX: 0 }]);

describe('StampPress', () => {
  it('ne yapılacağını söyler; basmadan sayfada kazanılan damgalar ve yeni damganın yeri vardır', async () => {
    const { getByRole, getByText, cities } = await open();
    expect(getByRole('heading', { name: 'Press your stamp' })).toBeOnTheScreen();
    expect(getByText('Touch the page. Hold. Let go.')).toBeOnTheScreen();
    expect(getByRole('button', { name: 'Stamp it' })).toBeOnTheScreen();
    expect(cities()).toEqual(['Istanbul stamp', 'London stamp', 'A space for the New York stamp']);
  });

  it('kâğıda dokununca damga oraya gelir ve basar: dört sayı döner, izi orada kalır', async () => {
    const { getByRole, getByText, onStamp, cities, play } = await open();
    const at = { x: page * 0.8, y: 330 };
    await gesture('stamp-paper-hold', ['begin', at], ['fail', at]);
    await gesture('stamp-paper-tap', ['begin', at], ['activate', at], ['end', at]);
    await waitFor(() => expect(onStamp).toHaveBeenCalledTimes(1));
    const [mark] = onStamp.mock.calls[0]!;
    expect(mark).toMatchObject({ ink: 0 });
    expect(mark.x).toBeGreaterThan(0.5);
    expect(mark.y).toBeGreaterThanOrEqual(0.5);
    await waitFor(() => expect(getByRole('heading', { name: 'New York is in!' })).toBeOnTheScreen());
    expect(getByText('It stays in your passport.')).toBeOnTheScreen();
    // Uygulama `value` vermedi, iz yine de durur. Kalan yer sıradaki şehirdir.
    expect(cities()).toEqual(['Istanbul stamp', 'London stamp', 'A space for the Tokyo stamp', 'New York stamp']);
    // Damga kalkıp gidince ana iş açılır.
    await waitFor(() => expect(getByRole('button', { name: 'Go to Tokyo' })).toBeOnTheScreen());
    expect(play.mock.calls.map(([moment]) => moment).slice(0, 2)).toEqual(['passport-open', 'stamp']);
  });

  it('ilk damgada da kâğıt bütün yerleri tutar: dokunulan yere basılır, sayfanın boyu değişmez', async () => {
    const { container, onStamp } = await open({ city: 'london', stamps: stamps.map(({ city }) => ({ city, stamped: false })) });
    const height = () => styleOf(container.queryAll((node) => node.props.role === 'list')[0]!).height;
    const before = height();
    await hold({ x: page * 0.8, y: 330 });
    await waitFor(() => expect(onStamp).toHaveBeenCalledTimes(1));
    expect(onStamp.mock.calls[0]![0].x).toBeGreaterThan(0.5);
    expect(onStamp.mock.calls[0]![0].y).toBeGreaterThanOrEqual(0.5);
    expect(height()).toBe(before);
  });

  it('basmadan önce öbür boş yerler silik bekler, basınca aynı yerde belirir', async () => {
    const { container, getByRole, onStamp } = await open({ city: 'london', stamps: stamps.map(({ city }) => ({ city, stamped: false })) });
    const spots = () => container.queryAll((node) => node.props.role === 'listitem').map((node) => ({ hidden: !!node.props['aria-hidden'], ...styleOf(node) }));
    const before = spots();
    expect(before.map(({ hidden }) => hidden)).toEqual([false, true, true, true]);
    for (const { hidden, opacity } of before) expect(opacity).toBe(hidden ? 0.6 : undefined);
    await fireEvent.press(getByRole('button', { name: 'Stamp it' }));
    await waitFor(() => expect(onStamp).toHaveBeenCalledTimes(1));
    expect(spots().map(({ hidden, left, top }) => [hidden, left, top])).toEqual(before.map(({ left, top }) => [false, left, top]));
  });

  it('basılı tuttukça mürekkep artar, bırakınca iz kalır', async () => {
    const { onStamp } = await open();
    await hold({ x: 60, y: 330 }, timing.stampSoak / 2);
    await waitFor(() => expect(onStamp).toHaveBeenCalledTimes(1));
    expect(onStamp.mock.calls[0]![0].ink).toBeGreaterThan(0.4);
  });

  it('başka damganın üstüne basılmaz: en yakın boş yere oturur', async () => {
    const { onStamp, cities } = await open();
    await hold({ x: page * 0.9, y: 20 });
    await waitFor(() => expect(onStamp).toHaveBeenCalledTimes(1));
    expect(cities()).toEqual(['Istanbul stamp', 'London stamp', 'A space for the Tokyo stamp', 'New York stamp']);
  });

  it('parmak damgayı taşır; titreyen parmak ise basar', async () => {
    const { onStamp } = await open();
    const drag = (translationX: number) => gesture('stamp-carry', ['begin', { translationX: 0, translationY: 0 }], ['activate', { translationX: 0, translationY: 0 }], ['update', { translationX, translationY: 0 }], ['end', { translationX, translationY: 0 }]);
    await drag(page / 2);
    await wait(timing.stampHold);
    expect(onStamp).not.toHaveBeenCalled();
    await drag(12);
    await waitFor(() => expect(onStamp).toHaveBeenCalledTimes(1));
    // Taşındığı yerde kalmıştı: iz sağ sütundadır.
    expect(onStamp.mock.calls[0]![0].x).toBeGreaterThan(0.5);
  });

  it('“Stamp it” yeri ve süreyi kendisi seçer, sonuç söylenir', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const { getByRole, getByText, onStamp } = await open();
    await fireEvent.press(getByRole('button', { name: 'Stamp it' }));
    await waitFor(() => expect(onStamp).toHaveBeenCalledTimes(1));
    expect(onStamp.mock.calls[0]![0].ink).toBeGreaterThan(0.5);
    await waitFor(() => expect(getByText('It stays in your passport.')).toBeOnTheScreen());
    expect(say.mock.calls.map(([text]) => text).join(' ')).toContain('New York');
    say.mockRestore();
  });

  it('`value` verilince basılmış durur, sevinmez; şehir değişince yeni damga başlar', async () => {
    const mark: StampMark = { x: 0.7, y: 0.7, turn: 4, ink: 1 };
    const { getByRole, queryByRole, play, update } = await render(<StampPress city="new-york" stamps={stamps} value={mark} />);
    expect(getByRole('heading', { name: 'New York is in!' })).toBeOnTheScreen();
    expect(queryByRole('button')).toBeNull();
    expect(play.mock.calls.flat()).not.toContain('stamp');
    await update(<StampPress city="tokyo" stamps={stamps.map((stamp) => (stamp.city === 'new-york' ? { ...stamp, stamped: true, mark } : stamp))} />);
    expect(getByRole('heading', { name: 'Press your stamp' })).toBeOnTheScreen();
  });

  it('telefon dönünce damga yeni sayfadaki yerinde bulunur, kâğıdın dışında yol almaz', async () => {
    const { container } = await open({ city: 'tokyo', stamps: stamps.map((stamp) => (stamp.city === 'new-york' ? { ...stamp, stamped: true } : stamp)) }, {});
    const turn = (width: number) => fireEvent(container.queryAll((node) => node.props.role === 'list')[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 400 } } });
    const right = () => {
      const [hand] = container.queryAll((node) => styleOf(node).position === 'absolute' && typeof styleOf(node).width === 'number' && styleOf(node).width === styleOf(node).height && styleOf(node).top === 0);
      // Tip kaynağı `void` der ama işlev stili döndürür.
      const [across] = (getAnimatedStyle as unknown as (node: typeof hand) => { transform: { translateX: number }[] })(hand).transform;
      return across!.translateX + Number(styleOf(hand!).width);
    };
    await turn(2 * page);
    await wait(timing.stampHold);
    expect(right()).toBeGreaterThan(page);
    await turn(page);
    await wait(32);
    expect(right()).toBeLessThanOrEqual(page);
  });

  it('hareketi azaltan çocukta karakter zıplamaz: şehrin eşyasıyla durur, o pozu olmayan markada yerinde sevinir', async () => {
    const { container, getByRole, onStamp } = await open();
    await fireEvent.press(getByRole('button', { name: 'Stamp it' }));
    await waitFor(() => expect(onStamp).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(container.queryAll((node) => hasCharacter && node.props.source === (isCharacterPose('new-york') ? poseSources['new-york'] : characterStillSources.correct))).toHaveLength(hasCharacter ? 1 : 0));
  });

  it('karakter işin yanındadır, okunuşa karışmaz; karakteri olmayan markada yeri de yoktur', async () => {
    const { container } = await open();
    const hidden = container.queryAll((node) => styleOf(node).pointerEvents === 'none' && styleOf(node).flexShrink === 0);
    expect(hidden).toHaveLength(hasCharacter ? 1 : 0);
    if (!hasCharacter) return;
    // Yeri ayağından sıçrayışının tepesine kadardır: sevinirken üstündeki yazıya değmez.
    const { height, marginTop, marginBottom } = styleOf(hidden[0]!) as Record<'height' | 'marginTop' | 'marginBottom', number>;
    expect(-marginTop / height).toBeCloseTo(characterMotions.jump.trim.top);
    expect(-marginBottom / height).toBeCloseTo(trimIn('jump', 'breathe').bottom);
  });
});
