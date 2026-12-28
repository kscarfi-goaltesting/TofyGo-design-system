import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import type { HostInstance, LayoutChangeEvent, ScrollViewInstance, ViewStyle } from 'react-native';
import { useAnimatedRef, useAnimatedStyle, useDerivedValue, useScrollOffset, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useTokens } from '../AppProvider/context.ts';
import { useAtLeast } from './container.tsx';
import { isKeyboardFocus } from './focus-ring.tsx';
import { SurfaceContext } from './surface.ts';

/** Kayan ekranın başına yapışanlar: sayfanın şeridi (`strip`) ve onun altına yapışan sütun adları (`head`). */
type TopRole = 'strip' | 'head';

interface Pinboard {
  /** Ekran ne kadar kaydı? Arayüz iş parçacığında yazılır: yapışan parça parmağın gerisinde kalmaz. */
  offset: SharedValue<number>;
  /** Kayan kutunun görünen boyu. */
  seen: SharedValue<number>;
  /** Yapışan parçaların örttüğü boy. */
  covers: Record<TopRole, SharedValue<number>>;
  /** Parçanın içerikteki yeri. Kaydırma ve parçanın kendi hareketi sayılmaz. */
  placeOf: (part: HostInstance | null, then: (top: number) => void) => void;
  /** Yapışan parça gelince artar, gidince azalır. */
  join: () => () => void;
  /** İçerik yeniden dizildikçe değişir: yapışan parça yerini yeniden ölçer. */
  turn: number;
  /** Odak yapışan parçanın kendi içinde: ekran onun için kaymaz. */
  own: RefObject<boolean>;
}

export const PinboardContext = createContext<Pinboard | null>(null);

interface Scroller {
  ref: RefObject<ScrollViewInstance | null>;
  at: RefObject<number>;
}

/**
 * Kayan ekranın yapışan parçalara verdiği. İçinde yapışan bir parça yoksa kaydırma dinlenmez.
 * React Native’de `position: sticky` yoktur: parça, ekranın kaydığı kadar aşağı itilir.
 */
export function usePinboard({ ref, at }: Scroller) {
  const t = useTokens();
  const [parts, setParts] = useState(0);
  const [turn, setTurn] = useState(0);
  const scroller = useAnimatedRef<ScrollViewInstance & HostInstance>();
  const offset = useScrollOffset(parts > 0 ? scroller : null);
  const seen = useSharedValue(0);
  const strip = useSharedValue(0);
  const head = useSharedValue(0);
  const own = useRef(false);
  const join = useCallback(() => {
    setParts((count) => count + 1);
    return () => setParts((count) => count - 1);
  }, []);
  const placeOf = useCallback<Pinboard['placeOf']>(
    (part, then) => {
      const content = ref.current?.getInnerViewRef();
      if (part && content) part.measureLayout(content as HostInstance, (_x, top) => then(top));
    },
    [ref],
  );
  const board = useMemo<Pinboard>(() => ({ offset, seen, covers: { strip, head }, placeOf, join, turn, own }), [offset, seen, strip, head, placeOf, join, turn]);
  // Klavyeyle gelinen satır yapışan parçaların arkasında kalmaz: ekran onu altlarına indirir.
  const ring = t.offset.focus + t.lineWidth.focus;
  const uncover = (event: { target: unknown; currentTarget: unknown }) => {
    const isOwn = own.current;
    own.current = false;
    const covered = strip.get() + head.get();
    if (isOwn || covered === 0 || event.target === event.currentTarget || !isKeyboardFocus(event)) return;
    (event.target as Partial<HostInstance>).measureInWindow?.((_x, top) => {
      ref.current?.measureInWindow((_left: number, start: number) => {
        const hidden = start + covered + ring - top;
        if (hidden > 0 && at.current > 0) ref.current?.scrollTo({ y: Math.max(0, at.current - hidden), animated: false });
      });
    });
  };
  return {
    board,
    scroller,
    /** Yapışan parça varken kaydırma her karede bildirilir, yoksa seyrek. */
    throttle: parts > 0 ? 16 : undefined,
    onSeen: (height: number) => seen.set(height),
    onContent: () => parts > 0 && setTurn((count) => count + 1),
    uncover,
  };
}

/** Yapışan parçanın arkasındaki zemin: üstünde durduğu yüzeyin rengi. */
export function useGround(page: string): string {
  const { tone } = useTokens();
  const around = use(SurfaceContext);
  return around === null || around === 'page' ? page : tone[around].surface;
}

export interface Pin {
  /** Yeri ölçülen kutu: şeridin kendisi, sütun adlarında onları taşıyan tablo. */
  ref: RefObject<HostInstance | null>;
  /** O kutunun boyu değişince yeniden ölçülür. */
  onLayout: (event: LayoutChangeEvent) => void;
  /** Yapışacak mı? Kısa ekranda ve kaymayan yerde hayır. */
  holds: boolean;
  /** Yapıştığı sürece ekranla birlikte aşağı iner. */
  slide: ReturnType<typeof useAnimatedStyle<ViewStyle>>;
  /** Yapıştı mı? */
  stuck: SharedValue<boolean>;
  /** Yapışan parçaya verilir: içindeki odak ekranı kaydırmaz. */
  onFocus: () => void;
}

/**
 * Üste yapışan parça. `covers` yapışınca örttüğü boy, `above` yapıştığı yerin üstünde kalan pay, `within` içinde kaldığı kutunun boyu.
 * Kısa ekranda ve büyük yazıda yapışan parçalar okunacak yeri yer: o zaman hiçbiri yapışmaz.
 */
export function usePin(role: TopRole, enabled: boolean, { covers, above = 0, within = false }: { covers: number; above?: number; within?: boolean }): Pin {
  const board = use(PinboardContext);
  const tall = useAtLeast('md', 'height');
  const holds = enabled && tall && board !== null;
  const part = useRef<HostInstance>(null);
  /** Parçanın kaymamış yeri. Ölçülene kadar yapışmaz. */
  const rest = useSharedValue(Infinity);
  const room = useSharedValue(Infinity);
  const zero = useSharedValue(0);
  const { offset, seen, covers: all, placeOf, join, turn, own } = board ?? { offset: zero, seen: zero, covers: { strip: zero, head: zero }, placeOf: undefined, join: undefined, turn: 0, own: undefined };
  const measure = useCallback(() => placeOf?.(part.current, (top) => rest.set(top)), [placeOf, rest]);
  useEffect(() => (holds ? join?.() : undefined), [holds, join]);
  useEffect(() => {
    if (holds) measure();
  }, [holds, measure, turn]);
  useEffect(() => {
    if (!holds) return;
    all[role].set(covers);
    return () => all[role].set(0);
  }, [holds, all, role, covers]);
  const pushed = useDerivedValue(() => {
    if (!holds || all.strip.value + all.head.value > seen.value / 3) return 0;
    const from = role === 'head' ? all.strip.value : above;
    return Math.min(Math.max(0, offset.value + from - rest.value), Math.max(0, room.value - covers));
  });
  const stuck = useDerivedValue(() => pushed.value > 0);
  const slide = useAnimatedStyle<ViewStyle>(() => ({ transform: [{ translateY: pushed.value }] }));
  return {
    ref: part,
    onLayout: ({ nativeEvent: { layout } }) => {
      if (within) room.set(layout.height);
      if (holds) measure();
    },
    holds,
    slide,
    stuck,
    onFocus: () => {
      if (own) own.current = true;
    },
  };
}
