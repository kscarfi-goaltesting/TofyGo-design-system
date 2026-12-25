import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, useNativeGesture, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedScrollHandler, useAnimatedStyle, useDerivedValue, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { PullToRefreshTexts, useMessages, useMoment, type PullToRefreshProps as CorePullToRefreshProps } from '@ds/core';
import { CheckCircleIcon, RetryIcon } from '@ds/icons';
import type { Motion } from '@ds/tokens/native';
import { Button } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { InkContext } from '../internal/ink.ts';
import { animate, fade } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { useScroller } from '../internal/screen.ts';

export interface PullToRefreshProps extends CorePullToRefreshProps, NativeProps {}

/** Parmak aşağı bu kadar kayınca çekme başlar; yana kayarsa satırın kendi hareketine bırakır. */
const START = 8;
const GIVE_UP = 16;
/** Sayfa parmağın yarısı kadar iner: çekildiği hissedilir. */
const PULL = 0.5;

const withMotion = (to: number, { duration, easing }: Motion) => {
  'worklet';
  return withTiming(to, { duration, easing: Easing.bezier(...easing) });
};

/** Parça kendi payına düşen yolda dolar ve dolarken yerine basar. Yenileme başlayınca dolu parçalar solar, sırayı gösterge alır. */
function useSegment(pulled: SharedValue<number>, index: number, { reach, rest, held, fade }: { reach: number; rest: number; held: boolean; fade: Motion }) {
  const part = useDerivedValue(() => Math.min(1, Math.max(0, (pulled.value / reach) * 4 - index)));
  return {
    segment: useAnimatedStyle(() => ({ transform: [{ scale: rest + (1 - rest) * part.value }] })),
    full: useAnimatedStyle(() => ({ opacity: held ? withMotion(0, fade) : part.value })),
  };
}

export function PullToRefresh({ children, onRefresh, refreshing, testID, style, ref }: PullToRefreshProps) {
  const t = useTokens();
  const token = t.pullToRefresh;
  const messages = useMessages(PullToRefreshTexts);
  const moment = useMoment();
  const { outer, inner } = useScroller();

  /** Sayfanın indiği yer, parmak bırakınca yenilenecek mi, içerik ne kadar kaymış. */
  const pulled = useSharedValue(0);
  const armed = useSharedValue(false);
  const origin = useSharedValue(0);
  const scrolled = useSharedValue(0);
  const [ready, setReady] = useState(false);
  /** Yenileme çekerek mi istendi? Sürdüğü sürece sayfa aşağıda bekler. Butonla başlayan sayfayı yerinden oynatmaz. */
  const [held, setHeld] = useState(false);
  const [done, setDone] = useState(false);

  const [before, setBefore] = useState(refreshing);
  if (before !== refreshing) {
    setBefore(refreshing);
    setDone(!refreshing);
    if (!refreshing) setHeld(false);
  }
  useEffect(() => {
    if (done) announce(messages.done);
  }, [done, messages.done]);
  // Uygulama işi bir an sonra başlatabilir. Bir parça dolana kadar başlamazsa (çevrimdışı, hazır cevap) beklenecek bir şey yoktur.
  const grace = t.delay.loadingSegment;
  useEffect(() => {
    if (!held || refreshing) return;
    const timer = setTimeout(() => setHeld(false), grace);
    return () => clearTimeout(timer);
  }, [held, refreshing, grace]);
  useEffect(() => {
    if (!held) pulled.set(withMotion(0, t.motion.place));
  }, [held, pulled, t]);

  const cross = (next: boolean) => {
    setReady(next);
    if (next) moment('step');
  };
  const refresh = (byPull: boolean) => {
    setHeld(byPull);
    setReady(false);
    announce(messages.loading);
    onRefresh();
  };

  const scroll = useNativeGesture();
  const { reach, most } = token;
  const place = t.motion.place;
  const pan = usePanGesture({
    enabled: !(held || refreshing),
    testID: 'pull',
    simultaneousWith: scroll,
    activeOffsetY: START,
    failOffsetY: -START,
    failOffsetX: [-GIVE_UP, GIVE_UP],
    onActivate: (event) => {
      'worklet';
      origin.value = event.translationY;
      armed.value = false;
    },
    onUpdate: (event) => {
      'worklet';
      // İçerik önce başına kadar kayar, çekme oradan başlar.
      if (scrolled.value > 0 && pulled.value === 0) origin.value = event.translationY;
      pulled.value = Math.min(most, Math.max(0, (event.translationY - origin.value) * PULL));
      const next = pulled.value >= reach;
      if (next === armed.value) return;
      armed.value = next;
      scheduleOnRN(cross, next);
    },
    onDeactivate: (event) => {
      'worklet';
      const go = armed.value && !event.canceled;
      armed.value = false;
      pulled.value = withMotion(go ? reach : 0, place);
      if (go) scheduleOnRN(refresh, true);
      else scheduleOnRN(setReady, false);
    },
  });
  const onScroll = useAnimatedScrollHandler((event) => {
    scrolled.value = event.contentOffset.y;
  });

  const page = useAnimatedStyle(() => ({ transform: [{ translateY: pulled.value }] }));
  // Çekilen sayfada yenileme satırı silinir, sonra amblem belirir: iki yazı üst üste gelmez.
  const swap = reach / 3;
  const bar = useAnimatedStyle(() => ({ opacity: 1 - Math.min(1, pulled.value / swap) }));
  const area = useAnimatedStyle(() => ({ opacity: Math.min(1, Math.max(0, pulled.value / swap - 1)) }));
  const how = { reach, rest: t.scale.rest, held, fade: t.motion.fade };
  const segments = [useSegment(pulled, 0, how), useSegment(pulled, 1, how), useSegment(pulled, 2, how), useSegment(pulled, 3, how)];

  const word = [token.type, { color: token.text }];
  // Butonun dokunma alanı satırın altına taşar; ilk satır ondan bir boşluk daha aşağıda başlar.
  const under = token.gap + Math.max(0, (t.size.touch - token.bar) / 2);
  return (
    <GestureHandlerRootView style={[outer, style]}>
      <GestureDetector gesture={pan}>
        <View ref={ref} testID={testID} style={styles.fill}>
          <GestureDetector gesture={scroll}>
            {/* Kenarda esneme kapalıdır: sayfayı aşağı çeken yalnızca bu harekettir, sistemin halkası da gelmez. */}
            <Animated.ScrollView style={styles.fill} contentContainerStyle={inner} bounces={false} overScrollMode="never" scrollEventThrottle={16} onScroll={onScroll} keyboardShouldPersistTaps="handled">
              <Animated.View style={[styles.grow, page]}>
                <Animated.View aria-hidden style={[styles.area, { top: token.bar - token.height, height: token.height, gap: token.gap }, area]}>
                  {/* Çekerken dolan amblem yerinde kalır, gösterge onun üstünde belirir: bırakınca amblem bir an kaybolmaz. */}
                  <View>
                    <EmblemGlyph size={token.emblem} empty={t.spinner.empty} full={t.spinner.full} segmentStyle={(index) => segments[index]!.segment} fullStyle={(index) => segments[index]!.full} />
                    {held && <Spinner size="md" delayed={false} label="" style={styles.over} />}
                  </View>
                  <Text style={word}>{held ? messages.loading : ready ? messages.release : messages.pull}</Text>
                </Animated.View>
                <Animated.View style={[styles.bar, { minHeight: token.bar, marginBottom: under, gap: token.gap }, bar]}>
                  <View style={[styles.done, { gap: token.gap }]}>
                    {done && (
                      <Animated.View style={[styles.done, { gap: token.gap }, animate([fade, t.motion.fade])]}>
                        <InkContext value={token.text}>
                          <Icon icon={CheckCircleIcon} tone="inherit" />
                        </InkContext>
                        <Text style={[word, styles.shrink]}>{messages.done}</Text>
                      </Animated.View>
                    )}
                  </View>
                  <Button size="sm" variant="secondary" icon={RetryIcon} loading={refreshing} loadingLabel={messages.loading} accessibilityLabel={refreshing ? messages.loading : messages.refresh} onPress={() => refresh(false)} style={styles.middle}>
                    {messages.refresh}
                  </Button>
                </Animated.View>
                {children}
              </Animated.View>
            </Animated.ScrollView>
          </GestureDetector>
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  grow: { flexGrow: 1 },
  area: { position: 'absolute', left: 0, right: 0, alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' },
  over: { position: 'absolute' },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  done: { flexShrink: 1, flexDirection: 'row', alignItems: 'center' },
  middle: { alignSelf: 'center' },
  shrink: { flexShrink: 1 },
});
