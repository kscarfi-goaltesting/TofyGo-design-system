import { hasCharacter } from '@ds/brand';
import { getTokens } from '@ds/tokens/native';
import { Dimensions, ScrollView, StatusBar, StyleSheet, View, type HostInstance, type ViewStyle } from 'react-native';
import { SafeAreaInsetsContext, type EdgeInsets } from 'react-native-safe-area-context';
import { createRef, use, useEffect, type ReactNode } from 'react';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { ActionBar } from '../ActionBar/ActionBar.tsx';
import { Banner } from '../Banner/Banner.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { PressBox } from '../internal/press.tsx';
import { SpeakButton } from '../SpeakButton/SpeakButton.tsx';
import { Text } from '../Text/Text.tsx';
import { SafeAreaScreen } from './SafeAreaScreen.tsx';

const phone: EdgeInsets = { top: 59, right: 0, bottom: 34, left: 0 };
const Phone = ({ children }: { children: ReactNode }) => <SafeAreaInsetsContext value={phone}>{children}</SafeAreaInsetsContext>;
/** İçindeki yere kalan payı yazar. */
const Seen = ({ testID }: { testID: string }) => <View testID={testID} accessibilityHint={JSON.stringify(use(SafeAreaInsetsContext))} />;
/** Jest'in penceresi tablet boyundadır: kenar geniştir. */
const side = getTokens({ theme: 'light' }).safeAreaScreen.padding.wide;
const insetsAt = (element: { props: Record<string, unknown> }) => JSON.parse(element.props.accessibilityHint as string) as EdgeInsets;

describe('SafeAreaScreen', () => {
  it('payı kendisi bırakır, içeridekine ikinci kez bıraktırmaz; alt parça kendi payını alır', async () => {
    const { getByTestId } = await render(
      <Phone>
        <SafeAreaScreen footer={<Seen testID="footer" />}>
          <Seen testID="inside" />
        </SafeAreaScreen>
      </Phone>,
    );
    expect(insetsAt(getByTestId('inside'))).toEqual({ top: 0, right: 0, bottom: 0, left: 0 });
    expect(insetsAt(getByTestId('footer'))).toEqual(phone);
  });

  it('istenmeyen kenarda pay bırakmaz, onu içeriye bildirir', async () => {
    const { getByTestId } = await render(
      <Phone>
        <SafeAreaScreen edges={['bottom']}>
          <Seen testID="inside" />
        </SafeAreaScreen>
      </Phone>,
    );
    expect(insetsAt(getByTestId('inside'))).toMatchObject({ top: 59, bottom: 0 });
  });

  it('geniş ekranda içerik 680, tablolu ekranda 1280 pikselde durur', async () => {
    const widest = async (width: 'default' | 'wide') => {
      const { toJSON } = await render(
        <SafeAreaScreen width={width}>
          <Text>Class 4B</Text>
        </SafeAreaScreen>,
      );
      return JSON.stringify(toJSON());
    };
    expect(await widest('default')).toContain(`"maxWidth":${680 + 2 * side}`);
    expect(await widest('wide')).toContain(`"maxWidth":${1280 + 2 * side}`);
  });

  it('kayan ekranda alttaki pay içeriğin sonundadır', async () => {
    const screen = await render(
      <Phone>
        <SafeAreaScreen scroll>
          <Text>Istanbul</Text>
        </SafeAreaScreen>
      </Phone>,
    );
    let box = screen.getByText('Istanbul').parent;
    while (box && !box.props.contentContainerStyle) box = box.parent;
    expect(StyleSheet.flatten(box?.props.contentContainerStyle as ViewStyle)).toMatchObject({ paddingBottom: side + 34 });
  });

  it('tepedeki haber saatin altından başlar ve içerikle kayar; gidince içerik baştan kurulmaz', async () => {
    const born = jest.fn();
    const Page = () => {
      useEffect(born, []);
      return <Text>Istanbul</Text>;
    };
    for (const scroll of [true, false]) {
      born.mockClear();
      const at = (banner: boolean) => (
        <Phone>
          <SafeAreaScreen scroll={scroll} banner={banner && <Banner title="No internet right now." testID="banner" />}>
            <Page />
          </SafeAreaScreen>
        </Phone>
      );
      const screen = await render(at(true));
      const above = (element: ReturnType<typeof screen.getByText>, is: (props: Record<string, unknown>) => boolean) => {
        let box = element.parent;
        while (box && !is(box.props)) box = box.parent;
        return box;
      };
      const scrolls = (props: Record<string, unknown>) => Boolean(props.contentContainerStyle);
      expect(above(screen.getByTestId('banner'), scrolls)).toBe(above(screen.getByText('Istanbul'), scrolls));
      expect(Boolean(above(screen.getByTestId('banner'), scrolls))).toBe(scroll);
      // Çentiğin payı ikisinin de dışındadır: haberin zemini saatin arkasına girmez.
      expect(above(screen.getByTestId('banner'), ({ style }) => StyleSheet.flatten(style as ViewStyle)?.paddingTop === 59)).not.toBeNull();
      await screen.update(at(false));
      expect(screen.queryByTestId('banner')).toBeNull();
      expect(born).toHaveBeenCalledTimes(1);
      await screen.unmount();
    }
  });

  it('saat ve pil marka zemininde okunan renge geçer, öteki zeminde kökün verdiği renk kalır', async () => {
    const colored = jest.spyOn(StatusBar, 'pushStackEntry');
    const screen = (tone?: 'brand' | 'accent' | 'calm') => (
      <SafeAreaScreen tone={tone}>
        <Text>Istanbul</Text>
      </SafeAreaScreen>
    );
    const colors = () => colored.mock.calls.splice(0).map(([entry]) => entry.barStyle);
    await render(screen());
    await render(screen('calm'));
    expect(colors()).toEqual(['dark-content', 'dark-content']);
    await render(screen(), { theme: 'dark' });
    expect(colors()).toEqual(['light-content']);
    await render(screen('brand'));
    expect(colors()).toEqual(['dark-content', 'light-content']);
    await render(screen('accent'), { theme: 'dark' });
    expect(colors()).toEqual(['light-content', 'dark-content']);
    colored.mockRestore();
  });

  it('basılan yer çubuk gelince altında kalıyorsa ekran onu yukarı kaydırır; görünüyorsa yerinden oynamaz', async () => {
    type Scroll = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Scroll, 'scrollTo').mockImplementation(() => {});
    const measure = jest.spyOn(ScrollView.prototype as unknown as Scroll, 'measureInWindow').mockImplementation((done) => done(0, 20));
    const { getByTestId } = await render(
      <SafeAreaScreen scroll>
        <View testID="option" />
      </SafeAreaScreen>,
    );
    const option = getByTestId('option');
    let box = option;
    while (!box.props.contentContainerStyle) box = box.parent!;
    const height = (value: number, width = 844) => fireEvent(box, 'layout', { nativeEvent: { layout: { width, height: value } } });
    const touch = (pageY: number) => fireEvent(option, 'touchStart', { nativeEvent: { changedTouches: [{ pageY }] } });
    await height(370);
    await touch(60);
    await height(260);
    expect(scrollTo).not.toHaveBeenCalled();
    await height(370);
    await touch(320);
    await height(260);
    // Basılan yer 300, altında şıkkın kalanına 48, karakterin başına 48 yer: 396 - 260.
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 136, animated: true });
    scrollTo.mockClear();
    // Kaydıran dokunuş basış sayılmaz.
    await height(370);
    await touch(320);
    await fireEvent(box, 'scrollBeginDrag');
    await height(260);
    expect(scrollTo).not.toHaveBeenCalled();
    scrollTo.mockRestore();
    measure.mockRestore();
  });

  it('basılan şık çubuk gelince bütünüyle görünür kalır: parmağın değdiği yere değil şıkkın altına bakılır', async () => {
    type Box = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Box, 'scrollTo').mockImplementation(() => {});
    const screen = jest.spyOn(ScrollView.prototype as unknown as Box, 'measureInWindow').mockImplementation((done) => done(0, 20, 375, 460));
    const part = createRef<HostInstance>();
    const { getByRole } = await render(
      <SafeAreaScreen scroll>
        <PressBox ref={part} radius={0} pressedFill="transparent">
          <Text>hat</Text>
        </PressBox>
      </SafeAreaScreen>,
    );
    const option = getByRole('button');
    // Şık 400'den 560'a kadar: üst kenarına basılınca bile altı ekranın dışında kalır.
    // Ortak sahte işlev bütün kutulara bakar; bu kutunun ölçüsü kendisine yazılır.
    Object.assign(part.current!, { measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => done(20, 400, 160, 160) });
    let box = option;
    while (!box.props.contentContainerStyle) box = box.parent!;
    const height = (value: number) => fireEvent(box, 'layout', { nativeEvent: { layout: { width: 375, height: value } } });
    await height(600);
    await fireEvent(option, 'touchStart', { nativeEvent: { changedTouches: [{ pageY: 410 }] } });
    await fireEvent.press(option);
    await height(460);
    // 560 ve altında 48 pay: 608. Görünen yer 480'de biter.
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 128, animated: true });
    scrollTo.mockRestore();
    screen.mockRestore();
  });

  it('yerini tutan çubukta basılan şık ancak çubuğun ya da karakterin arkasında kalıyorsa kayar', async () => {
    type Box = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Box, 'scrollTo').mockImplementation(() => {});
    const phone = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 1 });
    // Ekranın boyu çubukla değişmez: kayan kutu 0'dan 666'ya kadardır.
    const screen = jest.spyOn(ScrollView.prototype as unknown as Box, 'measureInWindow').mockImplementation((done) => done(0, 0, 390, 666));
    for (const [left, end, by] of [[24, 570, 0], [203, 660, 0], [203, 700, 34], [24, 660, hasCharacter ? 6 : 0]] as const) {
      const part = createRef<HostInstance>();
      const page = (kind: 'not-yet' | null) => (
        <SafeAreaScreen scroll footer={<FeedbackBar kind={kind} onAction={() => {}} keepSpace />}>
          <PressBox ref={part} radius={0} pressedFill="transparent">
            <Text>hat</Text>
          </PressBox>
        </SafeAreaScreen>
      );
      const { getByRole, update, unmount } = await render(page(null));
      Object.assign(part.current!, { measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => done(left, end - 160, 163, 160) });
      await fireEvent(getByRole('button', { name: 'hat' }), 'touchStart', { nativeEvent: { changedTouches: [{ pageY: end - 20 }] } });
      await fireEvent.press(getByRole('button', { name: 'hat' }));
      await update(page('not-yet'));
      const moved = (scrollTo.mock.lastCall?.[0] as { y: number } | undefined)?.y ?? 0;
      // Karakterin arkasında kalan şık onun başı kadar daha kayar.
      if (left < 100 && by) expect(moved).toBeGreaterThan(by);
      else expect(moved).toBe(by);
      scrollTo.mockClear();
      await unmount();
    }
    scrollTo.mockRestore();
    screen.mockRestore();
    phone.mockRestore();
  });

  it('söz duyulunca ekran kaymaz: çubuğun örttüğü mikrofon çekilir, sıradaki sözde geri gelir', async () => {
    type Box = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Box, 'scrollTo').mockImplementation(() => {});
    let top = 0;
    // Sahte ölçü bütün kutularda ortaktır: kayan ekran 20'den 480'e kadar görünür, mikrofonla cümlesi `top`tan başlar.
    const measure = jest.spyOn(ScrollView.prototype as unknown as Box, 'measureInWindow').mockImplementation(function (this: unknown, done) {
      if (this instanceof ScrollView) done(0, 20, 375, 460);
      else done(20, top, 335, 240);
    });
    const talk = (phase: 'processing' | 'heard') => (
      <SafeAreaScreen scroll>
        <SpeakButton text="I like cats." phase={phase} onStart={() => {}} onStop={() => {}} testID="mic" />
      </SafeAreaScreen>
    );
    // Yukarıda duran mikrofon çubuğa değmez, aşağıda duran değer.
    for (const [at, gone] of [[100, false], [300, true]] as const) {
      top = at;
      const { getByTestId, update, unmount } = await render(talk('processing'));
      const mic = () => {
        let whole = getByTestId('mic', { includeHiddenElements: true });
        while (StyleSheet.flatten(whole.props.style as ViewStyle)?.pointerEvents === undefined) whole = whole.parent!;
        return whole;
      };
      let box = mic();
      while (!box.props.contentContainerStyle) box = box.parent!;
      const height = (value: number) => fireEvent(box, 'layout', { nativeEvent: { layout: { width: 375, height: value } } });
      await height(600);
      await update(talk('heard'));
      await height(460);
      expect(scrollTo).not.toHaveBeenCalled();
      expect(StyleSheet.flatten(mic().props.style as ViewStyle)).toMatchObject(gone ? { opacity: 0, pointerEvents: 'none' } : { opacity: 1 });
      expect(mic().props['aria-hidden']).toBe(gone || undefined);
      await update(talk('processing'));
      expect(StyleSheet.flatten(mic().props.style as ViewStyle)).toMatchObject({ opacity: 1 });
      await unmount();
    }
    scrollTo.mockRestore();
    measure.mockRestore();
  });

  it('tablette kenar genişler, yatay telefonda dar kalır; alttaki çubuk içerikle aynı kenarda başlar', async () => {
    const { narrow, wide } = getTokens({ theme: 'light' }).safeAreaScreen.padding;
    expect(wide).toBeGreaterThan(narrow);
    for (const [width, height, padding] of [[390, 844, narrow], [844, 390, narrow], [820, 1180, wide]] as const) {
      const size = jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height, scale: 2, fontScale: 1 });
      const { getByTestId, unmount } = await render(
        <SafeAreaScreen footer={<ActionBar testID="bar"><Text>Check</Text></ActionBar>}>
          <View testID="inside" />
        </SafeAreaScreen>,
      );
      expect(getByTestId('inside').parent).toHaveStyle({ paddingHorizontal: padding });
      expect(getByTestId('bar')).toHaveStyle({ paddingLeft: padding, paddingRight: padding });
      await unmount();
      size.mockRestore();
    }
  });

  it('kayan ekranda alttaki çubuktan taşan karakter son öğeyi örtmez: içeriğin sonunda ona da yer vardır, kapalı ya da başka çubuk o yeri ancak `keepSpace` ile ister. Kapalı çubuğun kendi yeri de içeriğin sonundadır', async () => {
    const { feedbackBar: bar, lineWidth } = getTokens();
    // Jest'in penceresi tablet boyundadır: butonun satırı sözün satırıdır.
    const closed = 2 * bar.padding + bar.character.room + lineWidth.divider;
    for (const [footer, room] of [[<FeedbackBar key="a" kind={null} onAction={() => {}} keepSpace />, 48 + closed], [<FeedbackBar key="f" kind="correct" onAction={() => {}} keepSpace />, 48], [<FeedbackBar key="d" kind={null} onAction={() => {}} />, 0], [<FeedbackBar key="e" kind="correct" onAction={() => {}} />, hasCharacter ? 48 : 0], [<ActionBar key="b"><Text>Check</Text></ActionBar>, 0], [<ActionBar key="c" keepSpace><Text>Check</Text></ActionBar>, 48]] as const) {
      const screen = await render(
        <SafeAreaScreen scroll footer={footer}>
          <Text>Istanbul</Text>
        </SafeAreaScreen>,
      );
      let box = screen.getByText('Istanbul').parent;
      while (box && !box.props.contentContainerStyle) box = box.parent;
      expect(StyleSheet.flatten(box?.props.contentContainerStyle as ViewStyle)).toMatchObject({ paddingBottom: side + room });
      await screen.unmount();
    }
  });
});
