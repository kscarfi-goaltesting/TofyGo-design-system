import { use, useImperativeHandle, useMemo, useRef, useState, type ReactNode, type Ref, type RefObject } from 'react';
import { ScrollView, StatusBar, StyleSheet, useWindowDimensions, View, type GestureResponderEvent, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from 'react-native';
import { SafeAreaInsetsContext, type EdgeInsets } from 'react-native-safe-area-context';
import { screenEdges, surfaceThemes, type SafeAreaScreenProps as CoreSafeAreaScreenProps } from '@ds/core';
import { Surface } from '../Surface/Surface.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { SideContext, useAtLeast } from '../internal/container.tsx';
import { useEdges } from '../internal/edges.ts';
import { noRing, useScrollRing } from '../internal/focus-ring.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PinboardContext, usePinboard } from '../internal/pinned.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { useReveal } from '../internal/reveal.ts';
import { BarContext, PressedPartContext, RevealContext, ScreenContext, statusBar, useWindowInsets, WindowInsetsContext, type BarPlace, type Head, type PressedPart } from '../internal/screen.ts';

export interface SafeAreaScreenProps extends CoreSafeAreaScreenProps, NativeProps {}

const none: EdgeInsets = { top: 0, right: 0, bottom: 0, left: 0 };

export function SafeAreaScreen({ children, tone, emblem, city, scroll = false, banner, footer, width = 'default', edges = screenEdges, testID, style, ref }: SafeAreaScreenProps) {
  const t = useTokens();
  const { padding: paddings, gap, width: widths } = t.safeAreaScreen;
  const [wide, tall] = [useAtLeast('md'), useAtLeast('md', 'height')];
  const padding = paddings[wide && tall ? 'wide' : 'narrow'];
  const insets = use(SafeAreaInsetsContext) ?? none;
  const windowInsets = useWindowInsets();
  const kept = useMemo(() => Object.fromEntries(screenEdges.map((edge) => [edge, edges.includes(edge) ? insets[edge] : 0])) as unknown as EdgeInsets, [edges, insets]);
  // İçerideki parça ekranın bıraktığı payı ikinci kez bırakmaz.
  const left = useMemo(() => Object.fromEntries(screenEdges.map((edge) => [edge, edges.includes(edge) ? 0 : insets[edge]])) as unknown as EdgeInsets, [edges, insets]);

  const hasFooter = footer !== undefined && footer !== null && footer !== false;
  const safe = hasFooter ? 0 : kept.bottom;
  // Alttaki çubuktan karakter taşıyorsa son öğe onun başının arkasında kalmaz.
  const [headroom, leaveHeadroom] = useState(false);
  // Yerini tutan kapalı çubuk: yeri içeriğin sonundadır.
  const [empty, leaveRoom] = useState(0);
  const bottom = padding + (hasFooter && headroom ? t.space.md : safe) + empty;
  const room = useMemo(() => ({ side: padding, bottom, safe }), [padding, bottom, safe]);
  const opened = useRef<BarPlace['onOpen']>(undefined);
  const bar = useMemo<BarPlace>(() => ({ width: widths[width], side: padding, leaveHeadroom, leaveRoom, onOpen: (head) => opened.current?.(head) }), [widths, width, padding]);
  const ground = tone && surfaceThemes[tone];
  // Ortada duran içeriğin yanındaki pay ekranın kenarına varmaz.
  const side = useWindowDimensions().width <= widths[width] + padding * 2 ? padding : 0;
  const inside = <SideContext value={side}>{children}</SideContext>;
  const content = [styles.content, { flexGrow: 1, gap, paddingTop: padding, paddingHorizontal: padding, maxWidth: widths[width] + padding * 2 }];

  return (
    <WindowInsetsContext value={windowInsets}>
      {/* Temasını kendi seçen zemin saatin ve pilin rengini de seçer. Öteki zeminlerde kökün verdiği renk kalır. */}
      {ground && <StatusBar barStyle={statusBar[ground]} />}
      <Surface ref={ref} testID={testID} tone={tone} emblem={emblem} city={city} padding="none" fill style={[styles.screen, style]}>
        {/* Mutlak durur: Surface'in içi içeriğiyle uzar, burada boyu ekrandır ve uzun içerik kayar. */}
        <View style={StyleSheet.absoluteFill}>
          <View style={[styles.fill, { paddingTop: kept.top, paddingLeft: kept.left, paddingRight: kept.right }]}>
            <SafeAreaInsetsContext value={left}>
              {scroll ? (
                <Scroller bottom={bottom} opened={opened}>
                  {banner}
                  <View style={content}>{inside}</View>
                </Scroller>
              ) : (
                <>
                  {banner}
                  <ScreenContext value={room}>
                    <View style={[content, styles.fill, { paddingBottom: bottom }]}>{inside}</View>
                  </ScreenContext>
                </>
              )}
            </SafeAreaInsetsContext>
          </View>
          {hasFooter && (
            <SafeAreaInsetsContext value={kept}>
              <BarContext value={bar}>{footer}</BarContext>
            </SafeAreaInsetsContext>
          )}
        </View>
      </Surface>
    </WindowInsetsContext>
  );
}

/**
 * Bakılan yer görünür kalır. Sonradan açılan ipucu ekranın altında kalmaz. Basılan parça da kalmaz: cevaptan sonra alttan çubuk
 * gelince kayan kutu kısalır. Basılan şık dışarıda kalırsa ekran onu bütünüyle, resmi ve kelimesiyle çubuğun üstüne kaydırır.
 * İşi biten parça için ekran kaymaz: yarısı çubuğun altında kalan mikrofon kendisi çekilir. Web'de bunu çubuğun kendisi yapar.
 */
function useTouchedInView(opened: RefObject<BarPlace['onOpen']>) {
  const t = useTokens();
  const reduced = useReducedMotion();
  const { ref, at, clear, reveal, whenCovered } = useReveal();
  const size = useRef({ width: 0, height: 0 });
  /** Basılan yer, içeriğin başından. Basılan parça bilinmiyorsa buna bakılır. */
  const touched = useRef<number | null>(null);
  const pressed = useRef<PressedPart>(null);
  const head = useRef<Head>(null);
  const uncover = (part: PressedPart) => {
    if (part.leave) return whenCovered(part.box, part.leave);
    // Örtülmeyen şık yerinde kalır, örtülen yalnız örtüldüğü kadar kayar.
    if (head.current) return whenCovered(part.box, (by) => ref.current?.scrollTo({ y: at.current + by, animated: !reduced }), head.current);
    reveal(part.box);
  };
  useImperativeHandle(opened, () => (now) => {
    head.current = now;
    if (now && pressed.current) uncover(pressed.current);
  });
  const handlers = {
    ref,
    onScroll: ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
      at.current = nativeEvent.contentOffset.y;
    },
    // Ekranı kaydıran dokunuş bir basış değildir.
    onScrollBeginDrag: () => {
      touched.current = null;
      pressed.current = null;
    },
    onTouchStart: ({ nativeEvent: { changedTouches } }: GestureResponderEvent) => {
      const finger = changedTouches[0];
      if (!finger) return;
      pressed.current = null;
      ref.current?.measureInWindow((_x: number, top: number) => {
        touched.current = finger.pageY - top + at.current;
      });
    },
    onLayout: ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
      const before = size.current;
      size.current = { width: layout.width, height: layout.height };
      // Ekran dönünce içerik yeniden dizilir, eski yer bir şey anlatmaz.
      if (layout.width !== before.width) touched.current = pressed.current = null;
      if (layout.height >= before.height) return;
      if (pressed.current) return uncover(pressed.current);
      if (touched.current === null) return;
      const below = touched.current + t.size.touch + clear - (at.current + layout.height);
      if (below > 0) ref.current?.scrollTo({ y: at.current + below, animated: !reduced });
    },
  };
  return { reveal, pressed, at, handlers };
}

/** Kayarken yalnızca bu parça yenilenir. */
function Scroller({ bottom, opened, children }: { bottom: number; opened: RefObject<BarPlace['onOpen']>; children: ReactNode }) {
  const { scrolls, view } = useEdges(true);
  const { reveal, pressed, at, handlers: touched } = useTouchedInView(opened);
  const { focus, ring } = useScrollRing();
  const { board, scroller, throttle, onSeen, onContent, uncover } = usePinboard({ ref: touched.ref, at });
  return (
    <>
      {/* Kayan ekran klavyeyle de kayar. Sığan ekranda boş bir durak olmaz. */}
      <ScrollView
        style={[styles.fill, noRing]}
        {...focus}
        contentContainerStyle={[styles.scrolled, { paddingBottom: bottom }]}
        keyboardShouldPersistTaps="handled"
        tabIndex={scrolls ? 0 : undefined}
        {...view}
        {...touched}
        ref={useMergedRef(touched.ref, scroller as Ref<ScrollViewInstance>)}
        scrollEventThrottle={throttle ?? view.scrollEventThrottle}
        onFocus={(event) => {
          focus.onFocus(event);
          uncover(event);
        }}
        onContentSizeChange={(width, height) => {
          view.onContentSizeChange(width, height);
          onContent();
        }}
        onScroll={(event) => {
          view.onScroll(event);
          touched.onScroll(event);
        }}
        onLayout={(event) => {
          view.onLayout(event);
          touched.onLayout(event);
          onSeen(event.nativeEvent.layout.height);
        }}
      >
        <RevealContext value={reveal}>
          <PressedPartContext value={pressed}>
            <PinboardContext value={board}>{children}</PinboardContext>
          </PressedPartContext>
        </RevealContext>
      </ScrollView>
      {ring}
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  fill: { flex: 1, minHeight: 0 },
  scrolled: { flexGrow: 1 },
  content: { width: '100%', alignSelf: 'center' },
});
