import { useRef, useState } from 'react';
import { Platform, StyleSheet, type LayoutChangeEvent, type LayoutRectangle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { animate, fade, transition } from './motion.ts';

type Boxes = Readonly<Record<string, LayoutRectangle>>;
interface Place {
  at: string | undefined;
  box: LayoutRectangle | undefined;
  /** Seçim değişti: yeni yerine kayar. Kap genişlediyse `false`: doğrudan oturur. */
  moving: boolean;
}

export interface SlideState extends Place {
  /** Her öğenin dış kutusuna: `<View onLayout={slide.measure(option.value)}>`. Kutu, zeminin durduğu kabın doğrudan çocuğudur. */
  measure: (id: string) => (event: LayoutChangeEvent) => void;
  /** Öğeler birden çok satıra mı bölündü? */
  wraps: boolean;
}

/** Tarayıcı önizlemesindeki öğe. */
interface WebNode {
  offsetLeft: number;
  offsetTop: number;
  offsetWidth: number;
  offsetHeight: number;
}

const same = (a: LayoutRectangle | undefined, b: LayoutRectangle) => a !== undefined && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;

/** Kayan seçim zemininin yeri: `const slide = useSlide(value)`. SegmentedControl, Tabs ve NavigationBar kullanır. */
export function useSlide(at: string | undefined): SlideState {
  const [boxes, setBoxes] = useState<Boxes>({});
  const [place, setPlace] = useState<Place>({ at, box: undefined, moving: false });
  const nodes = useRef(new Map<string, WebNode>());
  const box = at === undefined ? undefined : boxes[at];
  let now = place;
  if (place.at !== at || place.box !== box) {
    now = { at, box, moving: place.at !== at && place.box !== undefined && box !== undefined };
    setPlace(now);
  }
  const rows = Object.values(boxes).map(({ y }) => y);
  return {
    ...now,
    wraps: rows.some((row) => row !== rows[0]),
    measure: (id) => (event) => {
      const { layout } = event.nativeEvent;
      const { target } = event.nativeEvent as { target?: unknown };
      const found: [string, LayoutRectangle][] = [[id, layout]];
      // Tarayıcı yalnızca eni değişen öğeyi bildirir. Komşusu genişleyince yeri kayan öğe susar; hepsi birlikte yeniden okunur.
      if (Platform.OS === 'web' && target) {
        nodes.current.set(id, target as WebNode);
        found.splice(0, 1, ...[...nodes.current].map(([key, node]): [string, LayoutRectangle] => [key, { x: node.offsetLeft, y: node.offsetTop, width: node.offsetWidth, height: node.offsetHeight }]));
      }
      setBoxes((known) => {
        const moved = found.filter(([key, box]) => !same(known[key], box));
        return moved.length > 0 ? { ...known, ...Object.fromEntries(moved) } : known;
      });
    },
  };
}

export interface SlideProps {
  slide: SlideState;
  fill: string;
  border?: string | undefined;
  line?: number | undefined;
  /** Köşe. Zeminin yarı yüksekliğini geçmez. */
  radius: number;
  /** Zemin öğeden küçükse aradaki pay. */
  inset?: { top?: number; bottom?: number; side?: number } | undefined;
}

/** Uç ile gövde bu kadar üst üste biner: kayarken arada çizgi görünmesin. */
const overlap = 1;

/**
 * Kayan seçim zemini. İki uç ve bir gövdeden oluşur. Öğeler farklı genişlikteyse yalnızca gövde uzar;
 * köşe ve kenar bozulmaz, genişlik canlanmaz. Kabın içinde ilk sırada durur ki öğelerin altında kalsın.
 */
export function Slide({ slide: { at, box, moving }, fill, border = 'transparent', line = 0, radius, inset: { top = 0, bottom = 0, side = 0 } = {} }: SlideProps) {
  const t = useTokens();
  const reduced = useReducedMotion();
  if (!box) return null;
  const [x, y, width, height] = [box.x + side, box.y + top, box.width - 2 * side, box.height - top - bottom];
  // Gövdenin ölçeklenmeden önceki eni. Hangi sayı olduğu görünüşü değiştirmez.
  const unit = t.size.touch;
  const down = { translateY: y };
  const part = [styles.part, { height, backgroundColor: fill, borderColor: border, borderTopWidth: line, borderBottomWidth: line }];
  const motion = moving && transition(t.motion.slide, 'transform');
  return (
    // Azaltılmış harekette kaymaz; `key` ile yeniden doğar ve yeni yerinde belirir.
    <Animated.View key={reduced ? at : undefined} style={[styles.layer, reduced && moving && animate([fade, t.motion.reduced])]} aria-hidden>
      <Animated.View style={[part, { width: radius, borderLeftWidth: line, borderTopLeftRadius: radius, borderBottomLeftRadius: radius, transform: [{ translateX: x }, down] }, motion]} />
      <Animated.View style={[part, { width: radius, borderRightWidth: line, borderTopRightRadius: radius, borderBottomRightRadius: radius, transform: [{ translateX: x + width - radius }, down] }, motion]} />
      {/* Gövde uçların üstündedir: Android yuvarlak ucun düz kenarına da kıl kadar ince bir kenarlık çizer. */}
      <Animated.View style={[part, styles.body, { width: unit, transform: [{ translateX: x + radius - overlap }, down, { scaleX: (width - 2 * (radius - overlap)) / unit }] }, motion]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  layer: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  part: { position: 'absolute', top: 0, left: 0 },
  body: { transformOrigin: 'left' },
});
