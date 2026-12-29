import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { createToastQueue, timing, usePresence, useToastQueue, useMoment, type ToastActions, type ToastContent, type ToastEntry, type ToastProps as CoreToastProps, type ToastProviderProps, type ToastQueue } from '@ds/core';
import { Button } from '../Button/Button.tsx';
import { AppContext, resolveTokens, TokensContext, useApp, useReducedMotion, useTokens, type AppContextValue } from '../AppProvider/context.ts';
import { useDevice } from '../AppProvider/device.ts';
import { announce } from '../internal/announce.ts';
import { ContainerProvider, RowContext, useFitItem } from '../internal/container.tsx';
import { DisabledContext } from '../internal/disabled.ts';
import { InkContext } from '../internal/ink.ts';
import { useInterrupt } from '../internal/interrupt.tsx';
import { Leaving } from '../internal/leaving.tsx';
import type { Path } from '../internal/motion.ts';
import { useWay } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { Notice, useNoticeBox, useNoticeText } from '../internal/notice.tsx';
import { useScreenReader } from '../internal/screen-reader.ts';
import { useWindowInsets } from '../internal/screen.ts';
import { TimeContext, TimeLine, type NoticeTime } from '../internal/time-line.tsx';
import { pickStage, putLayer, ToastStageContext, type StageLayer, type ToastStage } from '../internal/toast-stage.ts';
import { TriggerProvider } from '../internal/trigger.tsx';

export type { ToastActions, ToastContent, ToastProviderProps } from '@ds/core';
export interface ToastProps extends CoreToastProps, NativeProps {}

/** Haberin kutusu. Uygulamada `useToast` çizer; belgede ve görsel testte tek başına durur. */
export function Toast({ title, description, tone = 'neutral', variant, showTime, icon, action, onClose, testID, style, ref }: ToastProps) {
  const t = useTokens();
  const token = t.toast;
  const fitItem = useFitItem(false);
  const { tint, time: line } = useNoticeBox(tone, variant);
  const time = use(TimeContext);
  return (
    <View ref={ref} testID={testID} style={[fitItem, styles.box, { padding: token.padding, borderWidth: t.lineWidth.control, borderColor: token.border, borderRadius: token.radius, backgroundColor: token.fill }, tint && { borderColor: tint.edge, backgroundColor: tint.fill }, style]}>
      <View style={{ maxWidth: token.width - 2 * (token.padding + t.lineWidth.control) }}>
        <Notice
          tone={tone}
          variant={variant}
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
      {showTime && time !== null && <TimeLine {...line} radius={token.radius - t.lineWidth.control} time={time ?? null} />}
    </View>
  );
}

const ToastContext = createContext<ToastActions | null>(null);

/** Haber gösterir: `const toast = useToast(); toast.show({ title: 'Report saved' })`. */
export function useToast(): ToastActions {
  const toast = use(ToastContext);
  if (!toast) throw new Error('useToast: ekranın üstünde ToastProvider yok. Uygulamanın köküne, AppProvider’ın içine bir kez koy.');
  // Haberi kök çizer ama çağıran ekran söyler: boyunu, sözünü ve kırmızıya izni onun kitlesi belirler.
  const { audience } = useApp();
  return useMemo(() => ({ ...toast, show: (content, options) => toast.show({ audience, ...content }, options) }), [toast, audience]);
}

/**
 * Haberlerin sahibi. Uygulamanın kökünde, AppProvider'ın içinde bir kez durur.
 * Haberi kök çizer; açık bir katman varsa o katman kendi penceresinde çizer. Süre, ses ve okuyucuya söylenen cümle burada
 * kaldığı için haber yer değiştirince hiçbiri baştan başlamaz.
 */
export function ToastProvider({ children, queue: given }: ToastProviderProps) {
  const [own] = useState(() => createToastQueue<ToastContent>());
  const queue = given ?? own;
  const actions = useMemo<ToastActions>(() => ({ show: queue.show, dismiss: queue.dismiss }), [queue]);
  const { held, closing } = useHeldToast(queue);

  // Görünmüş haber. Yalnızca katman değişince sorulur: haber yeni pencerede yerinde mi duracak, baştan mı gelecek?
  const drawn = useRef<string | null>(null);
  const [seen, setSeen] = useState<string | null>(null);
  const [layers, setLayers] = useState<readonly StageLayer[]>([]);
  const [place, setPlace] = useState<string | null>(null);
  const isSeen = held !== null && seen === held.id;
  const next = pickStage(layers, place, isSeen);
  if (next !== place) setPlace(next);
  const change = useCallback((edit: (known: readonly StageLayer[]) => readonly StageLayer[]) => {
    setLayers(edit);
    setSeen(drawn.current);
  }, []);
  const setLayer = useCallback((layer: StageLayer) => change((known) => putLayer(known, layer)), [change]);
  const dropLayer = useCallback((id: string) => change((known) => known.filter((layer) => layer.id !== id)), [change]);

  const app = useApp();
  const audience = held?.content.audience ?? app.audience;
  const scope = useMemo(() => ({ ...app, audience }), [app, audience]);
  const tokens = resolveTokens(scope, useDevice(), useReducedMotion());
  const stage = useMemo<ToastStage>(() => {
    const region = held && (
      <OwnScope app={scope} tokens={tokens}>
        <ToastSpot key={held.id} content={held.content} duration={held.duration} isTimed={held.isTimed} arrives={!isSeen} closing={closing} queue={queue} />
      </OwnScope>
    );
    return { place, region, setLayer, dropLayer };
  }, [held, isSeen, closing, queue, scope, tokens, place, setLayer, dropLayer]);
  return (
    <ToastContext value={actions}>
      <ToastStageContext value={stage}>{children}</ToastStageContext>
      {held && <ToastVoice key={held.id} content={held.content} isTimed={held.isTimed} queue={queue} onDrawn={() => (drawn.current = held.id)} />}
      {place === null && stage.region}
    </ToastContext>
  );
}

/** Ekrandaki tek haber. Sıradaki, önceki gittikten sonra gelir. */
function useHeldToast(queue: ToastQueue<ToastContent>): { held: ToastEntry<ToastContent> | null; closing: boolean } {
  const { current } = useToastQueue(queue);
  const reduced = useReducedMotion();
  const [held, setHeld] = useState(current);
  const isOpen = current !== null && current.id === held?.id;
  const { phase, isMounted, finish } = usePresence(isOpen, reduced ? timing.reduced : timing.close);
  if (held !== current && (isOpen || !isMounted)) setHeld(current);
  useInterrupt(phase === 'closing', finish);
  return { held, closing: phase === 'closing' };
}

/** Haber hangi pencerede çizilirse çizilsin kökteki görünüşünü korur: çevresindeki satır, mürekkep ve kapalı hâl ona geçmez. */
function OwnScope({ app, tokens, children }: { app: AppContextValue; tokens: ReturnType<typeof useTokens>; children: ReactNode }) {
  return (
    <AppContext value={app}>
      <TokensContext value={tokens}>
        <InkContext value={null}>
          <RowContext value={false}>
            <DisabledContext value={false}>
              <TriggerProvider value={null}>{children}</TriggerProvider>
            </DisabledContext>
          </RowContext>
        </InkContext>
      </TokensContext>
    </AppContext>
  );
}

/** Haberin sesi, okuyucuya söylenen cümlesi ve süresini durduran hâli. Haber pencere değiştirse de bir kez kurulur. */
function ToastVoice({ content, isTimed, queue, onDrawn }: { content: ToastContent; isTimed: boolean; queue: ToastQueue<ToastContent>; onDrawn: () => void }) {
  const moment = useMoment();
  const said = useNoticeText(content.tone ?? 'neutral', content.title, content.description);
  const start = useRef({ moment, drawn: onDrawn });
  useEffect(() => {
    start.current.moment('notice');
    // Bir kare çizilince görünmüş sayılır. Aynı anda kapanan pencerede başlayan haber hareketini yeni yerinde oynar.
    const frame = requestAnimationFrame(() => start.current.drawn());
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => announce(said), [said]);

  // Ekran okuyucuyla butona ulaşmak zaman alır: içinde iş olan haber kendiliğinden kapanmaz.
  const waits = useWaits(content, isTimed);
  useEffect(() => {
    if (!waits) return;
    queue.pause('focus');
    return () => queue.resume('focus');
  }, [waits, queue]);
  return null;
}

/** Haber kapatılana kadar durur mu? Hata okunup kapatılmadan gitmez; uygulama kendi süresini verdiyse o geçerlidir. */
function useWaits({ action, tone }: ToastContent, isTimed: boolean): boolean {
  const reader = useScreenReader();
  return (reader && Boolean(action)) || (tone === 'danger' && !isTimed);
}

/** Haber üstten iner, oraya döner. */
const drop: Path = { away: [{ translateY: '-100%' }], home: [{ translateY: '0%' }] };
/** Bu hızdan (px/sn) çabuk itilen haber, yol kısa da olsa gider. */
const FLICK = 500;

/** Haberin ekrandaki yeri. Üstten gelir: ana buton her zaman alttadır, haber onu örtmez. */
function ToastSpot({ content, duration: whole, isTimed, arrives, closing, queue }: { content: ToastContent; duration: number | null; isTimed: boolean; arrives: boolean; closing: boolean; queue: ToastQueue<ToastContent> }) {
  const t = useTokens();
  const insets = useWindowInsets();
  const { action } = content;
  // Görünmüş haber yeni pencerede yerinde durur, ikinci kez gelmez.
  const way = useWay(t.motion.open, drop, { closing, here: !arrives });
  // Parmak üstündeyken pencere değişirse bırakıldığı haberi buraya gelmez.
  useEffect(() => () => queue.resume('touch'), [queue]);

  // Giderken çizgi olduğu yerde kalır: sıradaki haberin süresi buraya yazılmaz.
  const { left, paused } = useToastQueue(queue);
  const waits = useWaits(content, isTimed);
  const running = !closing && !waits && whole !== null && left !== null ? { left, total: whole, paused } : null;
  const [time, setTime] = useState<NoticeTime | null>(running);
  if (running && (running.left !== time?.left || running.paused !== time.paused || running.total !== time.total)) setTime(running);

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
      <ContainerProvider sides={t.toast.margin * 2} style={[styles.lane, { paddingTop: Math.max(t.toast.margin, insets?.top ?? 0), paddingHorizontal: t.toast.margin }]}>
        <GestureDetector gesture={pan}>
          <Animated.View
            onAccessibilityEscape={close}
            onTouchStart={() => queue.pause('touch')}
            onTouchEnd={() => queue.resume('touch')}
            onTouchCancel={() => queue.resume('touch')}
            onLayout={({ nativeEvent }) => height.set(nativeEvent.layout.height)}
            style={[styles.hold, follow]}
          >
            <Animated.View style={[styles.hold, way]}>
              <Leaving when={closing}>
                <TimeContext value={time}>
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
                </TimeContext>
              </Leaving>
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
