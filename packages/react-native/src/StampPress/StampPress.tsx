import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';
import { GestureDetector, GestureHandlerRootView, useCompetingGestures, useExclusiveGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';
import { isCharacterPose, stampBox, stampOutline, StampPressTexts, StampTexts, timing, useCityName, useMessages, usePassportOpening, useStampPress, type StampPressProps as CoreStampPressProps } from '@ds/core';
import type { Motion } from '@ds/tokens/native';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { moveFocus, useAnnounce } from '../internal/announce.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { animate, fade, transition, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { Passport, type PassportSheet } from '../internal/passport.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface StampPressProps extends CoreStampPressProps, NativeProps {}

/** Yeni şehir yeni damgadır: önceki basış ona taşınmaz. */
export function StampPress(props: StampPressProps) {
  return <Sheet key={props.city} {...props} />;
}

function Sheet({ city, stamps, value, onStamp, children, ...page }: StampPressProps) {
  const messages = useMessages(StampPressTexts);
  const { pressed } = useMessages(StampTexts);
  const t = useTokens();
  const name = useCityName()(city);
  const reduced = useReducedMotion();
  // Damga, sayfa yatışınca ele gelir.
  const settled = usePassportOpening(reduced);
  const press = useStampPress({ city, stamps, value, onStamp, reduced });
  const { phase, mark } = press;
  // Baştan basılı duran sayfa sevinmez, yalnızca durur.
  const [wasStamped] = useState(mark !== undefined);
  const fresh = mark !== undefined && !wasStamped;
  const words = [
    { now: !mark, title: messages.title, text: messages.help },
    { now: !!mark, title: messages.done(name), text: messages.kept },
  ];
  useAnnounce(fresh ? pressed(name) : undefined, useRef(true));

  // Buton işi bitince gider: okuyucunun imleci boşta kalmaz, sayfanın başlığına geçer.
  const title = useRef<HostInstance>(null);
  const keepFocus = useEffectEvent(() => {
    if (phase === 'done' && fresh) moveFocus(title.current);
  });
  useEffect(() => keepFocus(), [phase]);

  return (
    <Passport
      {...page}
      label={words[mark ? 1 : 0]!.title}
      size="lg"
      stamps={press.sheet}
      paired
      places={stamps.length}
      newStamp={fresh ? city : undefined}
      settled
      // Zıplayışın duran karesi havadadır: hareketi azaltan çocukta karakter yerinde sevinir.
      cheers={fresh ? (reduced ? 'correct' : 'jump') : undefined}
      // Sevinci bitince şehrin eşyasıyla durur: simit, şemsiye, top.
      pose={fresh && isCharacterPose(city) ? city : undefined}
      head={
        // İki söz aynı yerde durur, yerini uzunu belirler: damga basılınca kâğıt kıpırdamaz.
        <View style={styles.words}>
          {words.map(({ now, title: line, text }, index) => (
            <Animated.View key={line} aria-hidden={!now} style={[styles.word, { gap: t.space.xs }, index > 0 && styles.same, !now && styles.waiting, now && index > 0 && fresh && animate([fade, t.motion.fade])]}>
              <Heading ref={now ? title : undefined} level={2}>
                {line}
              </Heading>
              <Text tone="soft">{text}</Text>
            </Animated.View>
          ))}
        </View>
      }
      over={(sheet) => settled && phase !== 'done' && <Hand press={press} sheet={sheet} />}
      work={
        phase === 'done' ? (
          children
        ) : (
          <Button variant="secondary" fullWidth onPress={press.auto}>
            {messages.press}
          </Button>
        )
      }
    />
  );
}

/** Parmak bu kadar kayarsa damga basılmaz, taşınır. Kaydırılan ekran bundan geç başlar: damgayı tutan çocuk sayfayı kaydırmaz. */
const SLIP = 6;
/** Bundan kısa yol taşıma sayılmaz: titreyen parmak da basar. */
const TREMOR = 28;

/** Damga elde beklerken iki kez kâğıda yaklaşıp kalkar, ne yapılacağını gösterir. */
const wait = fromTokens<(side: number) => Keyframes>((t) => (side) => {
  const { rise } = t.stampPress;
  const up = { transform: [{ translateY: -rise * side }, { scale: t.scale.lifted }] };
  const near = { transform: [{ translateY: (-rise * side) / 4 }, { scale: 1 }] };
  return { '0%': up, '25%': near, '50%': up, '75%': near, '100%': up };
});
/** Basan damga kendi boyu kadar yükselip gider. */
const away = fromTokens<(side: number) => Keyframes>((t) => (side) => ({
  '0%': { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
  '60%': { opacity: 1 },
  '100%': { opacity: 0, transform: [{ translateY: -side }, { scale: t.scale.stamp }] },
}));
/** Mürekkep basılı durdukça çevreye yayılır. Kalan halka da aynı ölçüdedir. */
const soak = fromTokens<Keyframes>((t) => {
  const { newRing, newRingThin } = t.passportPage;
  return { '0%': { transform: [{ scale: 1 + newRingThin / stampBox }] }, '100%': { transform: [{ scale: 1 + newRing / stampBox }] } };
});
const withMotion = (to: number, { duration, easing }: Motion) => {
  'worklet';
  return withTiming(to, { duration, easing: Easing.bezier(...easing) });
};

/**
 * Çocuğun elindeki damga ve üstünde gezdiği kâğıt. Parmak durursa basar, damgayı tutup kayarsa taşır; kâğıda dokunup kaydıran sayfayı kaydırır.
 * Ekran okuyucu bunu atlar: aynı işi "Stamp it" yapar.
 */
function Hand({ press, sheet }: { press: ReturnType<typeof useStampPress>; sheet: PassportSheet }) {
  const t = useTokens();
  const { phase, place, turn } = press;
  const { width, height, side } = sheet;
  const home = sheet.corner(place);
  const [held, setHeld] = useState(false);
  const x = useSharedValue(home.x);
  const y = useSharedValue(home.y);
  const grab = useSharedValue({ x: 0, y: 0 });
  // Taşınmadığı sürece damga ineceği yerin tam üstündedir. Telefon dönünce yol almaz: eski yeri yeni sayfanın dışında kalabilir.
  const motion = t.motion.place;
  const last = useRef(width);
  useEffect(() => {
    if (held) return;
    const turned = last.current !== width;
    last.current = width;
    x.set(turned ? home.x : withMotion(home.x, motion));
    y.set(turned ? home.y : withMotion(home.y, motion));
  }, [held, width, home.x, home.y, x, y, motion]);

  const carry = (left: number, top: number) => press.carry({ x: left, y: top }, sheet);
  const inside = (at: number, room: number) => {
    'worklet';
    return Math.min(room - side, Math.max(0, at));
  };
  const drop = (moved: number) => {
    setHeld(false);
    if (moved < TREMOR) press.tap();
  };

  const onHold = (event: { translationX: number }) => {
    'worklet';
    scheduleOnRN(press.lean, event.translationX);
  };
  const start = () => {
    'worklet';
    scheduleOnRN(press.press);
  };
  const release = () => {
    'worklet';
    scheduleOnRN(press.release);
  };
  const tapped = () => {
    'worklet';
    scheduleOnRN(press.tap);
  };
  // Kâğıda basınca damga oraya gelir.
  const come = (event: { x: number; y: number }) => {
    'worklet';
    scheduleOnRN(carry, inside(event.x - side / 2, width), inside(event.y - side / 2, height));
  };
  const paper = useExclusiveGestures(
    usePanGesture({ testID: 'stamp-paper-hold', activateAfterLongPress: timing.stampHold, onBegin: come, onActivate: start, onUpdate: onHold, onFinalize: release }),
    useTapGesture({ testID: 'stamp-paper-tap', onActivate: tapped }),
  );
  const stamp = useExclusiveGestures(
    useCompetingGestures(
      usePanGesture({
        testID: 'stamp-carry',
        minDistance: SLIP,
        onActivate: () => {
          'worklet';
          grab.value = { x: x.value, y: y.value };
          scheduleOnRN(setHeld, true);
        },
        onUpdate: (event) => {
          'worklet';
          x.value = inside(grab.value.x + event.translationX, width);
          y.value = inside(grab.value.y + event.translationY, height);
          scheduleOnRN(carry, x.value, y.value);
        },
        onDeactivate: (event) => {
          'worklet';
          scheduleOnRN(drop, event.canceled ? Infinity : Math.hypot(event.translationX, event.translationY));
        },
      }),
      usePanGesture({ testID: 'stamp-hold', activateAfterLongPress: timing.stampHold, onActivate: start, onUpdate: onHold, onFinalize: release }),
    ),
    useTapGesture({ testID: 'stamp-tap', onActivate: tapped }),
  );

  const at = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { translateY: y.value }] }));
  const viewBox = `0 0 ${stampBox} ${stampBox}`;
  const { loading, icon, pressIn, pressOut } = t.motion;
  const lifted = { transform: [{ translateY: -t.stampPress.rise * side }, { scale: t.scale.lifted }] };
  const flat = { transform: [{ translateY: 0 }, { scale: 1 }] };
  return (
    <GestureHandlerRootView aria-hidden style={StyleSheet.absoluteFill}>
      <GestureDetector gesture={paper}>
        <View style={StyleSheet.absoluteFill} />
      </GestureDetector>
      <GestureDetector gesture={stamp}>
        <Animated.View style={[styles.stamp, { width: side, height: side }, at]}>
          <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ rotate: `${turn}deg` }] }, animate([fade, t.motion.fade])]}>
            {phase === 'down' && (
              <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ scale: 1 + t.passportPage.newRing / stampBox }] }, animate([soak(t), { duration: t.delay.stampSoak, delay: 0, easing: t.ease.lift }])]}>
                <Svg width="100%" height="100%" viewBox={viewBox}>
                  <Path d={stampOutline} fill={t.passportPage.new} />
                </Svg>
              </Animated.View>
            )}
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                styles.center,
                phase === 'ready' ? lifted : flat,
                phase === 'ready' && !held && animate([wait(t)(side), { ...loading, duration: 2 * loading.duration }]),
                phase === 'down' && transition(pressIn, 'transform'),
                phase === 'up' && [styles.waiting, animate([away(t)(side), icon])],
                phase === 'ready' && held && transition(pressOut, 'transform'),
              ]}
            >
              <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox={viewBox}>
                <Path d={stampOutline} fill={t.fill.primary.default} />
                <Circle cx={stampBox / 2} cy={stampBox / 2} r={stampBox * 0.33} fill={t.fill.primary.pressed} />
              </Svg>
              <View>
                <EmblemPrint size={side * 0.38} color={t.text.onPrimary} />
              </View>
            </Animated.View>
          </Animated.View>
        </Animated.View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  words: { flexDirection: 'row' },
  word: { width: '100%' },
  same: { marginLeft: '-100%' },
  waiting: { opacity: 0 },
  stamp: { position: 'absolute', left: 0, top: 0 },
  center: { alignItems: 'center', justifyContent: 'center' },
});
