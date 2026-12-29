import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useCountdown, usePresence, type BannerProps as CoreBannerProps } from '@ds/core';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { ContainerScope, useBasisItem, useContainer } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { Leaving } from '../internal/leaving.tsx';
import { animate, fadeOut, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { Notice, useNoticeBox, useNoticeText } from '../internal/notice.tsx';
import { useQuietPause } from '../internal/quiet-pause.ts';
import { TimeLine } from '../internal/time-line.tsx';

export interface BannerProps extends CoreBannerProps, NativeProps {}

const away: Keyframes = { from: { transform: [{ translateY: '0%' }] }, to: { transform: [{ translateY: '-100%' }] } };

export function Banner({ title, description, tone = 'info', variant, icon, action, closeAfter, onClose, testID, style, ref }: BannerProps) {
  const t = useTokens();
  const token = t.banner;
  const still = useReducedMotion();
  const { reached, onLayout } = useContainer();
  const place = useBasisItem(token.basis);
  const [open, setOpen] = useState(true);
  const { phase, isMounted, finish } = usePresence(open, still ? t.motion.reduced.duration : t.motion.open.duration);
  const closing = phase === 'closing';

  // Haber her zaman sonradan gelebilir, bu yüzden ilk çizimde de söylenir.
  const shown = useRef(true);
  useAnnounce(useNoticeText(tone, title, description), shown);

  // Uygulama şeridi hareket bitince kaldırır. Dokunuş beklemez: hareketi bitirir, haber o an gider.
  const closed = useEffectEvent(() => onClose?.());
  useEffect(() => {
    if (!isMounted) closed();
  }, [isMounted]);
  useInterrupt(closing, finish);

  const { tint, time: line } = useNoticeBox(tone, variant);
  // Süre, haber okunurken ya da kullanılırken işlemez (WCAG 2.2.1).
  const time = useCountdown(open && closeAfter ? closeAfter : null, () => setOpen(false));
  useQuietPause(time);

  if (!isMounted) return null;
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} onTouchStart={() => time.pause('touch')} onTouchEnd={() => time.resume('touch')} onTouchCancel={() => time.resume('touch')} style={[closing && styles.over, place, style]}>
      {/* Kapanırken yeri hemen boşalır: sayfa yukarı gelir, şerit onun üstünden kayıp çekilir. */}
      <View style={closing && styles.clip} aria-hidden={closing}>
        <Animated.View
          style={[
            { paddingVertical: token.padding.block, paddingHorizontal: reached.includes('lg') ? token.padding.wide : token.padding.narrow, backgroundColor: token.fill },
            tint && { borderBottomWidth: t.lineWidth.control, borderBottomColor: tint.edge, backgroundColor: tint.fill },
            closing && (still ? animate([fadeOut, t.motion.reduced]) : animate([away, t.motion.open])),
          ]}
        >
          <View style={[styles.content, { maxWidth: token.maxWidth }]}>
            <Leaving when={closing}>
              <ContainerScope reached={reached}>
                <Notice tone={tone} variant={variant} icon={icon} title={title} action={action} onClose={onClose && (() => setOpen(false))}>
                  {description}
                </Notice>
              </ContainerScope>
            </Leaving>
          </View>
          {closeAfter !== undefined && time.left !== null && <TimeLine {...line} time={{ left: time.left, total: closeAfter, paused: time.paused }} />}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  over: { zIndex: 1 },
  clip: { position: 'absolute', top: 0, left: 0, right: 0, overflow: 'hidden', pointerEvents: 'none' },
  content: { width: '100%', alignSelf: 'center' },
});
