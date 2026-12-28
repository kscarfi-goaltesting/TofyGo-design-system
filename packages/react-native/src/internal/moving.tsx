import { useEffect, useState, type ReactNode } from 'react';
import { Platform, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, FadingTransition, Keyframe, LayoutAnimationConfig, LinearTransition } from 'react-native-reanimated';
import type { useFresh } from '@ds/core';
import type { Motion, Tokens } from '@ds/tokens/native';
import { useTokens } from '../AppProvider/context.ts';
import { animate, curve, fade, settleFrom, transitions, travel, type Path } from './motion.ts';
import { fromTokens } from './styles.ts';

/**
 * Web'deki `internal/moving.ts` ile aynı kurallar: sonradan gelen yerine oturur, kalan yeni yerine kayar,
 * giden yerini hemen boşaltır ve geldiği yoldan döner. Azaltılmış harekette yalnızca belirme kalır.
 * Kalanın yeri ve boyu arayüz iş parçacığında, Reanimated'in yerleşim hareketiyle değişir: native'de FLIP'in karşılığıdır.
 */
const movesOf = (path?: (t: Tokens) => Path, by: 'place' | 'open' = 'place') =>
  fromTokens((t) => {
    const way = path?.(t);
    const { fade: show, slide, close } = t.motion;
    const at = (end: keyof Path) => way && { transform: way[end] };
    return {
      arriving: way ? animate([travel(way), t.motion[by]], [fade, show]) : animate([fade, show]),
      layout: slide.duration > 0 ? LinearTransition.duration(slide.duration).easing(Easing.bezier(...slide.easing)) : undefined,
      exiting:
        close.duration > 0 ? new Keyframe({ 0: { opacity: 1, ...at('home') }, 100: { opacity: 0, ...at('away'), easing: Easing.bezier(...close.easing) } }).duration(close.duration) : undefined,
    };
  });

/** Öğenin geldiği ve döndüğü yer. */
const ways = {
  /** Damga gibi küçükten oturur. */
  settle: movesOf((t) => ({ away: [{ scale: t.scale.mark }], home: [{ scale: 1 }] })),
  above: movesOf((t) => ({ away: [{ translateY: -t.field.gap }], home: [{ translateY: 0 }] })),
  below: movesOf((t) => ({ away: [{ translateY: t.offset.enter }], home: [{ translateY: 0 }] })),
  /** Yerinde belirir ve solar. */
  still: movesOf(),
  /** Bütün hâliyle gelen parça: uyarı üstten iner, boş hâl ve yeni soru alttan gelir. */
  descend: movesOf((t) => ({ away: [{ translateY: -t.offset.enter }], home: [{ translateY: 0 }] }), 'open'),
  rise: movesOf((t) => ({ away: [{ translateY: t.offset.enter }], home: [{ translateY: 0 }] }), 'open'),
  /** Ekranın altındaki çubuk, boyu kadar yol alır. */
  bar: movesOf((t) => ({ away: [{ translateY: t.size.control.lg + 2 * t.actionBar.padding }], home: [{ translateY: 0 }] }), 'open'),
};

export const useMoves = (way: keyof typeof ways) => ways[way](useTokens());

/** Satır satır dizilen öğe yolunda öbürlerinin üstünden geçerdi: kaymaz, eski yerinde solar, yenisinde belirir. */
export const hop = fromTokens(({ motion: { slide } }) => (slide.duration > 0 ? FadingTransition.duration(slide.duration) : undefined));

/**
 * Kalanların sırası kaç kez değişti? Araya giren ya da çıkan sırayı bozmaz, yeniden sıralanan liste bozar: herkes birbirinin üstünden
 * geçerdi. Sonuç, satırları saran `MovingGroup`un `key`idir; liste yeni sırasıyla yeniden belirir.
 */
export function useShuffle(ids: readonly string[]) {
  const [last, setLast] = useState({ ids, turn: 0 });
  if (last.ids.join('\n') === ids.join('\n')) return last.turn;
  const kept = last.ids.filter((id) => ids.includes(id));
  const isSame = ids.filter((id) => kept.includes(id)).every((id, index) => id === kept[index]);
  const next = { ids, turn: last.turn + (isSame ? 0 : 1) };
  setLast(next);
  return next.turn;
}

/** Yerinde değişen küçük yazı oturur: sayaç, etiket. `useFresh` ile: `<Animated.Text key={key} style={fresh && renew(t)}>`. */
export const renew = fromTokens((t) => animate([settleFrom(t.scale.mark), t.motion.check]));

/** Hangi öğe sonradan geldi? Diziyle birlikte gelen oynamaz; gidip geri gelen sonradan gelmiştir. */
export function useLate(ids: readonly string[]) {
  const [first, setFirst] = useState(ids);
  const still = first.filter((id) => ids.includes(id));
  if (still.length < first.length) setFirst(still);
  return (id: string) => !still.includes(id);
}

/** Öğeleri hareketle gidip gelen kap. Kapla birlikte giden öğe oynamaz: ekran, içindeki bir etiket solsun diye beklemez. */
export const MovingGroup = ({ children }: { children: ReactNode }) => <LayoutAnimationConfig skipExiting>{children}</LayoutAnimationConfig>;

export interface OpeningProps {
  /** İçindekinin kimliği. Değişince kabın boyu eskisinden yenisine kayar; yazı boyu ya da ekran değişince kayılmaz. */
  of: string | undefined;
  /** Kabın dizisindeki aralık. İçi boşken aralık da kalmaz, dolunca onunla birlikte açılır. */
  gap?: number;
  /** Aralık içindekinin hangi yanında? */
  side?: 'before' | 'after';
  /** Boyun hareketi: `fold` dolu kartın katlanmasıdır, daha uzun yol alır. */
  motion?: 'slide' | 'fold';
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

/**
 * Boyu içindekiyle birlikte kayarak değişen kap. Ardından gelenler uygulamanındır, onlara hareket verilemez: yer birden açılsa
 * hepsi tek karede zıplar, basılacak buton parmağın altından kaçardı. `transform` dışında oynayan tek ölçü budur; yalnızca içerik
 * değişince ve kısa sürer. Dururken boyu sabit değildir.
 */
export function Opening({ of, gap = 0, side = 'before', motion = 'slide', style, children }: OpeningProps) {
  const { duration, delay, easing } = useTokens().motion[motion];
  const [height, setHeight] = useState(0);
  const [known, setKnown] = useState(of);
  const [moves, setMoves] = useState(false);
  // Yeni içerik ölçülene kadar kap eski boyunda bekler.
  const [held, setHeld] = useState<number>();
  if (known !== of) {
    setKnown(of);
    if (duration > 0) {
      setMoves(true);
      setHeld(height);
    }
  }
  useEffect(() => {
    if (!moves) return;
    const end = setTimeout(() => setMoves(false), delay + duration);
    return () => clearTimeout(end);
  }, [moves, of, height, delay, duration]);
  const [margin, padding] = side === 'before' ? (['marginTop', 'paddingTop'] as const) : (['marginBottom', 'paddingBottom'] as const);
  const isEmpty = children === null || children === undefined || children === false;
  return (
    <Animated.View
      style={[
        // eslint-disable-next-line ds/motion-properties -- ardından gelenler uygulamanındır, `transform` verilemez; nedeni yukarıda
        { [margin]: -gap, transitionProperty: 'height', transitionDuration: duration, transitionDelay: delay, transitionTimingFunction: curve(easing) },
        moves && { height: held ?? height, overflow: 'hidden' },
        style,
      ]}
    >
      <View
        onLayout={(event) => {
          setHeight(event.nativeEvent.layout.height);
          setHeld(undefined);
        }}
        style={{ [padding]: isEmpty ? 0 : gap }}
      >
        {children}
      </View>
    </Animated.View>
  );
}

export interface PassingProps {
  /** Parçayı çizen bileşenin `useFresh(değer)` sonucu. Ekranla birlikte gelen parça oynamaz, değeri değişen yeniden gelir. */
  turn: ReturnType<typeof useFresh>;
  way?: keyof typeof ways | undefined;
  style?: StyleProp<ViewStyle>;
  /** Parçanın bulunduğu dizideki yeri. */
  box?: ViewStyle | undefined;
  /** Yazıyı başka bir yer zaten okuyorsa. */
  'aria-hidden'?: boolean | undefined;
  children: ReactNode;
}

/**
 * Belirip kaybolan tek parça: `{message && <Passing turn={useFresh(message)}>…</Passing>}`. Onunla birlikte giden bir kabın içinde durmaz.
 * Yerinde değişen parçanın eski görüntüsü kalmaz: iki yazı üst üste okunmaz.
 */
export function Passing({ turn: [key, fresh], way = 'settle', style, box, children, ...hidden }: PassingProps) {
  const { arriving, exiting } = useMoves(way);
  const t = useTokens();
  return (
    // Giden parça, yerine gelenin üstünden solar.
    <Animated.View {...hidden} exiting={exiting} style={[{ zIndex: t.layer.raised }, box]}>
      <Animated.View key={key} style={[style, fresh && arriving]}>
        {children}
      </Animated.View>
    </Animated.View>
  );
}

/** Tarayıcı önizlemesi: kapalı hâli hiç görmeyen tarayıcı geçişi başlatmaz. */
const paint = () => Platform.OS === 'web' && (globalThis as unknown as { document: { body: { offsetHeight: number } } }).document.body.offsetHeight;

export interface WayState {
  closing: boolean;
  /** Dokunuş hareketi yarıda kesti: beklemeden yerindedir. */
  settled?: boolean | undefined;
  /** Yeri ölçülünce `true`. O zamana kadar kapalı hâliyle bekler. */
  ready?: boolean | undefined;
  /** Baştan yerindedir, gelişi oynamaz. */
  here?: boolean | undefined;
}

/**
 * Açılıp kapanan katmanın yolu. Gelişi de gidişi de aynı geçiştir: açılırken kapatılan bulunduğu yerden döner,
 * kapanırken açılan da. Önce kapalı hâliyle çizilir, sonra yola çıkar.
 */
export function useWay(motion: Motion, path: Path | undefined, { closing, settled, ready = true, here = false }: WayState) {
  const t = useTokens();
  const [hasLeft, setLeft] = useState(here);
  useEffect(() => {
    if (!ready) return;
    paint();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- geçiş, kapalı hâli çizilmiş bir katmandan başlar
    setLeft(true);
  }, [ready]);
  const open = hasLeft && !closing;
  // Geçişin kendisi hep yazılıdır: Reanimated, değerle aynı anda eklenen geçişi oynatmaz.
  const last = (own: Motion) => (settled ? { ...own, duration: 0 } : own);
  // Azaltılmış harekette yol yoktur, katman yerinde belirir ve silinir.
  const end = open || motion.duration === 0 ? 'home' : 'away';
  return [{ opacity: open ? 1 : 0 }, path && { transform: path[end] }, transitions([last(closing ? t.motion.close : motion), 'transform'], [last(t.motion.fade), 'opacity'])];
}
