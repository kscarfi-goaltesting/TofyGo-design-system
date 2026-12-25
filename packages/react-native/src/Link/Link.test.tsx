import { enMessages } from '@ds/core';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { fontLines, getTokens } from '@ds/tokens/native';
import { Dimensions, Linking, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Text } from '../Text/Text.tsx';
import { Link } from './Link.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;

const watchBrowser = () => jest.spyOn(Linking, 'openURL').mockClear().mockResolvedValue(undefined);

describe('Link', () => {
  afterEach(() => jest.restoreAllMocks());

  it('cümlenin içinde bağlantı olarak okunur, dokununca bir kez haber verir', async () => {
    const onPress = jest.fn();
    const { getByRole, play } = await render(
      <Text>
        Your stamps live in <Link onPress={onPress}>My Passport</Link>.
      </Text>,
    );
    await user.press(getByRole('link', { name: 'My Passport' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenCalledWith('tap');
  });

  it('cümlenin içindeki bağlantı basılıyken koyulaşır, bırakınca geri döner', async () => {
    const { getByRole } = await render(
      <Text>
        Your stamps live in <Link onPress={() => {}}>My Passport</Link>.
      </Text>,
    );
    const { text } = getTokens().link;
    expect(getByRole('link')).toHaveStyle({ color: text.default });
    await fireEvent(getByRole('link'), 'pressIn');
    expect(getByRole('link')).toHaveStyle({ color: text.pressed });
    await fireEvent(getByRole('link'), 'pressOut');
    expect(getByRole('link')).toHaveStyle({ color: text.default });
  });

  it('altı çizilidir: renk tek başına yetmez', async () => {
    const { getByText } = await render(
      <Link standalone onPress={() => {}}>
        See all my stamps
      </Link>,
    );
    expect(getByText('See all my stamps')).toHaveStyle({ textDecorationLine: 'underline' });
  });

  it('dış adres cihazın tarayıcısında açılır ve bunu söyler', async () => {
    const open = watchBrowser();
    const { getByRole } = await render(
      <Link standalone href="https://example.com/privacy">
        Privacy notice
      </Link>,
      adult,
    );
    await user.press(getByRole('link', { name: `Privacy notice, ${enMessages.Link.external}` }));
    expect(open).toHaveBeenCalledWith('https://example.com/privacy');
  });

  it('`onPress` verilirse adresi uygulama açar', async () => {
    const open = watchBrowser();
    const onPress = jest.fn();
    const { getByRole } = await render(
      <Link href="https://example.com/privacy" onPress={onPress}>
        Privacy notice
      </Link>,
      adult,
    );
    await user.press(getByRole('link'));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(open).not.toHaveBeenCalled();
  });

  it('açılamayan adres uygulamayı düşürmez, geliştiriciye söylenir', async () => {
    watchBrowser().mockRejectedValue(new Error('no app'));
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByRole } = await render(<Link href="/passport">My Passport</Link>);
    await user.press(getByRole('link'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('/passport'));
  });

  it('çocuk ekranında dışarı çıkan bağlantı yalnızca yazıdır', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByText, queryByRole } = await render(
      <Text>
        Read the <Link href="https://example.com/child">privacy notice</Link>.
      </Text>,
    );
    expect(getByText('privacy notice')).toBeOnTheScreen();
    expect(queryByRole('link')).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('iOS’ta cümlenin içindeki okun altı, taban çizgisinden belirtilen kadar iner', async () => {
    const { getByRole, getByTestId } = await render(
      <Text testID="line">
        Read the <Link href="https://example.com/privacy">privacy notice</Link>.
      </Text>,
      adult,
    );
    const arrow = getByRole('link').children.find((child) => typeof child !== 'string')!;
    const { transform } = StyleSheet.flatten(arrow.props.style as object) as { transform: [{ translateY: number }] };
    // Taban çizgisi satırın dibinden, fontun altı ve satırda artan yerin yarısı kadar yukarıdadır; iOS oku dibin 2,76 punto üstüne koyar.
    const { fontFamily, fontSize, lineHeight } = StyleSheet.flatten(getByTestId('line').props.style as object) as { fontFamily: string; fontSize: number; lineHeight: number };
    const { line, below } = fontLines[fontFamily]!;
    const placed = (below * fontSize + Math.max(0, lineHeight - line * fontSize) / 2) * Dimensions.get('window').fontScale - 2.76;
    expect(placed + transform[0].translateY).toBeCloseTo(getTokens({ audience: 'adult' }).link.iconDrop, 1);
  });

  it('tek başına duran bağlantı 48 px dokunma alanı alır', async () => {
    const { getByRole } = await render(
      <Link standalone onPress={() => {}}>
        See all my stamps
      </Link>,
    );
    const { minHeight } = StyleSheet.flatten(getByRole('link').props.style) as { minHeight: number };
    expect(minHeight).toBeGreaterThanOrEqual(48);
  });
});
