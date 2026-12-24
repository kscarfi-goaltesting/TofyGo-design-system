import { Image, StyleSheet, Text, View } from 'react-native';
import { capitalize, useLocale, type AvatarInk, type AvatarProps as CoreAvatarProps } from '@tofygo/core';
import { stampSources } from '@tofygo/art/native';
import { PawIcon } from '@tofygo/icons';
import type { Tokens } from '@tofygo/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface AvatarProps extends CoreAvatarProps, NativeProps {}

const inkKeys = { passport: 'passport', dusk: 'dusk', 'city-park': 'cityPark', 'street-light': 'streetLight', 'night-train': 'nightTrain' } as const satisfies Record<AvatarInk, keyof Tokens['avatar']['fill']>;

export function Avatar({ name, size = 'md', ink = 'passport', city, item, decorative, testID, style, ref }: AvatarProps) {
  const t = useTokens();
  const { locale } = useLocale();
  const [initial] = capitalize(name.trim(), locale);
  const picture = item ?? (initial ? undefined : PawIcon);
  const stamp = item ? undefined : city;
  const side = t.avatar.size[size];
  const radius = t.avatar.radius[size];
  const color = t.avatar.text[inkKeys[ink]];
  const inset = size === 'sm' ? null : t.avatar.ring[size];
  return (
    <View
      ref={ref}
      testID={testID}
      {...(name && !decorative ? { accessible: true, role: 'img', 'aria-label': name } : { 'aria-hidden': true })}
      style={[styles.frame, { width: side, height: side, borderRadius: radius }, !stamp && { backgroundColor: t.avatar.fill[inkKeys[ink]] }, style]}
    >
      {stamp ? (
        <Image source={stampSources[stamp]} fadeDuration={0} style={styles.stamp} />
      ) : (
        <>
          {inset !== null && <View style={[styles.ring, { inset, borderWidth: t.avatar.ringLine, borderColor: color, borderRadius: radius - inset }]} />}
          <InkContext value={color}>
            {picture ? <Icon icon={picture} size={size === 'lg' ? 'lg' : 'sm'} tone="inherit" /> : <Text style={[t.avatar.type[size], { color }]}>{initial}</Text>}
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
  stamp: { width: '100%', height: '100%' },
});
