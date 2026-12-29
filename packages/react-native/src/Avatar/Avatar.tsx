import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { capitalize, isDrawnCity, useLocale, type AvatarProps as CoreAvatarProps } from '@ds/core';
import { stampSources } from '@ds/art/native';
import { EmblemIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { textScale } from '../internal/text-scale.ts';
import { fitType } from '../internal/whole-words.ts';

export interface AvatarProps extends CoreAvatarProps, NativeProps {}

export function Avatar({ name, size = 'md', color = 1, shape = 'rounded', city, item, decorative, testID, style, ref }: AvatarProps) {
  const t = useTokens();
  const { locale } = useLocale();
  const { fontScale } = useWindowDimensions();
  const [initial] = capitalize(name.trim(), locale);
  const picture = item ?? (initial ? undefined : EmblemIcon);
  // Markanın çizmediği şehirde adın baş harfi durur.
  const stamp = !item && city && isDrawnCity(city) ? city : undefined;
  const side = t.avatar.size[size];
  const round = shape === 'circle';
  const radius = t.avatar.radius[round ? 'circle' : size];
  const text = t.avatar.text[color];
  const inset = size === 'sm' ? null : t.avatar.ring[size];
  // Büyük yazıda harf de büyür, halkaya değmeden durur: damganın boyu sabittir.
  const { fontSize } = t.avatar.type[size];
  const type = fitType(t.avatar.type[size], fontScale, t.avatar.initialMost[size] / (fontSize * textScale(fontSize, fontScale)));
  return (
    <View
      ref={ref}
      testID={testID}
      {...(name && !decorative ? { accessible: true, role: 'img', 'aria-label': name } : { 'aria-hidden': true })}
      style={[styles.frame, { width: side, height: side, borderRadius: radius }, (!stamp || round) && { backgroundColor: t.avatar.fill[color] }, style]}
    >
      {stamp && round ? (
        // Damganın kare çerçevesi dışarıda kalır; çevresinde kişinin rengi ince bir halka olur.
        <View style={[styles.round, { inset: t.avatar.ring[size === 'sm' ? 'md' : size], borderRadius: radius }]}>
          <Image source={stampSources[stamp]} fadeDuration={0} style={[styles.stamp, { transform: [{ scale: t.avatar.stampZoom }] }]} />
        </View>
      ) : stamp ? (
        <Image source={stampSources[stamp]} fadeDuration={0} style={styles.stamp} />
      ) : (
        <>
          {inset !== null && <View style={[styles.ring, { inset, borderWidth: t.avatar.ringLine, borderColor: text, borderRadius: round ? radius : radius - inset }]} />}
          <InkContext value={text}>
            {picture ? <Icon icon={picture} size={size === 'lg' ? 'lg' : 'sm'} tone="inherit" /> : <Text style={[type, { color: text }]}>{initial}</Text>}
          </InkContext>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // iOS köşeyi damgadaki gibi sürekli eğriyle çizer.
  frame: { flexShrink: 0, alignItems: 'center', justifyContent: 'center', borderCurve: 'continuous' },
  ring: { position: 'absolute', borderCurve: 'continuous' },
  round: { position: 'absolute', overflow: 'hidden' },
  stamp: { width: '100%', height: '100%' },
});
