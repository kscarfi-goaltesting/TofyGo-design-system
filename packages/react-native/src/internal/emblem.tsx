import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { type AnimatedProps } from 'react-native-reanimated';
import Svg, { Ellipse, G, Path, type PathProps } from 'react-native-svg';
import { emblemShape, segmentTransform, type Segment as Shape } from '@ds/brand';

const [, , boxWidth = 1, boxHeight = 1] = emblemShape.viewBox.split(' ').map(Number);
export const emblemRatio = boxWidth / boxHeight;

type AnimatedStyle = AnimatedProps<React.ComponentProps<typeof View>>['style'];

/** Parçanın biçimi: markanın yolu varsa odur, yoksa elipstir. */
export function SegmentShape({ segment, ...props }: { segment: Shape & { scale?: number } } & Omit<PathProps, 'd' | 'transform'>) {
  const { d, cx, cy, rx, ry } = segment;
  const transform = segmentTransform(segment);
  const turn = transform === undefined ? {} : { transform };
  return d === undefined ? <Ellipse {...props} cx={cx} cy={cy} rx={rx} ry={ry} {...turn} /> : <Path {...props} d={d} {...turn} />;
}

/** Kesik kenar: basılmayı bekleyen parça. Ölçüler ekranın pikselidir. */
export interface SegmentLine {
  color: string;
  width: number;
  dash: number;
}

const Segment = ({ index, fill, line, unit = 1 }: { index: number; fill: string; line?: SegmentLine | undefined; unit?: number }) => {
  const edge = line && { stroke: line.color, strokeWidth: line.width * unit, strokeDasharray: [line.dash * unit, line.dash * unit] };
  return (
    <Svg width="100%" height="100%" viewBox={emblemShape.viewBox}>
      <SegmentShape segment={emblemShape.segments[index]!} fill={line ? 'none' : fill} {...edge} />
    </Svg>
  );
};

/** Parçanın kendi ortası, kabın yüzdesi olarak. Ölçek buradan büyür. */
const originOf = (index: number) => {
  const segment = emblemShape.segments[index]!;
  return `${(segment.cx / boxWidth) * 100}% ${(segment.cy / boxHeight) * 100}%`;
};

export interface EmblemGlyphProps {
  /** Amblem genişliği. Yükseklik orandan gelir. Kap darsa amblem onunla küçülür. */
  size: number;
  empty: string;
  full: string;
  /** Bu parça dolgu yerine kesik kenarla çizilir. */
  waiting?: { index: number; line: SegmentLine } | undefined;
  /** Parçanın kendisi: kalkış ve basış. */
  segmentStyle?: ((index: number) => AnimatedStyle) | undefined;
  /** Dolu katman: yalnızca `opacity`. */
  fullStyle?: ((index: number) => AnimatedStyle) | undefined;
  baseStyle?: AnimatedStyle;
  baseFullStyle?: AnimatedStyle;
  children?: ReactNode;
}

/**
 * Dört parça ve varsa gövde. Her biri ayrı bir katmandır: parça dolarken yalnızca `transform` ve `opacity` değişir,
 * çizim yeniden hesaplanmaz.
 */
export function EmblemGlyph({ size, empty, full, waiting, segmentStyle, fullStyle, baseStyle, baseFullStyle, children }: EmblemGlyphProps) {
  return (
    <View style={[styles.room, { width: size }]} aria-hidden>
      {/* Oran içeridedir: sınırlanan kutunun kendisinde Yoga yalnızca eni küçültür, boyu ilk enden hesaplar. */}
      <View style={styles.box}>
        {emblemShape.base && (
          <Animated.View style={[StyleSheet.absoluteFill, baseStyle]}>
            <Svg width="100%" height="100%" viewBox={emblemShape.viewBox}>
              <Path d={emblemShape.base} fill={empty} />
            </Svg>
            <Animated.View style={[StyleSheet.absoluteFill, styles.hidden, baseFullStyle]}>
              <Svg width="100%" height="100%" viewBox={emblemShape.viewBox}>
                <Path d={emblemShape.base} fill={full} />
              </Svg>
            </Animated.View>
          </Animated.View>
        )}
        {emblemShape.segments.map((_, index) => (
          <Animated.View key={index} style={[StyleSheet.absoluteFill, { transformOrigin: originOf(index) }, segmentStyle?.(index)]}>
            <Segment index={index} fill={empty} line={waiting?.index === index ? waiting.line : undefined} unit={boxWidth / size} />
            <Animated.View style={[StyleSheet.absoluteFill, styles.hidden, fullStyle?.(index)]}>
              <Segment index={index} fill={full} />
            </Animated.View>
          </Animated.View>
        ))}
        {children}
      </View>
    </View>
  );
}

/** Tek renkli iz: Surface'in dev amblemi. `segments` verilirse her parça kendi rengini alır. */
export function EmblemPrint({ size, color, segments }: { size: number; color: string; segments?: readonly string[] | undefined }) {
  return (
    <Svg width={size} height={size / emblemRatio} viewBox={emblemShape.viewBox} aria-hidden>
      <G fill={color}>
        {emblemShape.base && <Path d={emblemShape.base} />}
        {emblemShape.segments.map((segment, index) => (
          <SegmentShape key={index} segment={segment} {...(segments && { fill: segments[index] })} />
        ))}
      </G>
    </Svg>
  );
}

const styles = StyleSheet.create({
  room: { maxWidth: '100%' },
  box: { width: '100%', aspectRatio: emblemRatio },
  hidden: { opacity: 0 },
});
