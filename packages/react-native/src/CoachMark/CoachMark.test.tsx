import type { ReactNode } from 'react';
import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, BackHandler, Platform, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { hasCharacter } from '@ds/brand';
import { resetWarnings } from '@ds/core';
import { ListenIcon } from '@ds/icons';
import { escapeOf } from '../../test/escape-of.ts';
import { render } from '../../test/render.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { Button } from '../Button/Button.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { FloatArea } from '../internal/float.tsx';
import { CoachMark, type CoachMarkProps } from './CoachMark.tsx';

const user = userEvent.setup();
const onOpenChange = jest.fn();
const listen = jest.fn();
const mark = (props: Partial<CoachMarkProps> = {}) => (
  <CoachMark open onOpenChange={onOpenChange} message="Tap here to listen." testID="balloon" {...props}>
    <Button onPress={listen}>Listen</Button>
  </CoachMark>
);

type Measured = { measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => void };
/** Jest hiçbir şeyi yerleştirmez. Öğenin penceredeki yeri buradan verilir, kabın başı (0, 0) olur. Pencere 750 × 1334'tür. */
const placeAt = (x: number, y: number, width = 160, height = 56) =>
  jest.spyOn(View.prototype as unknown as Measured, 'measureInWindow').mockImplementation(function measure(this: { props?: { role?: string } }, done) {
    if (this.props?.role === 'button') done(x, y, width, height);
    else done(0, 0, 0, 0);
  });
const size = { nativeEvent: { layout: { x: 0, y: 0, width: 280, height: 120 } } };
/** Balonu yerine koyar: yeri bulunana kadar görünmez ve dokunuş almaz. */
const settle = async (screen: Awaited<ReturnType<typeof render>>, id = 'balloon') => {
  const balloon = screen.getByTestId(id);
  await fireEvent(balloon, 'layout', size);
  await waitFor(() => expect(styleOf(balloon).opacity).toBe(1));
  return balloon;
};
const styleOf = (item: { props: { style?: unknown } } | null) => StyleSheet.flatten(item?.props.style as ViewStyle) ?? {};

describe('CoachMark', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
    resetWarnings();
  });

  it('öğe basılır kalır: işi yapılır ve balon kapanır', async () => {
    const { getByRole } = await render(mark());
    await user.press(getByRole('button', { name: 'Listen' }));
    expect(listen).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('dışarı dokunmak kapatır, balonun içine dokunmak kapatmaz; "Got it" bir kez kapatır', async () => {
    placeAt(100, 200);
    const screen = await render(mark());
    const balloon = await settle(screen);
    const root = screen.container.queryAll((node) => Boolean(node.props.onStartShouldSetResponderCapture))[0]!;
    // Kök her dokunuşu önce görür, balon ardından söyler.
    await act(async () => {
      root.props.onStartShouldSetResponderCapture();
      balloon.props.onStartShouldSetResponderCapture();
    });
    expect(onOpenChange).not.toHaveBeenCalled();
    await user.press(screen.getByRole('button', { name: 'Got it' }));
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    await act(async () => root.props.onStartShouldSetResponderCapture());
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });

  it('kapatma hareketi ve Android geri tuşu balonu kapatır', async () => {
    jest.replaceProperty(Platform, 'OS', 'android');
    const back = jest.spyOn(BackHandler, 'addEventListener');
    const { getByText } = await render(mark());
    await fireEvent(escapeOf(getByText('Tap here to listen.')), 'accessibilityEscape');
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    const [, pressBack] = back.mock.calls[0]! as unknown as [string, () => boolean];
    expect(pressBack()).toBe(true);
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });

  it.each([
    { name: 'istenen yanda', at: [100, 200], placement: 'bottom', left: 40, top: 280 },
    { name: 'altta yer yoksa üstte', at: [100, 1240], placement: 'bottom', left: 40, top: 1096 },
    { name: 'sağ köşede, ekranın içinde', at: [580, 200], placement: 'bottom', left: 458, top: 280 },
    { name: 'yanda', at: [400, 200], placement: 'start', left: 96, top: 168 },
    { name: 'iki yanda da yer yoksa altta', at: [200, 200], placement: 'start', left: 210, top: 280, width: 300 },
  ] as const)('$name durur ve öğeyi örtmez', async ({ at: [x, y], placement, left, top, ...rest }) => {
    placeAt(x, y, 'width' in rest ? rest.width : 160);
    const balloon = await settle(await render(mark({ placement })));
    // Balonun şeridi pencerenin kenarından 12 px içeride başlar.
    const lane = styleOf(balloon.parent).left as number;
    expect({ left: lane + (styleOf(balloon).left as number), top: styleOf(balloon).top }).toEqual({ left, top });
  });

  it('balon öğeden sonra gelen içeriğin üstüne çizilir', async () => {
    placeAt(100, 200);
    const screen = await render(
      <FloatArea>
        <View>{mark()}</View>
        <Text>Later content</Text>
      </FloatArea>,
    );
    await settle(screen);
    expect(screen.getAllByText(/Later content|Tap here/).map((item) => item.children.join(''))).toEqual(['Later content', 'Tap here to listen.']);
  });

  it('çerçeve öğeyi 8 px dışından sarar, kenarı balonun kenarıdır: yumuşak dolgu her zeminde seçilmez', async () => {
    placeAt(100, 200);
    const screen = await render(mark());
    const { borderColor, borderWidth } = styleOf(await settle(screen));
    const [halo] = screen.container.queryAll((node) => styleOf(node).width === 160 + 2 * 8);
    expect(styleOf(halo!)).toMatchObject({ left: 92, top: 192, height: 72, borderColor, borderWidth });
  });

  it.each([
    { name: 'köşeli', own: 18, around: 26 },
    { name: 'köşesiz', own: 0, around: 0 },
  ])('çerçevenin köşesi öğenin köşesini izler: $name', async ({ own, around }) => {
    placeAt(100, 200);
    function Rounded({ children }: { children: ReactNode }) {
      const t = useTokens();
      return <TokensContext value={{ ...t, button: { ...t.button, radius: { ...t.button.radius, default: own } } }}>{children}</TokensContext>;
    }
    const screen = await render(
      <Rounded>
        <CoachMark open onOpenChange={onOpenChange} message="Tap here to listen." testID="balloon">
          <Button shape="rounded">Listen</Button>
        </CoachMark>
      </Rounded>,
    );
    await settle(screen);
    const [halo] = screen.container.queryAll((node) => styleOf(node).width === 160 + 2 * 8);
    expect(styleOf(halo!).borderRadius).toBe(around);
  });

  it('karakter çocuk ekranında durur, yetişkin ekranında yoktur', async () => {
    placeAt(200, 200);
    for (const audience of ['child', 'adult'] as const) {
      const screen = await render(mark(), { audience });
      await settle(screen);
      // Duran karesi hemen, hareketi biraz sonra gelir.
      expect(JSON.stringify(screen.toJSON()).includes('"type":"Image"')).toBe(hasCharacter && audience === 'child');
      await screen.unmount();
    }
  });

  it('kayan ekranda öğeyi izler; öğe pencereden çıkınca kapanır, dönünce geri gelir', async () => {
    placeAt(100, 200);
    const screen = await render(mark());
    const balloon = await settle(screen);
    placeAt(100, 160);
    await waitFor(() => expect(styleOf(balloon).top).toBe(240));
    placeAt(100, -200);
    await waitFor(() => expect(screen.queryByTestId('balloon')).toBeNull());
    expect(onOpenChange).not.toHaveBeenCalled();
    placeAt(100, 200);
    await waitFor(() => screen.getByTestId('balloon'));
    expect(styleOf(await settle(screen)).top).toBe(280);
  });

  it('ikinci balon ilkini bekler; dışarıya dokunmak yalnızca ekrandakini, öğesini kullanmak bekleyeni de kapatır', async () => {
    placeAt(100, 200);
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const waiting = jest.fn();
    const screen = await render(
      <>
        {mark()}
        <CoachMark open onOpenChange={waiting} message="Say it here." testID="second">
          <Button>Speak</Button>
        </CoachMark>
      </>,
    );
    await settle(screen);
    await waitFor(() => expect(screen.queryByTestId('second')).toBeNull());
    expect(warn.mock.calls.flat().join()).toContain('Aynı anda iki CoachMark');
    const root = screen.container.queryAll((node) => Boolean(node.props.onStartShouldSetResponderCapture))[0]!;
    await act(async () => root.props.onStartShouldSetResponderCapture());
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(waiting).not.toHaveBeenCalled();
    await user.press(screen.getByRole('button', { name: 'Speak' }));
    expect(waiting.mock.calls).toEqual([[false]]);
  });

  it('cümleyi açılınca söyler; "Got it" okuyucunun imlecini öğeye döndürür', async () => {
    const said = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    placeAt(100, 200);
    const screen = await render(mark({ step: { index: 3, count: 3 } }));
    await settle(screen);
    expect(said.mock.calls.map(([text]) => text)).toEqual(['Tap here to listen. 3 of 3']);
    expect(focus).not.toHaveBeenCalled();
    await user.press(screen.getByRole('button', { name: 'Got it' }));
    expect((focus.mock.lastCall![0] as unknown as { props: { role?: string } }).props.role).toBe('button');
  });

  it('"Next" yalnızca sıradakini açar, imleç yeni balonun cümlesine geçer', async () => {
    placeAt(100, 200);
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const tour = (step: number, onNext = jest.fn()) => (
      <>
        <CoachMark open={step === 1} onOpenChange={onOpenChange} message="Hear it here." step={{ index: 1, count: 2 }} onNext={onNext} testID="first">
          <IconButton icon={ListenIcon} label="Listen" />
        </CoachMark>
        <CoachMark open={step === 2} onOpenChange={onOpenChange} message="Say it here." step={{ index: 2, count: 2 }} testID="second">
          <IconButton icon={ListenIcon} label="Speak" />
        </CoachMark>
      </>
    );
    const screen = await render(tour(1));
    let open = () => {};
    await screen.update(tour(1, jest.fn(() => open())));
    open = () => void screen.update(tour(2));
    await settle(screen, 'first');
    await user.press(screen.getByRole('button', { name: 'Next' }));
    await waitFor(() => screen.getByTestId('second'));
    expect(onOpenChange).not.toHaveBeenCalled();
    await settle(screen, 'second');
    await waitFor(() => expect(focus.mock.calls.some(([target]) => (target as unknown as { props: { children?: unknown } }).props.children === 'Say it here.')).toBe(true));
    expect(warn.mock.calls.flat()).toEqual([]);
  });
});
