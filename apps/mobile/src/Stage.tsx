import type { ReactNode, Ref } from 'react';
import { Image, ScrollView, StyleSheet, type ImageSourcePropType, type ScrollViewInstance, type ScrollViewProps } from 'react-native';
import { SafeAreaInsetsContext, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppProvider, type AppProviderProps } from '@ds/react-native';
import { audienceFor } from '../../docs/src/audience.ts';
import { pretendVideo } from '../../docs/src/media/demo-video.tsx';
import { film } from '../../docs/src/media/film.ts';
import filmFile from '../../docs/src/media/film/a-morning-in-istanbul.mp4';
import { createVideo as openVideo } from './adapters/video.tsx';
import { player } from './player.ts';
import type { StoryParameters } from './stories.tsx';

/** Önizlemenin kenar boşluğu, web'deki native önizlemesiyle aynı. */
const margin = 24;
/** Kendisi ekran olan bileşenler: örnek ekranlar gibi onların da güvenli payı ve kaydırması kendindedir. */
const screens = ['safe-area-screen', 'pull-to-refresh', 'keyboard-aware-form'];

/** Örnek film gerçek çalıcıyla oynar. Dosyası olmayan videoda süre ilerler, görüntü tek karedir; kareyi HTML yerine native `Image` çizer. */
const createVideo: NonNullable<AppProviderProps['createVideo']> = (source, emit) => {
  if (source === film) return openVideo(filmFile, emit);
  const { view, ...video } = pretendVideo(source, emit);
  const { src } = view.props as { src: ImageSourcePropType };
  return { ...video, view: <Image source={src} resizeMode="cover" accessible={false} style={[StyleSheet.absoluteFill, styles.still]} /> };
};
const styles = StyleSheet.create({ still: { width: '100%', height: '100%' } });

export interface StageProps extends Pick<ScrollViewProps, 'onLayout' | 'onContentSizeChange' | 'onScroll'> {
  /** Kitlesi matristen okunan bileşen: `text-field` ya da `text-field--default`. */
  id: string;
  theme: 'light' | 'dark' | 'auto';
  parameters: StoryParameters;
  children: ReactNode;
  ref?: Ref<ScrollViewInstance>;
}

/** Hikâyenin ekranı: sağlayıcı, güvenli alan ve kaydırma. Storybook da tur da bunu kullanır. */
export function Stage({ id, theme, parameters: { audience, bleed = false, screen }, children, ref, ...scroll }: StageProps) {
  const insets = useSafeAreaInsets();
  const { top, bottom } = insets;
  const whole = screen !== undefined || screens.some((name) => id.startsWith(name));
  const page = whole ? { flex: 1 } : bleed ? { flexGrow: 1, paddingTop: top } : { padding: margin, paddingTop: top + margin, paddingBottom: bottom + margin };
  return (
    <AppProvider theme={theme} audience={audience ?? audienceFor(id, 'child')} contrast="auto" motion="auto" locale="en" player={player} createVideo={createVideo}>
      <ScrollView ref={ref} scrollEnabled={!whole} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={page} {...scroll}>
        {/* Payı burada verilen kenar içeride sıfırdır: tam ekran yüzey onu ikinci kez vermez. */}
        <SafeAreaInsetsContext value={whole ? insets : { ...insets, top: 0, bottom: bleed ? bottom : 0 }}>{children}</SafeAreaInsetsContext>
      </ScrollView>
    </AppProvider>
  );
}
