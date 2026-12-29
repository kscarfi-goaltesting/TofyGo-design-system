import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { clampNumber, useFresh, warnOnce, type IndicatorProps as CoreIndicatorProps } from '@ds/core';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { useFitItem } from '../internal/container.tsx';
import { transitions } from '../internal/motion.ts';
import { renew } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface IndicatorProps extends CoreIndicatorProps, NativeProps {}

export function Indicator({ label, children, count: given, size = 'md', tone = 'primary', visible = true, testID, style, ref }: IndicatorProps) {
  const t = useTokens();
  const { audience } = useApp();
  const count = given === undefined ? undefined : clampNumber(given, { min: 0 });
  const fitItem = useFitItem();
  const token = t.indicator;
  useAdultOnly('danger', tone === 'danger');
  const colors = token.tone[tone === 'not-yet' ? 'notYet' : tone];
  const grown = useTextScale(token.type.fontSize);
  const line = token.type.lineHeight * useTextScale(token.type.lineHeight);
  const counted = count !== undefined && audience === 'adult';
  if (count !== undefined && !counted) warnOnce('indicator:count', `Çocuk ekranında sayı kullanılmaz, yalnızca nokta çizildi: ${label}.`);
  const shown = visible && count !== 0;
  const gap = children ? token.gap : 0;
  const own = counted ? token.count[size] : token.size[size];
  // Büyük yazıda satır rozeti uzatır. En de onunla büyür, tek haneli rozet yuvarlak kalır.
  const side = Math.max(own, counted ? line : 0) + 2 * gap;
  const reach = -(counted ? (own / 2 + gap + token.padding) * grown : side / 2);
  // Rozet giderken son sayı durur, "0" yazılmaz.
  const [seen, setSeen] = useState(count);
  if (count && count !== seen) setSeen(count);
  const [key, fresh] = useFresh(seen);
  const dot = (
    <Animated.View
      {...(shown ? { accessible: true, role: 'img' as const, 'aria-label': counted ? `${label}: ${count}` : label } : { 'aria-hidden': true })}
      style={[
        styles.dot,
        { minWidth: side, minHeight: side, borderWidth: gap, borderColor: token.paper, borderRadius: token.radius, backgroundColor: colors.fill },
        counted && { paddingHorizontal: token.padding },
        { opacity: shown ? 1 : t.opacity.hidden, transform: [{ scale: shown ? 1 : t.scale.mark }] },
        transitions([t.motion.check, 'transform'], [t.motion.fade, 'opacity']),
      ]}
    >
      {/* Sarı ve açık lila zeminden ayrılmaz: noktanın içinde bir ton koyu ince kenar durur. */}
      <View style={[StyleSheet.absoluteFill, { borderWidth: t.lineWidth.control, borderColor: colors.edge, borderRadius: token.radius }]} />
      {counted && (
        <Animated.Text key={key} style={[token.type, { color: colors.text }, fresh && renew(t)]}>
          {seen! > 9 ? '9+' : seen}
        </Animated.Text>
      )}
    </Animated.View>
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
