import { createContext, use, type RefObject } from 'react';
import type { HostInstance, ViewStyle } from 'react-native';
import type { CSSAnimationProperties } from 'react-native-reanimated';
import { SafeAreaInsetsContext, type EdgeInsets } from 'react-native-safe-area-context';
import { useTokens } from '../AppProvider/context.ts';
import type { Reveal } from './reveal.ts';

/** Saatin ve pilin rengi, altındaki zeminin temasına göre. */
export const statusBar = { light: 'dark-content', dark: 'light-content' } as const;

/** Payı veren kap (SafeAreaScreen, uygulamanın kendi kabı) onu içeridekine sıfır gösterir. Pencerenin gerçek payı burada kalır. */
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

/** Çubuktan taşan karakter: çubuğun üst kenarını ne kadar aştığı ve sağ kenarının pencerede durduğu yer. */
export interface Head {
  over: number;
  right: number;
}

/** Ekranın altındaki çubuğun yeri. Çubuğun içi ekranın içeriğiyle aynı iki kenarda başlar ve biter. */
export interface BarPlace {
  /** İçeriğin eni. Yoksa okunan genişlik geçerlidir. */
  width?: number;
  /** İki yandaki pay. */
  side: number;
  /** Karakterin başı çubuktan taşar: ekran içeriğin sonunda ona da bu kadar yer bırakır. Öteki çubuklar bunu istemez, sıfır verir. */
  leaveHeadroom?: (room: number) => void;
  /** Yerini tutan kapalı çubuğun boyu. Ekran bu yeri içeriğin sonunda bırakır: sığmayan içerik boş bir bandın üstünde kesilmez. */
  leaveRoom?: (height: number) => void;
  /** Çubuk açıldı ya da kapandı. Basılan şıkkın örtüldüğü buradan anlaşılır. */
  onOpen?: (head: Head | null) => void;
}

export const BarContext = createContext<BarPlace | null>(null);

/** Sayfa kayarken yerinde duran parçanın karşı hareketi. Menü sayfanın değil uygulamanındır: giden ekranda da varsa sayfa kayar, çubuk durur. */
export const SteadyContext = createContext<CSSAnimationProperties | undefined>(undefined);

/** Kayan ekran, sonradan gelen bir parçayı görünür yere kaydırır. Kaymayan ekranda yoktur. */
export const RevealContext = createContext<Reveal | null>(null);

/** Kayan ekranda son basılan parça. Alttan çubuk gelince ekran onu bütünüyle görünür tutar. */
export interface PressedPart {
  box: HostInstance | null;
  /** Parçanın işi bitmiştir. Ekran onun için kaymaz; çubuk onu örtüyorsa bu çağrılır, parça çekilir. */
  leave?: () => void;
}

export const PressedPartContext = createContext<RefObject<PressedPart | null> | null>(null);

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
