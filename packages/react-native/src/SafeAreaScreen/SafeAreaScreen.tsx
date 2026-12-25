import { use, useCallback, useMemo, useRef, type ReactNode } from 'react';
import { ScrollView, StatusBar, StyleSheet, View, type GestureResponderEvent, type HostInstance, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaInsetsContext, type EdgeInsets } from 'react-native-safe-area-context';
import { screenEdges, surfaceThemes, type SafeAreaScreenProps as CoreSafeAreaScreenProps } from '@ds/core';
import { Surface } from '../Surface/Surface.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { useEdges } from '../internal/edges.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressedPartContext, RevealContext, ScreenContext, useWindowInsets, WindowInsetsContext } from '../internal/screen.ts';

export interface SafeAreaScreenProps extends CoreSafeAreaScreenProps, NativeProps {}

const none: EdgeInsets = { top: 0, right: 0, bottom: 0, left: 0 };
/** Saat ve pil, temasını kendi seçen zeminde okunan renktedir. Öteki zeminlerde rengi uygulama verir. */
const statusBar = { light: 'dark-content', dark: 'light-content' } as const;

export function SafeAreaScreen({ children, tone, emblem, city, scroll = false, footer, width = 'default', edges = screenEdges, testID, style, ref }: SafeAreaScreenProps) {
  const t = useTokens();
  const { padding, gap, width: widths } = t.safeAreaScreen;
  const insets = use(SafeAreaInsetsContext) ?? none;
  const windowInsets = useWindowInsets();
  const kept = useMemo(() => Object.fromEntries(screenEdges.map((edge) => [edge, edges.includes(edge) ? insets[edge] : 0])) as unknown as EdgeInsets, [edges, insets]);
  // İçerideki parça ekranın bıraktığı payı ikinci kez bırakmaz.
  const left = useMemo(() => Object.fromEntries(screenEdges.map((edge) => [edge, edges.includes(edge) ? 0 : insets[edge]])) as unknown as EdgeInsets, [edges, insets]);

  const hasFooter = footer !== undefined && footer !== null && footer !== false;
  const safe = hasFooter ? 0 : kept.bottom;
  const bottom = padding + safe;
  const room = useMemo(() => ({ side: padding, bottom, safe }), [padding, bottom, safe]);
  const ground = tone && surfaceThemes[tone];
  const content = { flexGrow: 1, gap, paddingTop: padding, paddingHorizontal: padding, paddingBottom: bottom };
  const inside = [styles.content, { maxWidth: widths[width] + padding * 2 }];

  return (
    <WindowInsetsContext value={windowInsets}>
      {ground && <StatusBar barStyle={statusBar[ground]} />}
      <Surface ref={ref} testID={testID} tone={tone} emblem={emblem} city={city} padding="none" fill style={[styles.screen, style]}>
        {/* Mutlak durur: Surface'in içi içeriğiyle uzar, burada boyu ekrandır ve uzun içerik kayar. */}
        <View style={StyleSheet.absoluteFill}>
          <View style={[styles.fill, { paddingTop: kept.top, paddingLeft: kept.left, paddingRight: kept.right }]}>
            <SafeAreaInsetsContext value={left}>
              {scroll ? (
                // Sondaki pay alttaki çubuktan taşan karakterin başına da yer bırakır: son öğe onun arkasında kalmaz.
                <Scroller content={[inside, content, hasFooter && { paddingBottom: bottom + t.space.md }]}>{children}</Scroller>
              ) : (
                <ScreenContext value={room}>
                  <View style={[inside, content, styles.fill]}>{children}</View>
                </ScreenContext>
              )}
            </SafeAreaInsetsContext>
          </View>
          {hasFooter && <SafeAreaInsetsContext value={kept}>{footer}</SafeAreaInsetsContext>}
        </View>
      </Surface>
    </WindowInsetsContext>
  );
}

/**
 * Bakılan yer görünür kalır. Sonradan açılan ipucu ekranın altında kalmaz. Basılan parça da kalmaz: cevaptan sonra alttan çubuk
 * gelince kayan kutu kısalır. Basılan şık dışarıda kalırsa ekran onu bütünüyle, resmi ve kelimesiyle çubuğun üstüne kaydırır.
 * Web'de bunu çubuğun kendisi yapar.
 */
function useTouchedInView() {
  const t = useTokens();
  const reduced = useReducedMotion();
  const ref = useRef<ScrollViewInstance>(null);
  const at = useRef(0);
  const size = useRef({ width: 0, height: 0 });
  /** Basılan yer, içeriğin başından. Basılan parça bilinmiyorsa buna bakılır. */
  const touched = useRef<number | null>(null);
  const pressed = useRef<HostInstance>(null);
  /** Görünür kılınan parçanın altında kalan yer: çubuktan taşan karakterin başı ve bir nefes. İçeriğin sonundaki pay kadardır. */
  const clear = t.safeAreaScreen.padding + t.space.md;
  /** Sonradan gelen parça ekranın altında kaldıysa ekran ona iner. */
  const reveal = useCallback(
    (part: HostInstance | null) =>
      part?.measureInWindow((_x, top, _width, height) => {
        ref.current?.measureInWindow((_left: number, start: number, _across: number, room: number) => {
          // Üstünde köşedeki işarete de yer kalır. Sığmayan parçanın başı görünür.
          const below = top + height + clear - (start + room);
          if (below > 0) ref.current?.scrollTo({ y: at.current + Math.min(below, top - t.space.md - start), animated: !reduced });
        });
      }),
    [t, clear, reduced],
  );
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
      if (pressed.current) return reveal(pressed.current);
      if (touched.current === null) return;
      const below = touched.current + t.size.touch + clear - (at.current + layout.height);
      if (below > 0) ref.current?.scrollTo({ y: at.current + below, animated: !reduced });
    },
  };
  return { reveal, pressed, handlers };
}

/** Kayarken yalnızca bu parça yenilenir. */
function Scroller({ content, children }: { content: StyleProp<ViewStyle>; children: ReactNode }) {
  const { scrolls, view } = useEdges(true);
  const { reveal, pressed, handlers: touched } = useTouchedInView();
  return (
    // Kayan ekran klavyeyle de kayar. Sığan ekranda boş bir durak olmaz.
    <ScrollView
      style={styles.fill}
      contentContainerStyle={content}
      keyboardShouldPersistTaps="handled"
      tabIndex={scrolls ? 0 : undefined}
      {...view}
      {...touched}
      onScroll={(event) => {
        view.onScroll(event);
        touched.onScroll(event);
      }}
      onLayout={(event) => {
        view.onLayout(event);
        touched.onLayout(event);
      }}
    >
      <RevealContext value={reveal}>
        <PressedPartContext value={pressed}>{children}</PressedPartContext>
      </RevealContext>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  fill: { flex: 1, minHeight: 0 },
  content: { width: '100%', alignSelf: 'center' },
});
