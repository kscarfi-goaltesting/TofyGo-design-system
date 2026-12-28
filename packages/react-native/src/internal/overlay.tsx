/**
 * Açılan katmanların ortak parçası. Adları ve görünüşü web'deki `internal/overlay.tsx` ile aynıdır.
 *
 *   AnchoredLayer   Bir butona bağlı panel: Popover, menü, Select, Combobox, DatePicker, TimePicker.
 *                   Pencere `md`den darsa aynı içerik alttan açılan panele girer.
 *   ModalLayer      Perdeli pencere: Dialog ve Sheet.
 *   OverlayPreview  İçindeki açık katmanı bulunduğu yere çizer: belge, kural çizimi, görsel test.
 *
 * Her katman kendi `Modal`'ında durur: ekran okuyucu arkayı okumaz, Android geri tuşu kapatır, bağlamlar kendiliğinden geçer.
 *   <AnchoredLayer anchor={{ ref: button, isOpen, onOpenChange }} title={label} width={t.popover.width.sm}>…</AnchoredLayer>
 */
import { createContext, use, useCallback, useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type Ref, type RefObject } from 'react';
import { Keyboard, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type HostInstance, type LayoutChangeEvent, type StyleProp, type TextInputInstance, type ViewProps, type ViewStyle } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming, type AnimatedProps } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { commonTexts, ControlGroupContext, timing, useLastShown, useMessages, usePresence, type Placement } from '@ds/core';
import { CloseIcon } from '@ds/icons';
import { overrideColors } from '@ds/tokens/native';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Text } from '../Text/Text.tsx';
import { TokensContext, useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { moveFocus, useFocusWhenSeen } from './announce.ts';
import { ContainerProvider, RowContext, useAtLeast } from './container.tsx';
import { InkContext } from './ink.ts';
import { InterruptArea, useInterrupt } from './interrupt.tsx';
import { Leaving } from './leaving.tsx';
import { animate, fade, settleFrom, slideUp, type Path } from './motion.ts';
import { useWay } from './moving.tsx';
import { centerOf, latestPress, OpenerContext, stillThere } from './opener.ts';
import { JointContext } from './press.tsx';
import { useReveal } from './reveal.ts';
import { RevealContext, useWindowInsets } from './screen.ts';
import { fromTokens } from './styles.ts';
import { SurfaceContext } from './surface.ts';
import { LayerContext, useToastStage } from './toast-stage.ts';
import { TriggerProvider } from './trigger.tsx';

/** `OverlayPreview` içinde miyiz? */
export const PreviewContext = createContext(false);

/** Açık katmanı bulunduğu yere çizer. Perde ve ayrı pencere yoktur; ürün ekranında kullanılmaz. */
export const OverlayPreview = ({ children }: { children: ReactNode }) => <PreviewContext value>{children}</PreviewContext>;

/** Katmanın kabı penceredir; dar mı diye ona bakılır. */
export const useNarrowWindow = (): boolean => useWindowDimensions().width < useTokens().breakpoint.md;

interface LayerProps {
  children?: ReactNode;
  /** Katmanın adı. Başlık satırı yoksa yalnızca okunur. */
  title: string;
  /** Panelin geniş penceredeki genişliği. */
  width: number;
  testID?: string | undefined;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<HostInstance> | undefined;
}

export interface AnchoredLayerProps extends LayerProps {
  /** Bağlı olduğu öğe ve açık mı. */
  anchor: { ref: RefObject<HostInstance | null>; isOpen: boolean; onOpenChange: (open: boolean) => void };
  /** İstenen yön. Sığmazsa karşı yana geçer. */
  placement?: Placement | undefined;
  /** Öteki eksendeki yeri: menü butonun başıyla, Popover ortasıyla hizalıdır. */
  align?: 'start' | 'center' | 'end' | undefined;
  /** Geniş pencerede de başlık ve kapatma butonu olsun. Dar pencerede her zaman vardır. */
  header?: boolean | undefined;
  /** Dar pencerede de öğesinin yanında kalsın: klavye açıkken yazılan Combobox. */
  stay?: boolean | undefined;
  /** İçerik bir satır listesiyse kap dar boşluk bırakır: satırların kendi iç boşluğu vardır. */
  list?: boolean | undefined;
  /** Seçili satırın yeri: uzun liste oradan açılır. */
  startAt?: number | undefined;
  /** Açılınca ortada görünecek parça: takvimin sığmadığı alçak ekranda seçili gün. */
  startPart?: RefObject<HostInstance | null> | undefined;
  /** Kapanış süresinde açılsın: kısa ve sık açılan Tooltip. */
  quick?: boolean | undefined;
  /** Panelin iç boşluğu. */
  padding?: number | undefined;
}

/** Bir öğeye bağlı panel. Yeri, açılınca ölçülen öğeden bulunur. */
export function AnchoredLayer(props: AnchoredLayerProps) {
  const { anchor } = props;
  const { title, width, placement = 'bottom', align = 'center', header = false, stay = false, list = false, startAt, startPart, quick = false, padding, testID, style, ref, children } = useLastShown(anchor.isOpen, props);
  const t = useTokens();
  const narrow = useNarrowWindow() && !stay;
  const preview = use(PreviewContext);
  const close = () => anchor.onOpenChange(false);
  if (preview)
    return anchor.isOpen ? (
      <Panel form="anchored" testID={testID} ref={ref} style={[{ width, maxWidth: '100%', transformOrigin: 'top' }, animate([settleFrom(t.overlay.scale), t.motion.open], [fade, t.motion.fade]), style]}>
        <Lifted>
          <Frame title={header ? title : undefined} padding={padding} list={list} startAt={startAt} startPart={startPart} onClose={close}>
            {children}
          </Frame>
        </Lifted>
      </Panel>
    ) : null;
  if (narrow)
    return (
      <Shell open={anchor.isOpen} onClose={close} label={title} scrim opener={anchor.ref}>
        <BottomPanel testID={testID} ref={ref} style={style} title={title} list={list} startAt={startAt} startPart={startPart} onClose={close} drag>
          {children}
        </BottomPanel>
      </Shell>
    );
  return (
    <Shell open={anchor.isOpen} onClose={close} label={title} opener={anchor.ref}>
      <PlacedPanel anchor={anchor.ref} placement={placement} align={align} quick={quick} width={width} testID={testID} ref={ref} style={style}>
        <Frame title={header ? title : undefined} padding={padding} list={list} startAt={startAt} startPart={startPart} onClose={close}>
          {children}
        </Frame>
      </PlacedPanel>
    </Shell>
  );
}

export interface ModalLayerProps extends LayerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** `window` ortada durur, dar pencerede alta yaslanır. `sheet` her zaman alttadır ve sürüklenir. */
  form: 'window' | 'sheet';
  description?: string | undefined;
  actions?: ReactNode;
  closeOnOutsidePress?: boolean | undefined;
  /** İki çıkışı olan pencere: kapatma butonu yoktur, yalnızca alttaki butonlarla ve geri tuşuyla kapanır. */
  alert?: boolean | undefined;
  /** Alttaki panelin en büyük yüksekliği, ekranın oranı olarak. */
  tallest?: number | undefined;
  startPart?: AnchoredLayerProps['startPart'];
}

/** Perdeli pencere. Açılınca okuyucunun imleci başlığa geçer, arkası okunmaz. */
export function ModalLayer(props: ModalLayerProps) {
  const { open, onOpenChange } = props;
  const { form, title, description, actions, alert = false, closeOnOutsidePress = !alert, tallest, startPart, width, testID, style, ref, children } = useLastShown(open, props);
  const t = useTokens();
  const narrow = useNarrowWindow();
  const preview = use(PreviewContext);
  const close = () => onOpenChange(false);
  const frame = { title, description, actions, fixed: alert, startPart, onClose: close };
  const bottom = form === 'sheet' || narrow;
  if (preview && !open) return null;
  if (preview && form === 'window')
    return (
      <Panel form="window" testID={testID} ref={ref} style={[styles.center, { width: '100%', maxWidth: width }, animate([settleFrom(t.overlay.scale), t.motion.open], [fade, t.motion.fade]), style]}>
        <Lifted>
          <Frame {...frame}>{children}</Frame>
        </Lifted>
      </Panel>
    );
  if (preview)
    return (
      // Alttan gelen panel havada durmaz: perdesi inmiş bir ekranın dibine yaslı çizilir.
      <View style={[styles.center, styles.panel, { width: '100%', maxWidth: t.overlay.preview.width, paddingTop: t.overlay.preview.page, borderWidth: t.lineWidth.control, borderColor: t.overlay.border, borderRadius: t.overlay.radius, backgroundColor: t.surface.canvas }]}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: t.overlay.scrim }]} />
        <Panel form="bottom" testID={testID} ref={ref} style={[styles.flush, animate([slideUp, t.motion.open], [fade, t.motion.fade]), style]}>
          <Lifted>
            <Frame {...frame} drag>
              {children}
            </Frame>
          </Lifted>
        </Panel>
      </View>
    );
  return (
    <Shell open={open} onClose={close} dismissable={closeOnOutsidePress} label={title} scrim>
      {bottom ? (
        <BottomPanel {...frame} drag={form === 'sheet'} tallest={tallest} maxWidth={form === 'sheet' ? t.size.content.default : undefined} testID={testID} ref={ref} style={style}>
          {children}
        </BottomPanel>
      ) : (
        <WindowPanel width={width} testID={testID} ref={ref} style={style}>
          <Frame {...frame}>{children}</Frame>
        </WindowPanel>
      )}
    </Shell>
  );
}

/** Kapanıyor mu ve dokunuş hareketi yarıda kesti mi: panel ve perde hareketini buna göre seçer. */
const PhaseContext = createContext({ closing: false, settled: false, settle: () => {} });
/** Açılınca okuyucunun imlecinin gideceği yer. Başlık kendini buraya yazar. */
const FocusContext = createContext<((target: HostInstance | null) => void) | undefined>(undefined);
/** Pencere ekrana geldi mi? */
const ShownContext = createContext(false);

/**
 * Android, pencereye odağı `onShow`dan bir an sonra verir, o ana kadar klavye isteğini sessizce yok sayar ve odağın geldiğini
 * haber vermez. Bu yüzden klavye istenir, gelmediyse yeniden istenir. Beklemeler ms'dir. Sayılıdır: takılı bir klavye varken
 * ekrandaki hiç gelmez.
 */
const askAfter = { android: [300, 500, 900], other: [0] };

/** Yazmak için açılan panel imleci alana kendisi koyar, klavye de onunla gelir. */
export function useTypeOnOpen(input: RefObject<TextInputInstance | null>, wanted: boolean) {
  const isShown = use(ShownContext);
  const { closing } = use(PhaseContext);
  const isReady = wanted && isShown && !closing;
  useEffect(() => {
    if (!isReady) return;
    const waits = askAfter[Platform.OS === 'android' ? 'android' : 'other'];
    let timer: ReturnType<typeof setTimeout>;
    const ask = (turn: number) => {
      if (turn === waits.length) return;
      timer = setTimeout(() => {
        if (turn > 0) {
          if (Keyboard.isVisible()) return;
          // İmleç zaten alandayken istenen odak bir şey yapmaz, önce bırakılır.
          input.current?.blur();
        }
        input.current?.focus();
        ask(turn + 1);
      }, waits[turn]);
    };
    ask(0);
    return () => clearTimeout(timer);
  }, [input, isReady]);
}

interface ShellProps {
  open: boolean;
  onClose: () => void;
  /** Dışarı dokununca kapansın mı? Geri tuşu ve kapatma butonu her zaman çalışır. */
  dismissable?: boolean | undefined;
  scrim?: boolean | undefined;
  label: string;
  /** Kapanınca okuyucunun imlecinin döneceği öğe. Verilmezse katmanı açan basıştan bulunur. */
  opener?: RefObject<HostInstance | null> | undefined;
  children: ReactNode;
}

/** iOS bir pencere kapanırken ikincisini açamaz: menüden açılan Dialog, menü gidene kadar bekler. */
const leaving = new Set<object>();
const waiting = new Set<() => void>();
const queued = Platform.OS === 'ios';

function useTurn(open: boolean, isMounted: boolean, closing: boolean): boolean {
  const [ready, setReady] = useState(!queued);
  if (queued && ready && !isMounted) setReady(false);
  useEffect(() => {
    if (!closing) return;
    const token = {};
    leaving.add(token);
    return () => {
      leaving.delete(token);
      if (leaving.size === 0) for (const start of [...waiting]) start();
    };
  }, [closing]);
  useEffect(() => {
    if (!open || ready) return;
    let start = () => {
      waiting.delete(start);
      setReady(true);
    };
    // Aynı anda kapanan menü kendini listeye yazsın diye bir an sonra bakılır.
    queueMicrotask(() => (leaving.size === 0 ? start() : waiting.add(start)));
    return () => {
      waiting.delete(start);
      start = () => {};
    };
  }, [open, ready]);
  return ready;
}

/** Katmanın penceresi: perde, dışarı dokunma, geri tuşu, geliş ve gidiş. */
function Shell({ open, onClose, dismissable = true, scrim = false, label, opener, children }: ShellProps) {
  const { phase, isMounted, finish } = usePresence(open, useReducedMotion() ? timing.reduced : timing.close);
  const closing = phase === 'closing';
  const ready = useTurn(open, isMounted, closing);
  const [isShown, setShown] = useState(false);
  if (isShown && !isMounted) setShown(false);
  const first = useRef<HostInstance>(null);
  const setFirst = useCallback((target: HostInstance | null) => {
    if (target) first.current = target;
  }, []);
  useInterrupt(closing, finish);
  // Panel belirerek gelir. İmleç görünmeyen başlığa gitmez, belirmesi bitince geçer.
  useFocusWhenSeen(first, isShown && !closing, useTokens().motion.fade.duration);
  // Açan öğe çizimi değiştirmez, yalnızca kapanınca okunur: durumda değil ref'te durur.
  const outer = use(OpenerContext);
  const openers = useRef<readonly HostInstance[]>([]);
  useLayoutEffect(() => {
    if (!open) return;
    const own = opener?.current;
    openers.current = [...(own ? [own] : latestPress()), ...outer.current];
  }, [open, opener, outer]);
  if (!isMounted || !ready) return null;
  return (
    <Modal visible transparent animationType="none" statusBarTranslucent navigationBarTranslucent supportedOrientations={['portrait', 'portrait-upside-down', 'landscape-left', 'landscape-right']} onRequestClose={onClose} onShow={() => setShown(true)} aria-label={label}>
      <FocusContext value={setFirst}>
        <ShownContext value={isShown}>
          <OpenerContext value={openers}>
            <Room closing={closing} scrim={scrim} onClose={onClose} onOutsidePress={dismissable && !closing ? onClose : undefined}>
              {children}
            </Room>
          </OpenerContext>
        </ShownContext>
      </FocusContext>
    </Modal>
  );
}

/** `Modal` ayrı bir köktür: dokunuşu izleyen alan ve sürükleme kökü burada yeniden kurulur. */
function Room({ closing, scrim, onClose, onOutsidePress, children }: { closing: boolean; scrim: boolean; onClose: () => void; onOutsidePress: (() => void) | undefined; children: ReactNode }) {
  const [settled, setSettled] = useState(false);
  // Kapanırken yeniden açılan panel yine yol alır.
  if (closing && settled) setSettled(false);
  const openers = use(OpenerContext);
  const gone = useEffectEvent(() => moveFocus(stillThere(openers.current)));
  useEffect(() => () => gone(), []);
  const phase = useMemo(() => ({ closing, settled, settle: () => setSettled(true) }), [closing, settled]);
  const toast = useToastStage(closing);
  return (
    <GestureHandlerRootView style={styles.fill}>
      <InterruptArea>
        <PhaseContext value={phase}>{scrim && <Scrim />}</PhaseContext>
        <View testID="overlay-outside" style={StyleSheet.absoluteFill} onStartShouldSetResponder={() => true} onResponderRelease={onOutsidePress} />
        {/* VoiceOver'da iki parmakla çizilen Z, Android'in geri tuşu gibi her zaman kapatır. */}
        <KeyboardAvoidingView behavior="padding" onAccessibilityEscape={onClose} style={[styles.fill, closing ? styles.leaving : styles.open]}>
          <LayerContext value={toast.id}>
            <PhaseContext value={phase}>
              <Leaving when={closing}>
                <Lifted>{children}</Lifted>
              </Leaving>
            </PhaseContext>
          </LayerContext>
        </KeyboardAvoidingView>
        {toast.region}
      </InterruptArea>
    </GestureHandlerRootView>
  );
}

/** Koyu temada panelin zemini nötr dolguyla aynı tondadır. Katmanın içinde her nötr ton bir basamak açılır ki basış ve seçim görünsün. */
const lift = fromTokens((t) => overrideColors(t, { 'fill.neutral.default': t.fill.secondary.default, 'fill.neutral.pressed': t.fill.secondary.pressed, 'surface.selected': t.fill.secondary.default, 'surface.selectedPressed': t.surface.layerSelectedPressed, 'fill.disabled': t.surface.sunken }));

/** Katmanın içi: tonları, yazı rengi ve dışarıdan geçmeyecek bağı. */
function Lifted({ children }: { children: ReactNode }) {
  const t = lift(useTokens());
  return (
    <TokensContext value={t}>
      <InkContext value={t.text.default}>
        {/* Dıştaki bir Tooltip'in bağı katmanın içindeki butonlara geçmesin. */}
        <TriggerProvider value={null}>{children}</TriggerProvider>
      </InkContext>
    </TokensContext>
  );
}

/** Panel buradan açılır, buraya döner. */
const grow = fromTokens(({ overlay: { scale } }): Path => ({ away: [{ scale }], home: [{ scale: 1 }] }));
const climb: Path = { away: [{ translateY: '100%' }], home: [{ translateY: '0%' }] };

/** Arkadaki ekranı karartır. */
function Scrim() {
  const t = useTokens();
  return <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: t.overlay.scrim }, useWay(t.motion.open, undefined, use(PhaseContext))]} />;
}

interface PanelProps {
  form: 'anchored' | 'window' | 'bottom';
  testID?: string | undefined;
  /** Yer ve hareket. */
  style?: AnimatedProps<ViewProps>['style'];
  ref?: Ref<HostInstance> | undefined;
  onLayout?: ((event: LayoutChangeEvent) => void) | undefined;
  children: ReactNode;
}

/** Görünen kutu. İçindeki başlık ve düzen kırılımı panelin genişliğine bakar. */
function Panel({ form, testID, style, ref, onLayout, children }: PanelProps) {
  const t = useTokens();
  const { settle } = use(PhaseContext);
  const line = t.lineWidth.control;
  const bottom = form === 'bottom';
  return (
    <Animated.View
      ref={ref as Ref<never>}
      testID={testID}
      tabIndex={-1}
      onLayout={onLayout}
      // Dokunuşu görür, almaz.
      onStartShouldSetResponderCapture={() => {
        settle();
        return false;
      }}
      style={[
        styles.panel,
        { borderWidth: line, borderColor: t.overlay.border, borderRadius: t.overlay.radius, backgroundColor: t.overlay.fill },
        bottom && { borderBottomWidth: 0, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
        style,
      ]}
    >
      <ContainerProvider style={styles.shrink}>
        {/* Panel kendi zeminini çizer. */}
        <SurfaceContext value={null}>{children}</SurfaceContext>
      </ContainerProvider>
    </Animated.View>
  );
}

/** Ortada duran pencere. Onu açan basışın yönünden büyür ve oraya döner; basılmadan açılan ortasından. */
function WindowPanel({ width, style, ...panel }: Omit<PanelProps, 'form'> & { width: number }) {
  const t = useTokens();
  const insets = useWindowInsets();
  const view = useWindowDimensions();
  const { margin, scale } = t.overlay;
  const top = margin + (insets?.top ?? 0);
  const bottom = margin + (insets?.bottom ?? 0);
  const middle = { x: view.width / 2, y: (top + view.height - bottom) / 2 };
  // İlk çizimde okunur: açanın yerini sonradan öğrenen pencere, görünürken zıplar.
  const [from = middle] = useState(() => centerOf(stillThere(latestPress())));
  const path: Path = {
    away: [{ translateX: (from.x - middle.x) * (1 - scale) }, { translateY: (from.y - middle.y) * (1 - scale) }, { scale }],
    home: [{ translateX: 0 }, { translateY: 0 }, { scale: 1 }],
  };
  return (
    <View style={[styles.fill, styles.open, styles.middle, { padding: margin, paddingTop: top, paddingBottom: bottom }]}>
      <Panel {...panel} form="window" style={[{ width: '100%', maxWidth: width, maxHeight: '100%' }, useWay(t.motion.open, path, use(PhaseContext)), style]} />
    </View>
  );
}

/** Bu hızdan (px/sn) çabuk atılan panel, yol kısa da olsa kapanır. */
const FLICK = 500;

/** Alttan gelen panel. Başlığından tutulursa parmağı izler; üçte biri indiyse ya da hızla atıldıysa kapanır, yoksa yerine döner. */
function BottomPanel({ drag = false, tallest, maxWidth, style, testID, ref, children, ...frame }: Omit<FrameProps, 'gesture'> & { drag?: boolean | undefined; tallest?: number | undefined; maxWidth?: number | undefined; style?: StyleProp<ViewStyle>; testID?: string | undefined; ref?: Ref<HostInstance> | undefined }) {
  const t = useTokens();
  const { closing } = use(PhaseContext);
  const insets = useWindowInsets();
  const narrow = useNarrowWindow();
  const offset = useSharedValue(0);
  const height = useSharedValue(0);
  const { duration, easing } = t.motion.open;
  const back = Easing.bezier(...easing);
  const { onClose } = frame;
  // Bırakılan panel kapanmadıysa ya da kapanırken yeniden açıldıysa yarı yolda kalmaz, yerine döner.
  const [dropped, setDropped] = useState(0);
  useEffect(() => {
    if (!closing) offset.set(withTiming(0, { duration, easing: Easing.bezier(...easing) }));
  }, [closing, dropped, offset, duration, easing]);
  const drop = () => {
    onClose();
    setDropped((count) => count + 1);
  };
  const pan = usePanGesture({
    enabled: drag && !closing,
    testID: 'overlay-drag',
    activeOffsetY: 4,
    onUpdate: (event) => {
      'worklet';
      offset.value = Math.max(0, event.translationY);
    },
    onDeactivate: (event) => {
      'worklet';
      if (offset.value > height.value / 3 || event.velocityY > FLICK) scheduleOnRN(drop);
      else offset.value = withTiming(0, { duration, easing: back });
    },
  });
  const follow = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));
  const way = useWay(drag ? t.motion.sheet : t.motion.open, climb, use(PhaseContext));
  return (
    // Üstteki çentik ve saat paya girmez: tam boy panel de onların altında kalır.
    <View style={[styles.fill, styles.open, styles.end, { paddingTop: insets?.top ?? 0 }]}>
      {/* Parmağı izleyen kutu panel kadardır: panelin yanına dokunmak da dışarı dokunmaktır. */}
      <Animated.View style={[{ width: '100%', maxWidth, maxHeight: `${(tallest ?? t.overlay.tallest) * 100}%` }, follow]}>
        <Panel
          form="bottom"
          testID={testID}
          ref={ref}
          onLayout={({ nativeEvent }) => {
            height.value = nativeEvent.layout.height;
          }}
          style={[
            styles.shrink,
            { paddingBottom: insets?.bottom ?? 0 },
            // Dar ekranda panel iki yandan ekrana yapışır, orada çizgi görünmez.
            narrow && styles.flush,
            way,
            style,
          ]}
        >
          <Frame {...frame} gesture={drag ? pan : undefined}>
            {children}
          </Frame>
        </Panel>
      </Animated.View>
    </View>
  );
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** İstenen yan yetmiyorsa ve karşısı daha genişse oraya geçer; öteki eksende ekranın içinde kalır. */
export function placeBeside(anchor: Box, panel: { width: number; height: number }, room: Box, placement: Placement, align: 'start' | 'center' | 'end', gap: number) {
  const free = { top: anchor.y - gap - room.y, bottom: room.y + room.height - (anchor.y + anchor.height + gap), start: anchor.x - gap - room.x, end: room.x + room.width - (anchor.x + anchor.width + gap) };
  const opposite = { top: 'bottom', bottom: 'top', start: 'end', end: 'start' } as const;
  const vertical = placement === 'top' || placement === 'bottom';
  const need = vertical ? panel.height : panel.width;
  const side = free[placement] < need && free[opposite[placement]] > free[placement] ? opposite[placement] : placement;
  const line = (start: number, size: number, own: number) => (align === 'start' ? start : align === 'end' ? start + size - own : start + (size - own) / 2);
  const keep = (value: number, from: number, size: number, own: number) => Math.min(Math.max(value, from), Math.max(from, from + size - own));
  const maxHeight = Math.max(0, vertical ? free[side] : room.height);
  const height = Math.min(panel.height, maxHeight);
  const left = vertical ? keep(line(anchor.x, anchor.width, panel.width), room.x, room.width, panel.width) : side === 'start' ? anchor.x - gap - panel.width : anchor.x + anchor.width + gap;
  const top = vertical ? (side === 'top' ? anchor.y - gap - height : anchor.y + anchor.height + gap) : keep(line(anchor.y, anchor.height, height), room.y, room.height, height);
  const near = side === 'top' || side === 'start' ? '100%' : 0;
  return {
    side,
    maxHeight,
    left,
    top,
    /** Panelin öğeye bakan kenarında, hizalandığı uç: panel oradan büyür. Web'deki `--trigger-anchor-point` ile aynı noktadır. */
    origin: vertical ? [line(anchor.x, anchor.width, 0) - left, near, 0] : [near, line(anchor.y, anchor.height, 0) - top, 0],
  };
}

/** Bağlı olduğu öğenin yanında duran panel. Yeri bulununca öğeye bakan kenarından büyür ve oraya döner. */
function PlacedPanel({ anchor, placement, align, quick, width, style, ...panel }: Omit<PanelProps, 'form'> & { anchor: RefObject<HostInstance | null>; placement: Placement; align: 'start' | 'center' | 'end'; quick: boolean; width: number }) {
  const t = useTokens();
  const insets = useWindowInsets();
  const root = useRef<HostInstance>(null);
  const [room, setRoom] = useState<Box | null>(null);
  const [target, setTarget] = useState<Box | null>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  // Öğe ve pencere ayrı köklerdedir. İkisinin de ekrandaki yeri ölçülür, fark panelin yeridir; ekran dönünce yeniden.
  const measure = () =>
    root.current?.measureInWindow((left, top, w, h) => {
      const edge = t.overlay.edge;
      setRoom({ x: edge + (insets?.left ?? 0), y: edge + (insets?.top ?? 0), width: w - 2 * edge - (insets?.left ?? 0) - (insets?.right ?? 0), height: h - 2 * edge - (insets?.top ?? 0) - (insets?.bottom ?? 0) });
      anchor.current?.measureInWindow((x, y, ownWidth, ownHeight) => setTarget({ x: x - left, y: y - top, width: ownWidth, height: ownHeight }));
    });
  const spot = room && target && size && placeBeside(target, size, room, placement, align, t.offset.touch);
  const way = useWay(quick ? t.motion.close : t.motion.open, grow(t), { ...use(PhaseContext), ready: Boolean(spot) });
  return (
    <View ref={root} style={[styles.fill, styles.open]} onLayout={measure}>
      <Panel
        {...panel}
        form="anchored"
        onLayout={({ nativeEvent: { layout } }) => setSize({ width: layout.width, height: layout.height })}
        style={[
          styles.placed,
          { width, maxWidth: room?.width },
          spot && { left: spot.left, top: spot.top, maxHeight: spot.maxHeight, transformOrigin: spot.origin },
          way,
          style,
        ]}
      />
    </View>
  );
}

interface FrameProps {
  /** Verilmezse başlık satırı çizilmez. */
  title: string | undefined;
  description?: string | undefined;
  actions?: ReactNode;
  /** Başlık satırında kapatma butonu olmasın. */
  fixed?: boolean | undefined;
  onClose: () => void;
  padding?: number | undefined;
  list?: boolean | undefined;
  startAt?: number | undefined;
  startPart?: RefObject<HostInstance | null> | undefined;
  /** Başlık satırını tutunca paneli sürükleyen hareket. */
  gesture?: ReturnType<typeof usePanGesture> | undefined;
  /** Yalnızca tutamağın çizimi: belge görünümünde sürükleme yoktur. */
  drag?: boolean | undefined;
  children?: ReactNode;
}

/** Panelin içi: başlık satırı, kayan içerik, altta sabit butonlar. */
function Frame({ title, description, actions, fixed, onClose, padding, list, startAt, startPart, gesture, drag = gesture !== undefined, children }: FrameProps) {
  const t = useTokens();
  const messages = useMessages(commonTexts);
  const setFirst = use(FocusContext);
  const [room, setRoom] = useState(0);
  const [length, setLength] = useState(0);
  const gap = t.overlay.gap;
  const space = padding ?? t.overlay.padding;
  // Kapatma butonunun boşluğu dokunma alanıdır: ikonu yazıyla aynı hizada dursun diye kutusu kenara taşar.
  const pull = (t.size.icon.sm - t.size.touch) / 2;
  // İçerik, satırın altına taşan dokunma alanından en az bir dokunma aralığı uzakta başlar.
  const under = fixed ? gap : Math.max(gap, t.offset.touch - pull);
  // Kayan içerik iki uçta da bir çizginin arkasına girer.
  const scrolls = length > room + 1;
  const line = { borderColor: t.border.divider, borderStyle: 'solid' } as const;
  const head = title !== undefined && (
    <View collapsable={false} style={[{ paddingHorizontal: space, paddingTop: drag ? gap : space }, scrolls && { ...line, paddingBottom: gap, borderBottomWidth: t.lineWidth.divider }]}>
      {drag && <View style={[styles.handle, { width: t.overlay.handleWidth, height: t.overlay.handleHeight, marginBottom: gap, borderRadius: t.radius.bar, backgroundColor: t.overlay.handle }]} />}
      <View style={[styles.row, { gap: t.space.xs }]}>
        <Heading level={2} size="card" ref={setFirst} style={styles.grow}>
          {title}
        </Heading>
        {!fixed && <IconButton icon={CloseIcon} label={messages.close} size="md" onPress={onClose} style={{ marginTop: pull, marginBottom: pull, marginEnd: pull }} />}
      </View>
    </View>
  );
  const roomy = useAtLeast('sm');
  // Formun hatası, sonradan gelen ipucu: katmanın içindeki parça katmanı kaydırır, arkadaki ekranı değil.
  const { ref: view, at, reveal } = useReveal(space);
  // Panel yerini bulunca kısalır, o yüzden boyu değişince yeniden kaydırılır. Üstte bir satır kalır: öncesi olduğu anlaşılsın.
  const top = startAt === undefined ? 0 : Math.max(0, startAt - t.size.touch);
  const start = useEffectEvent(() => {
    if (top > 0) view.current?.scrollTo({ y: top, animated: false });
    if (startPart?.current) reveal(startPart.current, 'middle');
  });
  useEffect(() => {
    if (room > 0) start();
  }, [top, room]);
  return (
    <Apart>
      {gesture && head ? <GestureDetector gesture={gesture}>{head}</GestureDetector> : head}
      {(description || children) && (
        <ScrollView
          ref={view}
          bounces={false}
          keyboardShouldPersistTaps="handled"
          // Kayan içerik klavyeyle de kayar. Sığan içerikte boş bir durak olmaz.
          tabIndex={scrolls ? 0 : undefined}
          style={styles.body}
          contentContainerStyle={[list ? { padding: t.overlay.listPadding } : { gap, padding: space }, title !== undefined && { paddingTop: under }]}
          onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout.height)}
          onContentSizeChange={(_width, height) => setLength(height)}
          onScroll={({ nativeEvent }) => {
            at.current = nativeEvent.contentOffset.y;
          }}
        >
          <RevealContext value={reveal}>
            {description && <Text tone="soft">{description}</Text>}
            {children}
          </RevealContext>
        </ScrollView>
      )}
      {actions && (
        <View style={[styles.actions, { gap, paddingHorizontal: space, paddingBottom: space }, scrolls && { ...line, paddingTop: gap, borderTopWidth: t.lineWidth.divider }]}>
          {/* Dar panelde butonlar satırı doldurur, sığmayan alt satıra iner: başparmak ana butonu aramaz. */}
          <RowContext value={roomy || 'fill'}>{actions}</RowContext>
        </View>
      )}
      {!head && setFirst && <ReaderClose label={messages.close} onClose={onClose} />}
    </Apart>
  );
}

/** Butonu bir grubun içinde olan katman: grubun biçimi, boyu ve köşesi katmanın içindeki butonlara geçmez. */
const Apart = ({ children }: { children: ReactNode }) => (
  <ControlGroupContext value={null}>
    <JointContext value={null}>{children}</JointContext>
  </ControlGroupContext>
);

/**
 * Başlıksız katmanın kapatma butonu. Dışarı dokunmak gören içindir: okuyucu dışarıdaki alanı bulamaz, TalkBack'te geri
 * hareketini bilmeyen de katmanda kalırdı. Sondadır; okuyucu katmana girince önce içeriği bulur.
 */
const ReaderClose = ({ label, onClose }: { label: string; onClose: () => void }) => (
  // Bir noktaya VoiceOver'ın benzettiği dokunuş isabet etmeyebilir, etkinleştirme doğrudan dinlenir.
  <Pressable android_disableSound role="button" aria-label={label} focusable={false} tabIndex={-1} onPress={onClose} onAccessibilityTap={onClose} style={styles.reader} />
);

const styles = StyleSheet.create({
  fill: { flex: 1 },
  /** Boş yerine dokunulunca dokunuş alttaki dış alana geçer. */
  open: { pointerEvents: 'box-none' },
  /** Giden pencere son hâliyle görünür ama basılmaz: butonları hâlâ açıkkenki işi taşır. */
  leaving: { pointerEvents: 'none' },
  end: { justifyContent: 'flex-end', alignItems: 'center' },
  middle: { justifyContent: 'center', alignItems: 'center' },
  center: { alignSelf: 'center' },
  // Web görünümünde odaklanan panelin çevresine tarayıcı kendi halkasını çizmesin; halka, içindeki butonlarındır.
  panel: { overflow: 'hidden', outlineWidth: 0, outlineStyle: 'solid' },
  shrink: { flexShrink: 1 },
  flush: { borderLeftWidth: 0, borderRightWidth: 0 },
  placed: { position: 'absolute' },
  // Saydamlık verilmez: iOS saydam öğeyi okuyucuya da göstermez.
  reader: { position: 'absolute', bottom: 0, left: '50%', width: 1, height: 1, outlineWidth: 0 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  grow: { flex: 1 },
  handle: { alignSelf: 'center' },
  body: { flexGrow: 0, flexShrink: 1 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end' },
});
