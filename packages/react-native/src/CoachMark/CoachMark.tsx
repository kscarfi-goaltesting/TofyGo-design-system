import { use, useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState, type ReactElement, type Ref, type RefObject } from 'react';
import { BackHandler, Platform, StyleSheet, Text, useWindowDimensions, View, type HostInstance, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { hasCharacter } from '@ds/brand';
import { CoachMarkTexts, ControlGroupContext, createStore, timing, useLatest, useMessages, usePresence, useStore, warnOnce, type CoachMarkProps as CoreCoachMarkProps, type ControlShape, type Placement } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { Button } from '../Button/Button.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useApp, useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { announce, moveFocus, useFocusWhenSeen } from '../internal/announce.ts';
import { RowContext, useRowItem } from '../internal/container.tsx';
import { Float } from '../internal/float.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { Leaving } from '../internal/leaving.tsx';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import type { Path as Way } from '../internal/motion.ts';
import { useWay } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { placeBeside, PreviewContext } from '../internal/overlay.tsx';
import { usePill } from '../internal/pill.ts';
import { JointContext } from '../internal/press.tsx';
import { RevealContext, useWindowInsets } from '../internal/screen.ts';
import { fromTokens } from '../internal/styles.ts';
import { textScale } from '../internal/text-scale.ts';
import { TriggerProvider } from '../internal/trigger.tsx';

/** `style` ve `ref` balonundur; gösterilen öğeninkiler `children` içindekine verilir. */
export interface CoachMarkProps extends CoreCoachMarkProps, NativeProps {}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}
/** Ölçülen yer. Çerçeve öğenin kabında, balon ekranın üstündeki evde durur: ikisi de kendi başlangıç noktasına göre yazılır. */
interface Place {
  spot: Box;
  target: Box;
  /** Balonun durabileceği alan: pencere, kenar payları düşülmüş. */
  room: Box;
}

/** Öğenin pencerede kalan bir parçası var mı? */
const isInside = ({ target, room }: Place) => target.x + target.width > room.x && target.x < room.x + room.width && target.y + target.height > room.y && target.y < room.y + room.height;

/** Ekranda duran balon. İkincisi, ilki kapanınca ya da kayıp gidince gelir: ekranda tek balon, tek karakter ve tek hareket olur. */
const onScreen = createStore<string | null>(null);
/** Açık istenen ve öğesi ekranda olan balonlar. */
let wanted = 0;
/** "Next" ile geçilirken okuyucunun imleci balondaydı: sıradaki balon onu kendi cümlesine alır. */
let handed = false;

export function CoachMark({ children, open, onOpenChange, message, step, onNext, placement = 'bottom', testID, style, ref }: CoachMarkProps) {
  const t = useTokens();
  const messages = useMessages(CoachMarkTexts);
  const preview = use(PreviewContext);
  const reveal = use(RevealContext);
  const reduced = useReducedMotion();
  const insets = useWindowInsets();
  const window = useWindowDimensions();
  const id = useId();
  const holder = useStore(onScreen);
  const isTurn = holder === null || holder === id;
  const [place, setPlace] = useState<Place | null>(null);
  // Öğe görünürken açık durur, kayıp gizlenince kapanır: hiçbir zaman boşluğu göstermez. Yer ölçülene kadar bilinmez, balon saydam bekler.
  const isSeen = place && isInside(place);
  const isWanted = open && !preview && isSeen === true;
  const { phase, isMounted } = usePresence(preview ? open : open && isSeen !== false && isTurn, reduced ? timing.reduced : timing.close);
  const isUp = phase === 'open' && !preview;
  /** Yer sorulur: açık balonun öğesi görünmüyorsa gelişi beklenir. */
  const isAsked = !preview && (open || isMounted);
  const isOpen = useLatest(open);
  const item = useRowItem();
  const target = useRef<HostInstance>(null);
  /** Çerçevenin ve balonun başlangıç noktaları. */
  const near = useRef<HostInstance>(null);
  const far = useRef<HostInstance>(null);
  const known = useRef('');
  if (!open && !isMounted && place) setPlace(null);

  const measure = () =>
    target.current?.measureInWindow((x, y, width, height) =>
      near.current?.measureInWindow((nearX, nearY, nearWidth) =>
        (preview ? near : far).current?.measureInWindow((farX, farY) => {
          const { edge } = t.overlay;
          const [left, top, right, bottom] = [insets?.left ?? 0, insets?.top ?? 0, insets?.right ?? 0, insets?.bottom ?? 0].map((side) => edge + side) as [number, number, number, number];
          const next: Place = {
            spot: { x: x - nearX, y: y - nearY, width, height },
            target: { x: x - farX, y: y - farY, width, height },
            // Belgede pencere değil, çizildiği kutu sınırdır.
            room: preview ? { x: 0, y: 0, width: nearWidth - 2 * t.coachMark.halo, height: 0 } : { x: left - farX, y: top - farY, width: window.width - left - right, height: window.height - top - bottom },
          };
          const said = JSON.stringify(next);
          if (known.current === said) return;
          known.current = said;
          setPlace(next);
        }),
      ),
    );
  // Balon öğenin kabında değildir, ekran kayınca kendiliğinden gitmez: yeri açık kaldıkça her karede sorulur, değişmediyse bir şey çizilmez.
  const look = useEffectEvent(measure);
  useEffect(() => {
    if (!isAsked) return;
    known.current = '';
    let frame = requestAnimationFrame(function again() {
      look();
      frame = requestAnimationFrame(again);
    });
    look();
    return () => cancelAnimationFrame(frame);
  }, [isAsked]);

  /** Dokunuş balonun üstünde mi başladı? Kök her dokunuşu önce görür, balon ardından söyler. */
  const inside = useRef(false);
  // Görünmeyen balonu kişi kapatmış sayılmaz: dışarıya dokunmak yalnızca ekrandakini kapatır.
  useInterrupt(isUp, () => {
    inside.current = false;
    queueMicrotask(() => {
      if (!inside.current) onOpenChange(false);
    });
  });
  useLayoutEffect(() => {
    if (!isMounted || preview) return;
    if (onScreen.get() === null) onScreen.set(id);
    return () => {
      if (onScreen.get() === id) onScreen.set(null);
    };
  }, [isMounted, preview, id]);

  const close = useEffectEvent(() => onOpenChange(false));
  useEffect(() => {
    // Android geri tuşu ekrandan çıkmadan önce balonu kapatır.
    if (!isUp || Platform.OS !== 'android') return;
    const back = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => back.remove();
  }, [isUp]);
  useEffect(() => {
    if (!isWanted) return;
    wanted += 1;
    warnOnce(wanted > 1 && 'CoachMark:one', 'Aynı anda iki CoachMark açıldı, ikincisi ilkinin kapanmasını bekliyor. Sıradakini öncekinin `onNext` işlevinde aç.');
    return () => {
      wanted -= 1;
    };
  }, [isWanted]);
  useEffect(() => {
    if (!open || preview) return;
    warnOnce(!target.current && 'CoachMark:target', 'CoachMark bir butonu gösterir: Button, IconButton ya da SpeakButton. İçinde basılan bir öğe yok.');
    reveal?.(target.current);
  }, [open, preview, reveal]);
  warnOnce(step !== undefined && step.count > 3 && 'CoachMark:step', 'CoachMark: üçten çok adım gösterilmez. Kalanı, sırası gelince kendi ekranında göster.');

  const next = () => {
    if (!onNext) {
      onOpenChange(false);
      return moveFocus(target.current);
    }
    handed = true;
    // Sıradaki balon bu kapanınca, öğesi görünür yere gelince gelir. Gelmediyse imleç, giden balonda kalmaz.
    setTimeout(() => {
      if (!handed) return;
      handed = false;
      if (!isOpen.current) moveFocus(target.current);
    }, 3 * timing.close);
    onNext();
  };

  const halo = isMounted && <Halo key="halo" box={place?.spot} closing={phase === 'closing'} corner={cornerOf(children)} />;
  const shownPart = (
    <TriggerProvider key="target" value={{ ref: target, onPress: open && !preview ? () => onOpenChange(false) : undefined }}>
      {children}
    </TriggerProvider>
  );
  const balloon = isMounted && (
    <Balloon
      ref={ref}
      testID={testID}
      style={style}
      message={message}
      position={step && messages.position(step.index, step.count)}
      action={onNext ? messages.next : messages.done}
      onPress={next}
      onClose={() => onOpenChange(false)}
      place={place}
      placement={placement}
      closing={phase === 'closing'}
      inside={inside}
    />
  );
  if (preview)
    return (
      <View ref={near} collapsable={false} onLayout={measure} style={[item, styles.preview, flows[placement], { gap: t.coachMark.offset, padding: t.coachMark.halo }]}>
        {halo}
        {shownPart}
        {balloon}
      </View>
    );
  return [
    isAsked && <View key="near" ref={near} collapsable={false} style={styles.origin} />,
    halo,
    shownPart,
    isAsked && (
      <Float key="balloon">
        <View ref={far} collapsable={false} style={styles.origin} />
        {balloon}
      </Float>
    ),
  ];
}

/** Gösterilen öğenin biçimi. Native'de çizilmiş bir öğenin köşesi okunmaz: butonunki prop'larından bilinir, öbürleri dairedir. */
const cornerOf = ({ props }: ReactElement) => props as { size?: string; shape?: ControlShape; icon?: unknown; children?: unknown };

/** Dolgun çerçeve. Öğenin arkasında durur: öğenin odak halkası onun üstünde görünür. */
function Halo({ box, closing, corner: { size = 'default', shape, icon, children } }: { box: Box | undefined; closing: boolean; corner: ReturnType<typeof cornerOf> }) {
  const t = useTokens();
  const key = (size in t.button.radius ? size : 'default') as keyof typeof t.button.radius;
  const pill = usePill(shape, t.button.height[key], t.button.radius[key]);
  const way = useWay(t.motion.open, undefined, { closing, ready: Boolean(box) });
  const { halo, haloFill, border } = t.coachMark;
  const line = t.lineWidth.control;
  const { x, y, width, height } = box ?? { x: 0, y: 0, width: 0, height: 0 };
  const round = Math.min(width, height) / 2;
  const own = icon || children ? Math.min(round, pill.radius) : round;
  // Köşesiz öğenin çerçevesi de köşesizdir.
  const radius = own && own + halo;
  return (
    // Yumuşak dolgu koyu temada ve yüksek kontrastta zemine yaklaşır. Onu balonun kendi çizgisi ayırır.
    <Animated.View style={[styles.halo, { left: x - halo, top: y - halo, width: width + 2 * halo, height: height + 2 * halo, borderRadius: radius, borderWidth: line, borderColor: border }, way]}>
      {/* İç kenarı öğenin altına girer, arada çizgi kalmaz. Ortası boştur: zemini olmayan butonun ikonu kendi zemininde okunur. */}
      <View style={[styles.fill, { borderRadius: Math.max(0, radius - line), borderWidth: halo + t.lineWidth.divider - line, borderColor: haloFill }]} />
    </Animated.View>
  );
}

/** Balon öğeye bakan kenarından büyür, oraya döner. */
const grow = fromTokens(({ overlay: { scale } }): Way => ({ away: [{ scale }], home: [{ scale: 1 }] }));

interface BalloonProps extends Pick<CoreCoachMarkProps, 'message' | 'testID'> {
  /** Sıradaki yeri: "2 of 3". */
  position: string | undefined;
  /** Butonun yazısı. */
  action: string;
  onPress: () => void;
  onClose: () => void;
  place: Place | null;
  placement: Placement;
  closing: boolean;
  inside: RefObject<boolean>;
  style: NativeProps['style'];
  ref: Ref<HostInstance> | undefined;
}

function Balloon({ message, position, action, onPress, onClose, place, placement, closing, inside, testID, style, ref }: BalloonProps) {
  const preview = use(PreviewContext);
  const { audience } = useApp();
  const t = useLitTokens(true);
  const window = useWindowDimensions();
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const words = useRef<HostInstance>(null);
  const token = t.coachMark;
  const line = t.lineWidth.control;

  // Yanda yer yoksa balon alta geçer: öğenin üstünü örtmez.
  const { target, room } = place ?? {};
  const needs = token.offset + (size?.width ?? 0);
  const sideways = placement === 'start' || placement === 'end';
  const asked = sideways && target && room && target.x - room.x < needs && room.x + room.width - target.x - target.width < needs ? 'bottom' : placement;
  const spot = !preview && target && room && size ? placeBeside(target, size, room, asked, 'center', token.offset) : null;
  const side = spot?.side ?? placement;
  const upright = side === 'top' || side === 'bottom';

  // Kuyruk öğenin ortasına bakar, köşenin yuvarlağına girmez.
  const length = size ? (upright ? size.width : size.height) : 0;
  const middle = spot && target ? (upright ? target.x + target.width / 2 - spot.left : target.y + target.height / 2 - spot.top) : length / 2;
  const corner = token.radius + token.tail / 2;
  const along = Math.max(corner, Math.min(middle, length - corner)) - token.tail / 2 - line;
  const tail: Record<Placement, ViewStyle> = {
    top: { left: along, bottom: -token.tail },
    bottom: { left: along, top: -token.tail, transform: [{ rotate: '180deg' }] },
    start: { top: along, right: -token.tail, transform: [{ rotate: '-90deg' }] },
    end: { top: along, left: -token.tail, transform: [{ rotate: '90deg' }] },
  };

  const ready = Boolean(preview ? size : spot);
  const isHere = ready && !closing;
  const way = useWay(t.motion.open, grow(t), { closing, ready, here: preview });
  const said = position ? `${message} ${position}` : message;
  // "Next" ile gelen balonda imleç cümleye geçer ve onu okur; kendiliğinden açılan balon yalnızca söyler, imleç yerinde kalır.
  const [takes] = useState(() => handed);
  useFocusWhenSeen(words, takes && isHere, t.motion.fade.duration);
  useEffect(() => {
    if (!isHere || preview) return;
    handed = false;
    if (!takes) announce(said);
  }, [isHere, said, preview, takes]);

  const limit = Math.min(token.width, (room?.width ?? window.width - 2 * t.overlay.edge) - (preview && sideways ? token.offset + (target?.width ?? 0) : 0));
  const figure = token.character;
  // Yanda durunca karakter öğeye bir adım yaklaşır: yazıyla arasında yer kalır, balonun eni değişmez.
  const step = side === 'start' ? token.gap : 0;
  // Yazı karakterin yanına sığmazsa üstüne çıkar: karakter her zaman balonun alt kenarına basar.
  const trim = hasCharacter && audience === 'child' && characterMotions.point.trim;
  const taken = trim ? figure * (1 - trim.start - trim.end) + token.gap : 0;
  const stacked = limit - 2 * (token.padding + line) - taken < token.wordsWidth * textScale(token.type.fontSize, window.fontScale);
  const balloon = (
    <Animated.View
      ref={ref as Ref<never>}
      testID={testID}
      onLayout={({ nativeEvent: { layout } }) => setSize((last) => (last?.width === layout.width && last.height === layout.height ? last : { width: layout.width, height: layout.height }))}
      onAccessibilityEscape={onClose}
      onStartShouldSetResponderCapture={() => {
        inside.current = true;
        return false;
      }}
      style={[
        styles.balloon,
        { maxWidth: limit, padding: token.padding, borderWidth: line, borderColor: token.border, borderRadius: token.radius, backgroundColor: token.fill },
        // Karakterin eli hep aynı yanı gösterir. Balon öğenin başındaysa karakter öğeye bitişik durur, eli ona uzanır.
        { flexDirection: stacked ? 'column-reverse' : side === 'start' ? 'row-reverse' : 'row' },
        stacked && { alignItems: 'stretch', gap: token.gap },
        !preview && [styles.floating, spot && room ? { left: spot.left - room.x, top: spot.top, transformOrigin: spot.origin } : undefined],
        !isHere && styles.waiting,
        way,
        style,
      ]}
    >
      {trim && (
        <CharacterStage
          motion="point"
          size="sm"
          alt=""
          paused={preview}
          delay={timing.answerBar}
          style={[styles.character, { width: figure, marginTop: -figure * trim.top, marginBottom: -token.padding - figure * trim.bottom, marginLeft: step - figure * trim.start, marginRight: token.gap - step - figure * trim.end }]}
        />
      )}
      <View style={[!stacked && styles.words, { gap: token.gap }]}>
        <Text ref={words as Ref<never>} style={[token.type, { color: token.text }]}>
          {message}
        </Text>
        <View style={[styles.end, { columnGap: token.gap, rowGap: t.space.xs }]}>
          {position && <Text style={[token.stepType, { color: token.soft }]}>{position}</Text>}
          <Leaving when={closing}>
            <Apart>
              <Button variant="secondary" size="sm" onPress={onPress}>
                {action}
              </Button>
            </Apart>
          </Leaving>
        </View>
      </View>
      {size && (
        <Svg aria-hidden width={token.tail} height={token.tail} viewBox="0 0 32 32" style={[styles.tail, tail[side]]}>
          <Path d="M0 0V1C7 1 9.5 15 16 15S25 1 32 1V0Z" fill={token.fill} />
          <Path d="M0 1C7 1 9.5 15 16 15S25 1 32 1" fill="none" stroke={token.border} strokeWidth={line} />
        </Svg>
      )}
    </Animated.View>
  );
  return (
    <Lit on>
      {preview ? balloon : <View style={[styles.lane, { left: room?.x ?? 0, width: (room?.width ?? limit) + t.overlay.edge, zIndex: t.layer.tooltip }]}>{balloon}</View>}
    </Lit>
  );
}

/** Balonu saran grup, satır ya da açıklama içindeki butonu kendi parçası saymasın. */
const Apart = ({ children }: { children: ReactElement }) => (
  <TriggerProvider value={null}>
    <ControlGroupContext value={null}>
      <JointContext value={null}>
        <RowContext value>{children}</RowContext>
      </JointContext>
    </ControlGroupContext>
  </TriggerProvider>
);

const flows: Record<Placement, ViewStyle> = { top: { flexDirection: 'column-reverse' }, bottom: { flexDirection: 'column' }, start: { flexDirection: 'row-reverse' }, end: { flexDirection: 'row' } };

const styles = StyleSheet.create({
  origin: { position: 'absolute', left: 0, top: 0, width: 0, height: 0, pointerEvents: 'none' },
  halo: { position: 'absolute', pointerEvents: 'none', borderCurve: 'continuous' },
  fill: { flex: 1, borderCurve: 'continuous' },
  /** Pencerenin kenarına kadar uzanan boş şerit: balon ona yaslanınca da daralmaz, enini kendi sınırı verir. Dokunuşu yalnızca balon görür. */
  lane: { position: 'absolute', top: 0, height: 0, pointerEvents: 'box-none' },
  balloon: { alignItems: 'flex-end', borderCurve: 'continuous' },
  floating: { position: 'absolute' },
  waiting: { pointerEvents: 'none' },
  character: { flexShrink: 0, alignSelf: 'flex-end', pointerEvents: 'none' },
  words: { flexShrink: 1, flexGrow: 1, minWidth: 0 },
  end: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' },
  tail: { position: 'absolute', pointerEvents: 'none' },
  preview: { alignItems: 'center' },
});
