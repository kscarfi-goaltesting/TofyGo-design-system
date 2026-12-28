import { AccessibilityInfo, Appearance, StatusBar, StyleSheet, Text as NativeText } from 'react-native';
import { act, render as renderAlone } from '@testing-library/react-native';
import { useMoment, type CreateAudio } from '@ds/core';
import { getTokens, overrideColors } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { AppProvider } from './AppProvider.tsx';
import { useApp, useReducedMotion, useTokens } from './context.ts';

const [light, dark] = [getTokens({ theme: 'light' }).text.default, getTokens({ theme: 'dark' }).text.default];
const colorOf = (element: { props: { style?: unknown } }) => (StyleSheet.flatten(element.props.style as never) as { color?: string }).color;

describe('AppProvider', () => {
  it('en yakın mod kazanır: iç içe üç kapsam', async () => {
    const { getByText } = await render(
      <>
        <Text>light</Text>
        <AppProvider theme="dark">
          <Text>dark</Text>
          <AppProvider theme="light">
            <Text>light again</Text>
          </AppProvider>
        </AppProvider>
      </>,
    );
    expect(colorOf(getByText('light'))).toBe(light);
    expect(colorOf(getByText('dark'))).toBe(dark);
    expect(colorOf(getByText('light again'))).toBe(light);
  });

  it('koyu yüzeyin içi koyu, onun içindeki açık yüzey açık temadadır', async () => {
    const { getByText } = await render(
      <Surface tone="finale">
        <Text>Outer</Text>
        <Surface tone="accent">
          <Text tone="soft">Inner</Text>
        </Surface>
      </Surface>,
    );
    expect(colorOf(getByText('Outer'))).toBe(dark);
    // Yoğun zeminde ikinci yazı tonu da ana metnin rengindedir.
    expect(colorOf(getByText('Inner'))).toBe(light);
  });

  it('saat ve pil kökün zemininde okunur: tema değişince renk de değişir, iç kapsam dokunmaz, uygulamanın içerideki rengi geçerlidir', async () => {
    const [set, changed] = [jest.spyOn(StatusBar, 'pushStackEntry'), jest.spyOn(StatusBar, 'replaceStackEntry')];
    const colors = (calls: typeof set | typeof changed) => calls.mock.calls.splice(0).map((call) => (call.at(-1) as { barStyle?: string }).barStyle);
    const at = (theme: 'light' | 'dark', inside = <Text>hello</Text>) => (
      <AppProvider theme={theme}>
        <AppProvider theme={theme === 'dark' ? 'light' : 'dark'}>{inside}</AppProvider>
      </AppProvider>
    );
    const { rerender, unmount } = await renderAlone(at('light'));
    expect(colors(set)).toEqual(['dark-content']);
    await rerender(at('dark'));
    expect(colors(changed).at(-1)).toBe('light-content');
    await unmount();
    await renderAlone(at('light', <StatusBar barStyle="light-content" />));
    expect(colors(set)).toEqual(['dark-content', 'light-content']);
    set.mockRestore();
    changed.mockRestore();
  });

  it('tema telefona bırakılınca saat ve pil telefonun temasına uyar', async () => {
    const [set, changed] = [jest.spyOn(StatusBar, 'pushStackEntry'), jest.spyOn(StatusBar, 'replaceStackEntry')];
    const listen = jest.spyOn(Appearance, 'addChangeListener');
    await renderAlone(<AppProvider>{null}</AppProvider>);
    expect(set.mock.calls.at(-1)![0].barStyle).toBe('dark-content');
    const tell = listen.mock.calls.at(-1)![0];
    await act(async () => tell({ colorScheme: 'dark' }));
    expect(changed.mock.calls.at(-1)!.at(-1)).toMatchObject({ barStyle: 'light-content' });
    await act(async () => tell({ colorScheme: 'light' }));
    expect(changed.mock.calls.at(-1)!.at(-1)).toMatchObject({ barStyle: 'dark-content' });
    for (const spy of [set, changed, listen]) spy.mockRestore();
  });

  it('iç kapsam sesi ve kitleyi dıştan alır', async () => {
    const Probe = () => <NativeText>{String(useTokens().button.height.default)}</NativeText>;
    const { getByText } = await render(
      <AppProvider theme="dark">
        <Probe />
      </AppProvider>,
      { audience: 'adult' },
    );
    expect(getByText('48')).toBeOnTheScreen();
  });

  it('cihazda hareket azaltılınca süreler hemen sıfırlanır', async () => {
    let listener: (on: boolean) => void = () => {};
    jest.spyOn(AccessibilityInfo, 'addEventListener').mockImplementation(((name: string, handler: (on: boolean) => void) => {
      if (name === 'reduceMotionChanged') listener = handler;
      return { remove() {} };
    }) as never);
    const Probe = () => <NativeText>{`${useReducedMotion()} ${useTokens().motion.open.duration} ${useTokens().motion.fade.duration}`}</NativeText>;
    const { getByText } = await render(<Probe />);
    expect(getByText(/^false 2/)).toBeOnTheScreen();
    await act(() => listener(true));
    expect(getByText(/^true 0 1/)).toBeOnTheScreen();
  });

  it('kelimenin sesini oynatıcıyla kendisi uyuşturur; oynatıcı değişince eskisi susar', async () => {
    const word: CreateAudio = () => ({ play() {}, pause() {}, seek() {}, setRate() {}, dispose() {} });
    const heard: CreateAudio = () => word('', () => {});
    const player = (stop: () => void) => ({ play: () => 0, stop, aloud: jest.fn(() => heard) });
    const stops = [jest.fn(), jest.fn()] as const;
    const [first, second] = [player(stops[0]), player(stops[1])];
    let given: CreateAudio | undefined;
    const Probe = () => {
      given = useApp().createAudio;
      return null;
    };
    const { rerender } = await renderAlone(
      <AppProvider createAudio={word} player={first}>
        <Probe />
      </AppProvider>,
    );
    expect(first.aloud).toHaveBeenCalledWith(word);
    expect(given).toBe(heard);
    await rerender(
      <AppProvider createAudio={word} player={second}>
        <Probe />
      </AppProvider>,
    );
    expect([stops[0].mock.calls.length, stops[1].mock.calls.length]).toEqual([1, 0]);
  });

  it('hareket azaltılınca an, ilk vuruşundan başlasın diye oynatıcıya bunu söyler; içteki sağlayıcı da geçerlidir', async () => {
    const play = jest.fn(() => 0);
    const asks: ((moment: 'stamp') => number)[] = [];
    const Probe = ({ at }: { at: number }) => {
      asks[at] = useMoment();
      return null;
    };
    await renderAlone(
      <AppProvider player={{ play }}>
        <Probe at={0} />
        <AppProvider motion="reduce">
          <Probe at={1} />
        </AppProvider>
      </AppProvider>,
    );
    asks.forEach((ask) => ask('stamp'));
    expect(play.mock.calls).toEqual([['stamp'], ['stamp', true]]);
  });

  it('ezilen anlamsal renk bileşen renklerine de geçer', async () => {
    let tokens!: ReturnType<typeof useTokens>;
    const Probe = () => {
      tokens = useTokens();
      return null;
    };
    await render(<Probe />);
    expect(overrideColors(tokens, { 'border.control': '#000000' }).card.border).toBe('#000000');
  });
});
