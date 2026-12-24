import { createContext, use } from 'react';
import type { HostInstance, ViewStyle } from 'react-native';
import { SafeAreaInsetsContext, type EdgeInsets } from 'react-native-safe-area-context';
import { useTokens } from '../TofyProvider/context.ts';

/** SafeAreaScreen bıraktığı payı içeridekine sıfır gösterir. Pencerenin gerçek payı burada kalır. */
export const WindowInsetsContext = createContext<EdgeInsets | null>(null);

/** Kendi penceresinde açılan katmanın payı: hangi ekranın içinden açılırsa açılsın çentik ve alt çubuk aynı yerdedir. */
export function useWindowInsets(): EdgeInsets | null {
  const insets = use(SafeAreaInsetsContext);
  return use(WindowInsetsContext) ?? insets;
}

/** SafeAreaScreen'in bıraktığı kenar boşluğu. `bottom` güvenli payı da içerir; `safe` yalnızca o paydır. */
export interface ScreenRoom {
  side: number;
  bottom: number;
  safe: number;
}

export const ScreenContext = createContext<ScreenRoom | null>(null);

/** Kayan ekran, sonradan gelen bir parçayı görünür yere kaydırır. Kaymayan ekranda yoktur. */
export const RevealContext = createContext<((part: HostInstance | null) => void) | null>(null);

/**
 * Ekranın içinde kendi kayan kutu ekranın kenarına kadar uzanır: içerik kenar boşluğunda kesilmez, kaydırma çubuğu kenarda durur.
 * `outer` kayan kutunun dışına, `inner` içeriğine verilir. Ekranın dışında yalnızca odak halkasına yer açar.
 * `covered`: altta sabit bir parça var. Kutu ekranın payının üstüne uzandığı için `safe` o parçaya geri verilir, içerik onu ikinci kez bırakmaz.
 */
export function useScroller(covered = false): { outer: ViewStyle; inner: ViewStyle; safe: number } {
  const { room } = useTokens().safeAreaScreen;
  const { side, bottom, safe } = use(ScreenContext) ?? { side: room, bottom: room, safe: 0 };
  return {
    outer: { flex: 1, marginTop: -room, marginHorizontal: -side, marginBottom: -bottom },
    inner: { flexGrow: 1, paddingTop: room, paddingHorizontal: side, paddingBottom: covered ? bottom - safe : bottom },
    safe,
  };
}
