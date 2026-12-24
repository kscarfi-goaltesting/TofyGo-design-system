import { createContext, use, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import { createToastQueue, timing, usePresence, useToastQueue, type ToastActions, type ToastContent, type ToastProps as CoreToastProps, type ToastProviderProps, type ToastQueue } from '@tofygo/core';
import { Button } from '../Button/Button.tsx';
import { useEffects, useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { ContainerProvider, useFitItem } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, fade, fadeOut, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { Notice, useNoticeText } from '../internal/notice.tsx';
import { useScreenReader } from '../internal/screen-reader.ts';

export type { ToastActions, ToastContent, ToastProviderProps } from '@tofygo/core';
export interface ToastProps extends CoreToastProps, NativeProps {}

/** Haberin kutusu. Uygulamada `useToast` çizer; belgede ve görsel testte tek başına durur. */
export function Toast({ title, description, tone = 'neutral', icon, action, onClose, testID, style, ref }: ToastProps) {
  const t = useTokens();
  const token = t.toast;
  const fitItem = useFitItem();
  return (
    <View ref={ref} testID={testID} style={[fitItem, styles.box, { padding: token.padding, borderWidth: t.lineWidth.control, borderColor: token.border, borderRadius: token.radius, backgroundColor: token.fill }, style]}>
      <View style={{ maxWidth: token.width - 2 * (token.padding + t.lineWidth.control) }}>
        <Notice
          tone={tone}
          icon={icon}
          title={title}
          onClose={onClose}
          hug
          action={
            action && (
              <Button size="sm" variant="secondary" onPress={action.onPress}>
                {action.label}
              </Button>
            )
          }
        >
          {description}
        </Notice>
      </View>
    </View>
  );
}

const ToastContext = createContext<ToastActions | null>(null);

/** Haber gösterir: `const toast = useToast(); toast.show({ title: 'Report saved' })`. */
export function useToast(): ToastActions {
  const toast = use(ToastContext);
  if (!toast) throw new Error('useToast: ekranın üstünde ToastProvider yok. Uygulamanın köküne, TofyProvider’ın içine bir kez koy.');
  return toast;
}

/** Haberlerin çizildiği yer. Uygulamanın kökünde, TofyProvider'ın içinde bir kez durur. */
export function ToastProvider({ children, queue: given }: ToastProviderProps) {
  const [own] = useState(() => createToastQueue<ToastContent>());
  const queue = given ?? own;
  const actions = useMemo<ToastActions>(() => ({ show: queue.show, dismiss: queue.dismiss }), [queue]);
  return (
    <ToastContext value={actions}>
      {children}
      <ToastRegion queue={queue} />
    </ToastContext>
  );
}

/** Ekrandaki tek haber. Üstten gelir: ana buton her zaman alttadır, haber onu örtmez. */
function ToastRegion({ queue }: { queue: ToastQueue<ToastContent> }) {
  const { current } = useToastQueue(queue);
  const reduced = useReducedMotion();
  // Sıradaki haber, önceki gittikten sonra gelir.
  const [held, setHeld] = useState(current);
  const isOpen = current !== null && current.id === held?.id;
  const { phase, isMounted, finish } = usePresence(isOpen, reduced ? timing.reduced : timing.close);
  if (held !== current && (isOpen || !isMounted)) setHeld(current);
  useInterrupt(phase === 'closing', finish);
  return held && <ToastSpot key={held.id} content={held.content} closing={phase === 'closing'} queue={queue} />;
}

const arrive: Keyframes = { from: { transform: [{ translateY: '-100%' }] }, to: { transform: [{ translateY: '0%' }] } };
const leave: Keyframes = { from: { transform: [{ translateY: '0%' }] }, to: { transform: [{ translateY: '-100%' }] } };
/** Bu hızdan (px/sn) çabuk itilen haber, yol kısa da olsa gider. */
const FLICK = 500;

function ToastSpot({ content, closing, queue }: { content: ToastContent; closing: boolean; queue: ToastQueue<ToastContent> }) {
  const t = useTokens();
  const effects = useEffects();
  const insets = use(SafeAreaInsetsContext);
  const said = useNoticeText(content.tone ?? 'neutral', content.title, content.description);
  const sound = useRef(effects.sound);
  useEffect(() => sound.current('notification'), []);
  useEffect(() => announce(said), [said]);

  // Ekran okuyucuyla butona ulaşmak zaman alır: içinde iş olan haber kendiliğinden kapanmaz.
  const { action } = content;
  const reader = useScreenReader();
  const waits = reader && Boolean(action);
  useEffect(() => {
    if (!waits) return;
    queue.pause('focus');
    return () => queue.resume('focus');
  }, [waits, queue]);

  const close = () => queue.dismiss();
  const offset = useSharedValue(0);
  const height = useSharedValue(0);
  const { duration, easing } = t.motion.open;
  const back = Easing.bezier(...easing);
  const pan = usePanGesture({
    enabled: !closing,
    testID: 'toast-drag',
    activeOffsetY: [-4, 4],
    onUpdate: (event) => {
      'worklet';
      offset.value = Math.min(0, event.translationY);
    },
    onDeactivate: (event) => {
      'worklet';
      if (-offset.value > height.value / 3 || event.velocityY < -FLICK) scheduleOnRN(close);
      else offset.value = withTiming(0, { duration, easing: back });
    },
  });
  const follow = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));
  return (
    <GestureHandlerRootView style={[styles.region, { zIndex: t.layer.toast }]}>
      <ContainerProvider style={[styles.lane, { paddingTop: Math.max(t.toast.margin, insets?.top ?? 0), paddingHorizontal: t.toast.margin }]}>
        <GestureDetector gesture={pan}>
          <Animated.View
            onTouchStart={() => queue.pause('touch')}
            onTouchEnd={() => queue.resume('touch')}
            onTouchCancel={() => queue.resume('touch')}
            onLayout={({ nativeEvent }) => height.set(nativeEvent.layout.height)}
            style={[styles.hold, follow]}
          >
            <Animated.View style={[styles.hold, closing ? animate([leave, t.motion.close], [fadeOut, t.motion.fade]) : animate([arrive, t.motion.open], [fade, t.motion.fade])]}>
              <Toast
                {...content}
                onClose={close}
                action={
                  action && {
                    label: action.label,
                    onPress: () => {
                      action.onPress();
                      close();
                    },
                  }
                }
              />
            </Animated.View>
          </Animated.View>
        </GestureDetector>
      </ContainerProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  // Kabın sınırı burada, haberin kendi sınırı içindeki kutudadır. `100%` olmadan Yoga satırı daraltmaz, haber ekrandan taşar.
  box: { maxWidth: '100%' },
  region: { position: 'absolute', top: 0, left: 0, right: 0, flex: 0, pointerEvents: 'box-none' },
  lane: { alignItems: 'center', pointerEvents: 'box-none' },
  hold: { maxWidth: '100%' },
});
