import { createContext, use } from 'react';
import type { ViewStyle } from 'react-native';
import { SafeAreaInsetsContext, type EdgeInsets } from 'react-native-safe-area-context';
import { useTokens } from '../TofyProvider/context.ts';

/** SafeAreaScreen bıraktığı payı içeridekine sıfır gösterir. Pencerenin gerçek payı burada kalır. */
export const WindowInsetsContext = createContext<EdgeInsets | null>(null);

/** Kendi penceresinde açılan katmanın payı: hangi ekranın içinden açılırsa açılsın çentik ve alt çubuk aynı yerdedir. */
export function useWindowInsets(): EdgeInsets | null {
  const insets = use(SafeAreaInsetsContext);
  return use(WindowInsetsContext) ?? insets;
}

/** SafeAreaScreen'in bıraktığı kenar boşluğu. `bottom` güvenli payı da içerir. */
export interface ScreenRoom {
  side: number;
  bottom: number;
}

export const ScreenContext = createContext<ScreenRoom | null>(null);

/**
 * Ekranın içinde kendi kayan kutu ekranın kenarına kadar uzanır: içerik kenar boşluğunda kesilmez, kaydırma çubuğu kenarda durur.
 * `outer` kayan kutunun dışına, `inner` içeriğine verilir. Ekranın dışında yalnızca odak halkasına yer açar.
 */
export function useScroller(): { outer: ViewStyle; inner: ViewStyle } {
  const { room } = useTokens().safeAreaScreen;
  const { side, bottom } = use(ScreenContext) ?? { side: room, bottom: room };
  return {
    outer: { flex: 1, marginTop: -room, marginHorizontal: -side, marginBottom: -bottom },
    inner: { flexGrow: 1, paddingTop: room, paddingHorizontal: side, paddingBottom: bottom },
  };
}
