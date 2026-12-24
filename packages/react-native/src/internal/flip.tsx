import { useEffect, useEffectEvent, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { Motion } from '@tofygo/tokens/native';
import { useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { useInterrupt } from './interrupt.tsx';
import { transition } from './motion.ts';

/**
 * Durum değişince başlayan dönüşü izler. Ekrana dokunulunca dönüş son hâline geçer.
 * `from`: son dönüşten önceki durum. `cut`: dönüş yarıda kesildi, ardından gelen hareket de oynamaz.
 */
export function useTurn<State extends string>(state: State, motion: Motion, onEnd?: (from: State) => void) {
  const [last, setLast] = useState({ state, from: state, cut: false });
  const turning = last.state !== state;
  const finish = (cut: boolean) => {
    if (!turning) return;
    setLast({ state, from: last.state, cut });
    onEnd?.(last.state);
  };
  useInterrupt(turning, () => finish(true));
  const end = useEffectEvent(() => finish(false));
  useEffect(() => {
    if (!turning) return;
    const timer = setTimeout(end, motion.duration);
    return () => clearTimeout(timer);
  }, [turning, state, motion.duration]);
  return { turning, from: turning ? last.state : last.from, cut: !turning && last.cut };
}

export interface FlipProps {
  /** Kapalıyken görünen yüz. */
  front: ReactNode;
  /** Açılınca görünen yüz. */
  back: ReactNode;
  open: boolean;
  turning: boolean;
  motion: Motion;
}

/**
 * İki yüz üst üste durur ve birlikte döner. Kutunun boyu uzun olan yüze uyar: ikinci yüz satırda birincinin üstüne kayar.
 * Azaltılmış harekette dönmez, yüz yerinde belirir.
 */
export function Flip({ front, back, open, turning, motion }: FlipProps) {
  const t = useTokens();
  const still = useReducedMotion();
  const side = (shown: boolean, away: string) =>
    still
      ? [{ opacity: shown ? 1 : t.opacity.hidden }, transition(t.motion.fade, 'opacity')]
      : // `perspective` ilk sırada olmalı: Android arkası dönük yüzü ancak böyle gizler.
        // Dönüş bitince arkadaki yüz tümüyle kalkar.
        [styles.turned, { opacity: shown || turning ? 1 : t.opacity.hidden, transform: [{ perspective: t.flip.depth }, { rotateY: shown ? '0deg' : away }] }, turning && transition(motion, 'transform')];
  return (
    <View style={styles.row}>
      <Animated.View aria-hidden={open} style={[styles.side, side(!open, '180deg')]}>
        {front}
      </Animated.View>
      <Animated.View aria-hidden={!open} style={[styles.side, styles.over, side(open, '-180deg')]}>
        {back}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexGrow: 1, width: '100%' },
  side: { width: '100%', flexShrink: 0 },
  // Kenar payıyla (`marginStart`) kaydırılmaz: eni ile payı birbirini götürür, kap daralınca Yoga yüzü yeniden ölçmez ve yüz eski eninde kalır.
  over: { start: '-100%' },
  turned: { backfaceVisibility: 'hidden' },
});
