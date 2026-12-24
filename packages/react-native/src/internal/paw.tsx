import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { type AnimatedProps } from 'react-native-reanimated';
import Svg, { Ellipse, G, Path } from 'react-native-svg';
import { pawShape } from '@tofygo/art';

const [, , boxWidth = 1, boxHeight = 1] = pawShape.viewBox.split(' ').map(Number);
export const pawRatio = boxWidth / boxHeight;

type AnimatedStyle = AnimatedProps<React.ComponentProps<typeof View>>['style'];

/** Kesik kenar: basılmayı bekleyen parmak. Ölçüler ekranın pikselidir. */
export interface ToeLine {
  color: string;
  width: number;
  dash: number;
}

const Toe = ({ index, fill, line, unit = 1 }: { index: number; fill: string; line?: ToeLine | undefined; unit?: number }) => {
  const toe = pawShape.toes[index]!;
  const edge = line && { stroke: line.color, strokeWidth: line.width * unit, strokeDasharray: [line.dash * unit, line.dash * unit] };
  return (
    <Svg width="100%" height="100%" viewBox={pawShape.viewBox}>
      <Ellipse cx={toe.cx} cy={toe.cy} rx={toe.rx} ry={toe.ry} fill={line ? 'none' : fill} {...edge} transform={`rotate(${toe.rotate} ${toe.cx} ${toe.cy})`} />
    </Svg>
  );
};

/** Parmağın kendi ortası, kabın yüzdesi olarak. Ölçek buradan büyür. */
const originOf = (index: number) => {
  const toe = pawShape.toes[index]!;
  return `${(toe.cx / boxWidth) * 100}% ${(toe.cy / boxHeight) * 100}%`;
};

export interface PawGlyphProps {
  /** Pati genişliği. Yükseklik orandan gelir. Kap darsa pati onunla küçülür. */
  size: number;
  empty: string;
  full: string;
  /** Bu parmak dolgu yerine kesik kenarla çizilir. */
  waiting?: { index: number; line: ToeLine } | undefined;
  /** Parmağın kendisi: kalkış ve basış. */
  toeStyle?: ((index: number) => AnimatedStyle) | undefined;
  /** Dolu katman: yalnızca `opacity`. */
  fullStyle?: ((index: number) => AnimatedStyle) | undefined;
  padStyle?: AnimatedStyle;
  padFullStyle?: AnimatedStyle;
  children?: ReactNode;
}

/**
 * Dört parmak ve yastık. Her parça ayrı bir katmandır: parmak dolarken yalnızca `transform` ve `opacity` değişir,
 * çizim yeniden hesaplanmaz.
 */
export function PawGlyph({ size, empty, full, waiting, toeStyle, fullStyle, padStyle, padFullStyle, children }: PawGlyphProps) {
  return (
    <View style={[styles.room, { width: size }]} aria-hidden>
      {/* Oran içeridedir: sınırlanan kutunun kendisinde Yoga yalnızca eni küçültür, boyu ilk enden hesaplar. */}
      <View style={styles.box}>
        <Animated.View style={[StyleSheet.absoluteFill, padStyle]}>
          <Svg width="100%" height="100%" viewBox={pawShape.viewBox}>
            <Path d={pawShape.pad} fill={empty} />
          </Svg>
          <Animated.View style={[StyleSheet.absoluteFill, styles.hidden, padFullStyle]}>
            <Svg width="100%" height="100%" viewBox={pawShape.viewBox}>
              <Path d={pawShape.pad} fill={full} />
            </Svg>
          </Animated.View>
        </Animated.View>
        {pawShape.toes.map((_, index) => (
          <Animated.View key={index} style={[StyleSheet.absoluteFill, { transformOrigin: originOf(index) }, toeStyle?.(index)]}>
            <Toe index={index} fill={empty} line={waiting?.index === index ? waiting.line : undefined} unit={boxWidth / size} />
            <Animated.View style={[StyleSheet.absoluteFill, styles.hidden, fullStyle?.(index)]}>
              <Toe index={index} fill={full} />
            </Animated.View>
          </Animated.View>
        ))}
        {children}
      </View>
    </View>
  );
}

/** Tek renkli iz: Surface'in dev patisi. `toes` verilirse her parmak kendi rengini alır. */
export function PawPrint({ size, color, toes }: { size: number; color: string; toes?: readonly string[] | undefined }) {
  return (
    <Svg width={size} height={size / pawRatio} viewBox={pawShape.viewBox} aria-hidden>
      <G fill={color}>
        <Path d={pawShape.pad} />
        {pawShape.toes.map((toe, index) => (
          <Ellipse key={index} cx={toe.cx} cy={toe.cy} rx={toe.rx} ry={toe.ry} {...(toes && { fill: toes[index] })} transform={`rotate(${toe.rotate} ${toe.cx} ${toe.cy})`} />
        ))}
      </G>
    </Svg>
  );
}

const styles = StyleSheet.create({
  room: { maxWidth: '100%' },
  box: { width: '100%', aspectRatio: pawRatio },
  hidden: { opacity: 0 },
});
