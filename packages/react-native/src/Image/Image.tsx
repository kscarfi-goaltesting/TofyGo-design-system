import { use, useState } from 'react';
import { Image as NativeImage, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { ImageProps as CoreImageProps, ImageSource } from '@ds/core';
import { ImageIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden.tsx';
import { ContainerScope, RowContext, useContainer, useRowItem } from '../internal/container.tsx';
import { imageSource } from '../internal/image-source.ts';
import { InkContext } from '../internal/ink.ts';
import { animate, fade, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface ImageProps extends CoreImageProps, NativeProps {}

type Outcome = 'ready' | 'empty';

/** `priority` native'de bir şey değiştirmez: uygulama görseli zaten beklemeden ister. */
export function Image({ source, alt, ratio = '4:3', width: wide, fit = 'cover', corner = 'inner', fallback, onLoad, onError, testID, style, ref }: ImageProps) {
  const t = useTokens();
  const { reached, width, onLayout } = useContainer();
  const rowItem = useRowItem();
  const row = use(RowContext);
  const most = wide && t.image.width[wide];
  // Dizide eni kendisi bilir, yer darsa küçülür. Izgara gözünde pay gözden gelir, sayı orada tavandır.
  const own = most !== undefined && (row === 'cell' || row === 'fill' ? ({ width: '100%', maxWidth: most } as const) : ({ width: most, maxWidth: '100%' } as const));
  const [known, setKnown] = useState<{ source: ImageSource; outcome: Outcome }>();
  // `require` ile gelen görsel uygulamanın içindedir: beklerken zemin göstermez.
  const state = source === '' ? 'empty' : known?.source === source ? known.outcome : typeof source === 'number' ? 'ready' : 'loading';
  const settle = (outcome: Outcome) => setKnown({ source, outcome });
  const [across, down] = ratio.split(':').map(Number) as [number, number];
  const tall = width === null || (width * down) / across > t.image.iconFrom;
  const replaced = state === 'empty' && fallback !== undefined;
  const change = transition(t.motion.fade, 'opacity');
  return (
    <View
      ref={ref}
      testID={testID}
      onLayout={onLayout}
      // Ad çerçevededir: saydam duran görseli iOS'ta okuyucu atlar, beklerken de yüklenemeyince de aynı cümle söylenir.
      {...(alt !== '' && !replaced && { accessible: true, role: 'img', 'aria-label': alt })}
      style={[styles.frame, { borderRadius: corner === 'none' ? 0 : t.image.radius[corner] }, rowItem, own, style]}
    >
      {/* Oran bir en küçük yüksekliktir: görselin yerine gelen yazı sığmazsa çerçeve uzar. `aspectRatio` uzamaya izin vermezdi. */}
      <View style={{ paddingBottom: `${(100 * down) / across}%` }} />
      {/* Köşesiz çizimin yeri de yuvarlaktır. */}
      <Animated.View style={[StyleSheet.absoluteFill, { borderRadius: t.image.radius.inner, backgroundColor: t.image.fill, opacity: state === 'ready' ? 0 : 1 }, change]} />
      {state !== 'empty' && (
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: state === 'ready' ? 1 : 0 }, change]} aria-hidden>
          <NativeImage
            key={source}
            source={imageSource(source)}
            resizeMode={fit}
            // Android'in kendi 300 ms'lik belirmesi kapalıdır: belirmeyi token yapar.
            fadeDuration={0}
            style={styles.art}
            onLoad={() => {
              settle('ready');
              onLoad?.();
            }}
            onError={() => {
              settle('empty');
              onError?.();
            }}
          />
        </Animated.View>
      )}
      {state === 'empty' && (fallback !== undefined || alt !== '') && (
        <Animated.View style={[styles.fallback, { padding: t.image.padding, gap: t.image.gap }, animate([fade, t.motion.fade])]}>
          <InkContext value={t.image.text}>
            <ContainerScope reached={reached}>
              {fallback === undefined ? (
                <>
                  {tall && <Icon icon={ImageIcon} tone="soft" />}
                  <Text size="helper" align="center">
                    {alt}
                  </Text>
                </>
              ) : (
                <>
                  {alt !== '' && <VisuallyHidden>{alt}</VisuallyHidden>}
                  {fallback}
                </>
              )}
            </ContainerScope>
          </InkContext>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { flexDirection: 'row', width: '100%', overflow: 'hidden' },
  art: { width: '100%', height: '100%' },
  fallback: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center' },
});
