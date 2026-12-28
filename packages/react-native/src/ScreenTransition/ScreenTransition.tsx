import { use, useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { CharacterHoldContext, useScreens, useMoment, type ScreenTransitionProps as CoreScreenTransitionProps } from '@ds/core';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useReducedMotion, useApp, useTokens } from '../AppProvider/context.ts';
import { useFocusWhenSeen } from '../internal/announce.ts';
import { RowContext, useContainer, useRowItem } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { Leaving } from '../internal/leaving.tsx';
import { animate, fade, fadeOut, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { RevealContext, SteadyContext } from '../internal/screen.ts';

export interface ScreenTransitionProps extends CoreScreenTransitionProps, NativeProps {}

const slide = (from: number, to: number): Keyframes => ({ from: { transform: [{ translateX: `${from * 100}%` }] }, to: { transform: [{ translateX: `${to * 100}%` }] } });
/** Ekran pasaport sayfası gibi yana kayar. */
const pages = { forward: { enter: slide(1, 0), leave: slide(0, -1) }, back: { enter: slide(-1, 0), leave: slide(0, 1) } };
/** Yola basılan izler. */
const steps = [0, 1, 2];
const step: Keyframes = { '0%': { opacity: 0 }, '40%': { opacity: 1 }, '100%': { opacity: 0 } };

export function ScreenTransition({ screenKey, children, direction, kind, onEnd, testID, style, ref }: ScreenTransitionProps) {
  const t = useTokens();
  const token = t.screenTransition;
  const moment = useMoment();
  const { audience } = useApp();
  const reduced = useReducedMotion();
  const rowItem = useRowItem();
  const { reached, onLayout } = useContainer();
  const { now, leaving, run, playing, ...way } = useScreens({ screenKey, children, direction, kind });
  const box = useRef<HostInstance>(null);
  const screen = useRef<HostInstance>(null);
  const reveal = use(RevealContext);
  /** Dar kapta karakter geçer. Geniş kapta şehre CityWindow girer; burada yalnızca sayfa kayar. */
  const isWalk = hasCharacter && playing && way.kind === 'city' && !reached.includes('md') && !reduced;
  const isPage = playing && !isWalk;
  /** Karakter geçti, zemini açılıyor. Yeni ekran altında hazırdır, dokunuşu o alır. */
  const [isLifted, setLifted] = useState(false);
  const isLifting = isLifted && !playing;
  /** Giden ekran görüldüğü yerde ve boyda kalır: kaydırılmışsa başına sıçramaz, gelen ekran uzunsa altındaki buton aşağı kaymaz. */
  const [scrolled, setScrolled] = useState({ run: 0, by: 0 });
  const [tall, setTall] = useState(0);
  const [held, setHeld] = useState({ run, tall });
  if (held.run !== run) setHeld({ run, tall });
  const { height } = useWindowDimensions();

  const finish = () => {
    setLifted(isWalk);
    way.end();
    onEnd?.();
  };
  const end = useEffectEvent(finish);
  useInterrupt(playing, finish);
  const length = Math.max(t.motion.screen.duration, t.motion.fade.duration);
  useEffect(() => {
    if (!isPage) return;
    const timer = setTimeout(() => end(), length);
    return () => clearTimeout(timer);
  }, [isPage, run, length]);
  useEffect(() => {
    if (!isLifting) return;
    const timer = setTimeout(() => setLifted(false), t.motion.fade.duration);
    return () => clearTimeout(timer);
  }, [isLifting, t]);
  const arrive = useEffectEvent(() => {
    if (!isWalk) moment('screen-change');
    // Kaydırılmış ekranda yeni soru öncekinin kaldığı yerden değil, başından başlar.
    reveal?.(box.current, 'start', 0, (by) => setScrolled({ run, by }));
  });
  useEffect(() => {
    if (run > 0) arrive();
  }, [run]);
  // Yeni ekran geçiş bitince görünür: karakter yürürken altında saydam bekler.
  useFocusWhenSeen(screen, run > 0 && !playing, t.motion.fade.duration);

  const page = pages[way.direction];
  const against = pages[way.direction === 'forward' ? 'back' : 'forward'];
  return (
    <View ref={useMergedRef(box, ref)} testID={testID} onLayout={(event) => {
        onLayout(event);
        setTall(event.nativeEvent.layout.height);
      }} style={[styles.box, playing && styles.clip, rowItem, style]}>
      {/* İçindeki ekran kırılımını kendi kabından alır; geçiş araya yeni bir kap koymaz. */}
      <RowContext value={false}>
        {/* Giden sayfa solmaz: altından uygulamanın zemini parlardı. */}
        {leaving && (
          <Animated.View key={leaving.key} aria-hidden style={[styles.leaving, held.tall > 0 && { height: held.tall }, scrolled.run === run && { top: scrolled.by }, isPage && animate([page.leave, t.motion.screen])]}>
            {/* Gelen ekranla aynı kutudadır: giden ekran geçişte yeniden kurulmaz, yazısı ve sesi yarıda kesilmez. */}
            <View style={[styles.screen, styles.plain]}>
              <CharacterHoldContext value>
                <Leaving>
                  <SteadyContext value={isPage ? animate([against.leave, t.motion.screen]) : undefined}>{leaving.children}</SteadyContext>
                </Leaving>
              </CharacterHoldContext>
            </View>
          </Animated.View>
        )}
        <Animated.View key={now.key} style={[styles.screen, { opacity: isWalk ? 0 : 1 }, isPage && animate([page.enter, t.motion.screen], [fade, t.motion.fade])]}>
          <View ref={screen} tabIndex={run > 0 ? -1 : undefined} style={[styles.screen, styles.plain]}>
            <CharacterHoldContext value={isWalk}>
              <Leaving when={false}>
                <SteadyContext value={isPage ? animate([against.enter, t.motion.screen]) : undefined}>{now.children}</SteadyContext>
              </Leaving>
            </CharacterHoldContext>
          </View>
        </Animated.View>
        {isPage && audience === 'child' && (
          // Yolun izleri: gidilen yöne üç adım, geçişle birlikte silinir.
          <View aria-hidden style={[styles.steps, { bottom: token.steps.bottom, gap: token.steps.gap, transform: [{ scaleX: way.direction === 'back' ? -1 : 1 }] }]}>
            {steps.map((turn) => (
              <Animated.View key={turn} style={[{ opacity: 0 }, animate([step, t.motion.fade, { delay: t.delay.bar * turn }])]}>
                <View style={{ transform: [{ translateY: turn % 2 ? token.steps.size * -0.6 : 0 }, { rotate: '90deg' }] }}>
                  <EmblemPrint size={token.steps.size} color={token.steps.fill} />
                </View>
              </Animated.View>
            ))}
          </View>
        )}
        {(isWalk || isLifting) && (
          // Yeni şehre geçiş: karakter tek renk zeminde yürür, bitince yeni ekran altında hazırdır.
          <Animated.View aria-hidden style={[styles.walk, { zIndex: t.layer.raised, backgroundColor: token.walk }, isLifting && styles.through, animate([isLifting ? fadeOut : fade, t.motion.fade])]}>
            {/* Yeni sayfa ekrandan uzunsa karakter sayfanın değil ekranın ortasında yürür. */}
            {isWalk && (
              <View style={[styles.scene, { maxHeight: height }]}>
                <CharacterStage key={run} motion="pass-by" size="lg" alt="" onEnd={finish} style={styles.across} />
              </View>
            )}
          </Animated.View>
        )}
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexGrow: 1, width: '100%' },
  clip: { overflow: 'hidden' },
  screen: { flexGrow: 1 },
  /** Web önizlemesinde odak çizgisi görünmesin: ekran basılacak bir yer değildir. */
  plain: { outlineWidth: 0 },
  /** Karakter kabın bir ucundan girer, öbür ucundan çıkar. */
  across: { width: '100%', maxWidth: '100%', height: 'auto', aspectRatio: 1 },
  leaving: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  steps: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' },
  walk: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  scene: { height: '100%', alignItems: 'center', justifyContent: 'center' },
  through: { pointerEvents: 'none' },
});
