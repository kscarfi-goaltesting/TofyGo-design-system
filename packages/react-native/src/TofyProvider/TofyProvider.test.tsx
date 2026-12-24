import { AccessibilityInfo, StyleSheet, Text as NativeText } from 'react-native';
import { act } from '@testing-library/react-native';
import { overrideColors } from '@tofygo/tokens/native';
import { render } from '../../test/render.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { TofyProvider } from './TofyProvider.tsx';
import { useReducedMotion, useTokens } from './context.ts';

const colorOf = (element: { props: { style?: unknown } }) => (StyleSheet.flatten(element.props.style as never) as { color?: string }).color;

describe('TofyProvider', () => {
  it('en yakın mod kazanır: iç içe üç kapsam', async () => {
    const { getByText } = await render(
      <>
        <Text>light</Text>
        <TofyProvider theme="dark">
          <Text>dark</Text>
          <TofyProvider theme="light">
            <Text>light again</Text>
          </TofyProvider>
        </TofyProvider>
      </>,
    );
    expect(colorOf(getByText('light'))).toBe('#3a2462');
    expect(colorOf(getByText('dark'))).toBe('#f7f5ff');
    expect(colorOf(getByText('light again'))).toBe('#3a2462');
  });

  it('koyu yüzeyin içi koyu, sarı yüzeyin içi açık temadadır', async () => {
    const { getByText } = await render(
      <Surface tone="night">
        <Text>on night</Text>
        <Surface tone="street-light">
          <Text tone="soft">on yellow</Text>
        </Surface>
      </Surface>,
    );
    expect(colorOf(getByText('on night'))).toBe('#f7f5ff');
    // Yoğun zeminde ikinci yazı tonu da ana metnin rengindedir.
    expect(colorOf(getByText('on yellow'))).toBe('#3a2462');
  });

  it('iç kapsam sesi ve kitleyi dıştan alır', async () => {
    const Probe = () => <NativeText>{String(useTokens().button.height.default)}</NativeText>;
    const { getByText } = await render(
      <TofyProvider theme="dark">
        <Probe />
      </TofyProvider>,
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
