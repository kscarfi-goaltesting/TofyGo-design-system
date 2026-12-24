import { StyleSheet, Text, View } from 'react-native';
import { clampNumber, warnOnce, type IndicatorProps as CoreIndicatorProps } from '@tofygo/core';
import { useTofy, useTokens } from '../TofyProvider/context.ts';
import { useFitItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface IndicatorProps extends CoreIndicatorProps, NativeProps {}

export function Indicator({ label, children, count: given, size = 'md', visible = true, testID, style, ref }: IndicatorProps) {
  const t = useTokens();
  const { audience } = useTofy();
  const count = given === undefined ? undefined : clampNumber(given, { min: 0 });
  const fitItem = useFitItem();
  const token = t.indicator;
  const grown = useTextScale(token.type.fontSize);
  const counted = count !== undefined && audience === 'adult';
  if (count !== undefined && !counted) warnOnce('indicator:count', `Çocuk ekranında sayı kullanılmaz, yalnızca nokta çizildi: ${label}.`);
  const shown = visible && count !== 0;
  const gap = children ? token.gap : 0;
  const side = (counted ? token.count[size] : token.size[size]) + 2 * gap;
  const reach = -(counted ? (side / 2 + token.padding) * grown : side / 2);
  const dot = (
    <View
      {...(shown ? { accessible: true, role: 'img' as const, 'aria-label': counted ? `${label}: ${count}` : label } : { 'aria-hidden': true })}
      style={[
        styles.dot,
        { minWidth: side, minHeight: side, borderWidth: gap, borderColor: token.paper, borderRadius: token.radius, backgroundColor: token.fill, opacity: shown ? 1 : t.opacity.hidden },
        counted && { paddingHorizontal: token.padding },
      ]}
    >
      {counted && <Text style={[token.type, { color: token.text }]}>{count > 9 ? '9+' : count}</Text>}
    </View>
  );
  return (
    <View ref={ref} testID={testID} style={[fitItem, styles.box, style]}>
      {children}
      {children ? (
        // Yüzde, alt satıra inen bir dizide bütün dizinin boyuna göre hesaplanır; arada bu kutu varken parçanın boyuna göre.
        <View style={styles.over}>
          <View style={styles.corner}>
            {/* Köşe kutusu sayıdan dardır. Sayı kendi yerini iki yana taşan bu kutudan alır, "9+" ikiye bölünmez. */}
            <View style={[styles.around, { left: reach, right: reach }]}>{dot}</View>
          </View>
        </View>
      ) : (
        dot
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', flexShrink: 0, alignItems: 'center', maxWidth: '100%' },
  over: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  // Merkezi üstten ve yandan yüksekliğin %13'ü kadar içeridedir: damga çerçevesinin ve yuvarlağın köşesi oradan geçer.
  corner: { position: 'absolute', top: 0, end: 0, height: '26%', aspectRatio: 1 },
  around: { position: 'absolute', top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  dot: { flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
});
