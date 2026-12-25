import { use, useEffect, useEffectEvent, useRef } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { useScreens, useMoment, type ScreenTransitionProps as CoreScreenTransitionProps } from '@ds/core';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useReducedMotion, useApp, useTokens } from '../AppProvider/context.ts';
import { useFocusWhenSeen } from '../internal/announce.ts';
import { RowContext, useContainer, useRowItem } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, fade, fadeOut, transition, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { RevealContext } from '../internal/screen.ts';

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

  const finish = () => {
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
  const arrive = useEffectEvent(() => {
    if (!isWalk) moment('screen-change');
    // Kaydırılmış ekranda yeni soru öncekinin kaldığı yerden değil, başından başlar.
    reveal?.(box.current, 'start');
  });
  useEffect(() => {
    if (run > 0) arrive();
  }, [run]);
  // Yeni ekran geçiş bitince görünür: karakter yürürken altında saydam bekler.
  useFocusWhenSeen(screen, run > 0 && !playing, t.motion.fade.duration);

  const page = pages[way.direction];
  return (
    <View ref={useMergedRef(box, ref)} testID={testID} onLayout={onLayout} style={[styles.box, playing && styles.clip, rowItem, style]}>
      {/* İçindeki ekran kırılımını kendi kabından alır; geçiş araya yeni bir kap koymaz. */}
      <RowContext value={false}>
        {leaving && (
          <Animated.View key={leaving.key} aria-hidden style={[styles.leaving, isPage && animate([page.leave, t.motion.screen], [fadeOut, t.motion.screen])]}>
            {leaving.children}
          </Animated.View>
        )}
        <Animated.View key={now.key} style={[styles.screen, { opacity: isWalk ? 0 : 1 }, !isWalk && transition(t.motion.fade, 'opacity'), isPage && animate([page.enter, t.motion.screen], [fade, t.motion.fade])]}>
          <View ref={screen} tabIndex={run > 0 ? -1 : undefined} style={[styles.screen, styles.plain]}>
            {now.children}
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
        {isWalk && (
          // Yeni şehre geçiş: karakter tek renk zeminde yürür, bitince yeni ekran altında hazırdır.
          <Animated.View aria-hidden style={[styles.walk, { zIndex: t.layer.raised, backgroundColor: token.walk }, animate([fade, t.motion.fade])]}>
            <CharacterStage key={run} motion="pass-by" size="lg" alt="" onEnd={finish} style={styles.across} />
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
  walk: { ...StyleSheet.absoluteFill, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
});
