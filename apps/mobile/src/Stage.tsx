import type { ReactNode, Ref } from 'react';
import { ScrollView, StatusBar, useColorScheme, type ScrollViewInstance, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TofyProvider } from '@tofygo/react-native';
import { audienceFor } from '../../docs/src/audience.ts';
import type { StoryParameters } from './stories.tsx';

/** Önizlemenin kenar boşluğu, web'deki native önizlemesiyle aynı. */
const margin = 24;
/** Kendisi ekran olan bileşenler: örnek ekranlar gibi onların da güvenli payı ve kaydırması kendindedir. */
const screens = ['safe-area-screen', 'pull-to-refresh', 'keyboard-aware-form'];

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
  const { top, bottom } = useSafeAreaInsets();
  const device = useColorScheme();
  const dark = (theme === 'auto' ? device : theme) === 'dark';
  const whole = screen !== undefined || screens.some((name) => id.startsWith(name));
  const page = whole ? { flex: 1 } : bleed ? { flexGrow: 1, paddingTop: top } : { padding: margin, paddingTop: top + margin, paddingBottom: bottom + margin };
  return (
    <TofyProvider theme={theme} audience={audience ?? audienceFor(id, 'child')} contrast="auto" motion="auto" locale="en">
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
      <ScrollView ref={ref} scrollEnabled={!whole} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={page} {...scroll}>
        {children}
      </ScrollView>
    </TofyProvider>
  );
}
