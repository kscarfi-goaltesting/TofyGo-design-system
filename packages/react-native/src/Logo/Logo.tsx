import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { LogoTexts, useMessages, type LogoKind, type LogoProps as CoreLogoProps } from '@ds/core';
import { logoShape } from '@ds/brand';
import { lockupSources } from '@ds/art/native';
import { useTokens } from '../AppProvider/context.ts';
import { useInk } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface LogoProps extends CoreLogoProps, NativeProps {}

const { width, height, gap, icon } = logoShape;
const across = icon.horizontal + gap + width;
/** En ve boy, yazının yüksekliği bir sayılarak. */
const shapes: Record<LogoKind, { width: number; height: number }> = {
  wordmark: { width: width / height, height: 1 },
  horizontal: { width: across / height, height: 1 },
  stacked: { width: width / height, height: (icon.stacked + gap + height) / height },
  'app-icon': { width: 1, height: 1 },
};

/** Harfler ve oranlar marka dosyasındandır, renkleri bulunduğu yüzey verir: beyazda iki renk, dolu renkli yüzeyde tek renk. */
export function Logo({ kind: asked = 'wordmark', mono, size = 'md', decorative, testID, style, ref }: LogoProps) {
  const t = useTokens();
  const messages = useMessages(LogoTexts);
  const ink = useInk();
  const [first, second] = mono ? [ink, ink] : [t.logo.color.first, t.logo.color.second];
  // Tek renk baskıda uygulama simgesi bulunmaz, yalnızca yazı durur.
  const asks = mono ? 'wordmark' : asked;
  // Dar yerde harfler okunmaz: kutu yerini korur, içine uygulama simgesi gelir. Yer açılınca yazı döner.
  const [narrow, setNarrow] = useState(false);
  const small = narrow && asks !== 'app-icon' && !mono;
  const kind = small ? 'app-icon' : asks;
  const shape = shapes[kind];
  const wide = kind === 'horizontal';
  return (
    <View
      ref={ref}
      testID={testID}
      {...(decorative ? { 'aria-hidden': true } : { accessible: true, role: 'img', 'aria-label': messages.alt })}
      onLayout={({ nativeEvent: { layout } }) => setNarrow(layout.width > 0 && layout.width < t.logo.narrow)}
      style={[styles.box, small && styles.middle, { width: t.logo.height[size] * shapes[asks].width }, style]}
    >
      <View style={[styles.shape, small && { width: t.logo.height[size], maxWidth: '100%' }, { aspectRatio: shape.width / shape.height, flexDirection: kind === 'stacked' ? 'column' : 'row' }]}>
        {kind !== 'wordmark' && (
          <Image source={lockupSources['app-icon']} fadeDuration={0} style={[styles.square, { width: wide ? percent(icon.horizontal, across) : kind === 'stacked' ? percent(icon.stacked, width) : '100%' }]} />
        )}
        {kind !== 'app-icon' && (
          <View style={{ width: wide ? percent(width, across) : '100%', aspectRatio: width / height }}>
            <Svg width="100%" height="100%" viewBox={logoShape.viewBox}>
              <Path d={logoShape.letters.first} fill={first} fillRule={logoShape.fillRule} />
              {logoShape.letters.second && <Path d={logoShape.letters.second} fill={second} fillRule={logoShape.fillRule} />}
            </Svg>
          </View>
        )}
      </View>
    </View>
  );
}

const percent = (part: number, whole: number) => `${(part / whole) * 100}%` as const;

const styles = StyleSheet.create({
  box: { flexShrink: 0, maxWidth: '100%' },
  middle: { alignItems: 'center' },
  // Oran içteki kutudadır: dıştakinde dursaydı Yoga boyu, dar kapta daralmadan önceki genişlikten hesaplardı.
  shape: { width: '100%', alignItems: 'center', justifyContent: 'space-between' },
  square: { height: 'auto', aspectRatio: 1 },
});
