import { createContext, use, useCallback, useMemo, useState, type ReactNode, type Ref } from 'react';
import { useWindowDimensions, View, type HostInstance, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import { breakpointNames, type BreakpointName } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { useTextScale } from './text-scale.ts';

type Reached = readonly BreakpointName[];
const ContainerContext = createContext<Reached | null>(null);
/**
 * En yakın dizi yan yana mı? `Stack grow` tabanını buna göre seçer. `cell`: parça, içinde durduğu ızgara gözünü doldurur.
 * `fill`: parçalar satırı paylaşır, sığmayan alt satırı tek başına doldurur. `aligned`: alt alta, ama yatay yerini kap verir (`align="center"`).
 * Yeni bir kap alt alta başlar.
 */
export const RowContext = createContext<boolean | 'cell' | 'fill' | 'aligned'>(false);

/** Ekranı boydan boya dolduran içeriğin iki yanındaki pay. Yana kayan sıra oraya uzanır, kart ekranın kenarında kesilir. Yeni bir kabın içinde yoktur. */
export const SideContext = createContext(0);

/**
 * Dizideki parça daralabilir ve yazısı alt satıra iner. Native'de bu kendiliğinden olmaz. Parçanın kendi genişlik sınırı
 * varsa bundan sonra yazılır. `last`: butondur, yan yana yer dar gelince en son o daralır ve yazısı tek satırda kalır.
 */
export function useRowItem(last = false): ViewStyle | undefined {
  const row = use(RowContext);
  return row === 'cell' ? cellItem : row === 'fill' ? fillItem : row === 'aligned' ? alignedItem : row ? (last ? lastItem : rowItem) : undefined;
}

/**
 * Genişliği yazısı kadar olan parça: web'deki `inline-size: fit-content`. Yoga bu değeri okur ama uygulamaz;
 * alt alta dizide parçayı iki kenara gerer. Hizayı kap vermiyorsa parça başta durur. `last` için bkz. `useRowItem`.
 */
export function useFitItem(last = true): ViewStyle | undefined {
  const row = use(RowContext);
  return row === false ? startItem : row === 'fill' ? fillItem : row === 'aligned' ? undefined : last ? lastItem : rowItem;
}
const startItem: ViewStyle = { alignSelf: 'flex-start' };

/**
 * Genişliği içindekinden gelmeyen parça: yazılan kutu, liste, tablo, çubuk. Hizalı dizide kabı doldurur, yan yana dizide
 * kalan yeri alır. Tabanı bellidir, sarmalı dizide sığmayınca alta iner. Web'deki `.ds-wide`.
 */
export function useWideItem(): ViewStyle | undefined {
  const row = use(RowContext);
  const item = useRowItem();
  const { stack, type } = useTokens();
  const basis = stack.basis * useTextScale(type.body.fontSize);
  const rest = useMemo(() => ({ ...rowItem, flexGrow: 1, width: basis }), [basis]);
  return row === 'aligned' ? wideItem : row === true ? rest : item;
}
const wideItem: ViewStyle = { alignSelf: 'stretch' };

/**
 * Genişliğini içindekinden almayan kap: kart, yüzey, duyuru, liste. Web'de `contain-intrinsic-inline-size` ona bir taban verir;
 * burada da yan yana ve hizalı dizide yazısı kadar değil tabanı kadar yer ister. Yer dar gelirse küçülür.
 */
export function useBasisItem(basis: number): StyleProp<ViewStyle> {
  const row = use(RowContext);
  const item = useRowItem();
  return row === true || row === 'aligned' ? [{ width: basis, maxWidth: '100%' }, item] : item;
}

/**
 * En çok `most` kadar geniş, dar kapta kabı kadar. `width: '100%'` ile sayı olan `maxWidth` alt alta dizide birlikte yazılmaz:
 * kabın eni içindekinden geliyorsa Yoga parçayı kaba göre değil o sayıya göre ölçer ve parça ekrandan taşar.
 */
export function useUpTo(most: number): ViewStyle {
  const row = use(RowContext);
  const item = useRowItem();
  // Satırda ve ızgara gözünde pay kaptan gelir, sayı orada tavandır.
  return row === false || row === 'aligned' ? { width: most, maxWidth: '100%' } : { ...item, width: '100%', maxWidth: most };
}

/**
 * Satırda kalan yeri alan yazı: web'deki `flex: 1`. Burada tabanı 0 olamaz: Yoga yazıyı satırın genişliğine saymaz,
 * yazısı kadar duran kapta ona yer kalmaz ve harfler alt alta iner.
 */
export const restOfRow: ViewStyle = { flexGrow: 1, flexShrink: 1, minWidth: 0 };

/**
 * Satırda eşit pay: web'deki `flex: 1 1 0`. Taban `flexBasis: 0` ya da `flex: 1` ile yazılmaz. React Native ilk düzenden
 * sonra değişen `flexBasis` değerini okumaz: ekran dönüp dizi yan yana gelince eski boy yeni en sayılır.
 */
export const equalPart: ViewStyle = { flexGrow: 1, flexShrink: 1, width: '0%' };

/**
 * Yer dar gelince önce yazı ve kap daralır, en son buton: web'deki `flex-shrink` oranı. Oran büyüktür: butona düşen pay
 * pikselin kırıntısı olsa bile tek satırlık yazı bölünürdü.
 */
const rowItem: ViewStyle = { flexShrink: 99999, minWidth: 0 };
const lastItem: ViewStyle = { flexShrink: 1, minWidth: 0 };
/** Yanındaki yazıdan da önce daralan parça: kod bölünmesin diye cümle alt satıra iner. */
export const firstItem: ViewStyle = { flexShrink: 99999 ** 2 };
// Yoga hizalı dizideki satırı ancak bu sınır varsa daraltır; olmasa uzun yazı kaptan taşar.
const alignedItem: ViewStyle = { maxWidth: '100%' };
const cellItem: ViewStyle = { flex: 1, minWidth: 0 };
const fillItem: ViewStyle = { flexGrow: 1, flexShrink: 1 };

function useReached(width: number): Reached {
  const { breakpoint } = useTokens();
  const key = breakpointNames.filter((name) => width >= breakpoint[name]).join(' ');
  return useMemo(() => (key ? (key.split(' ') as BreakpointName[]) : []), [key]);
}

/**
 * Kabın genişliğini ölçer. Ölçülene kadar üstteki kabın değeri geçerlidir, ekran bir kare bile yanlış boyda durmaz.
 * `sides`: ölçülen `View`'un iki yandaki payı ve kenarı, toplam. Web'de `@container` iç genişliğe bakar; verilmezse düzen
 * iki platformda ayrı genişlikte kırılır.
 */
export function useContainer(sides = 0) {
  const outer = use(ContainerContext);
  const window = useWindowDimensions();
  const [width, setWidth] = useState<number | null>(null);
  const own = useReached(width ?? window.width);
  // Daha yerleşmemiş ya da gizli kabın eni sıfır gelir: o bir kırılım değildir, son bilinen en geçerli kalır.
  const onLayout = useCallback(({ nativeEvent: { layout } }: LayoutChangeEvent) => layout.width > 0 && setWidth(Math.round(layout.width - sides)), [sides]);
  return { reached: width === null && outer ? outer : own, width, onLayout };
}

/**
 * En yakın kap bu genişliğe ulaştı mı? Web'deki `@container (min-width: …)`. Ekranda da kullanılır: altta NavigationBar mı, yanda SideNavigation mı.
 * `height` verilirse ekranın boyuna bakar: yatay telefonda büyük çizim küçülür ya da yana geçer.
 */
export function useAtLeast(name: BreakpointName | undefined, side: 'width' | 'height' = 'width'): boolean {
  const reached = use(ContainerContext);
  const window = useWindowDimensions();
  const { breakpoint } = useTokens();
  if (!name) return false;
  if (side === 'height') return window.height >= breakpoint[name];
  return reached ? reached.includes(name) : window.width >= breakpoint[name];
}

/** Yatay telefon: kap geniş, ekran kısa. Tam ekran çizim cümlenin yanına geçer, buton ilk ekranda kalır. */
export function useShort(): boolean {
  const { height } = useWindowDimensions();
  const { breakpoint } = useTokens();
  return useAtLeast('sm') && height <= breakpoint.sm;
}

export interface ContainerProviderProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** `style` içindeki iki yan pay, toplam: bkz. `useContainer`. */
  sides?: number;
  ref?: Ref<HostInstance> | undefined;
}

/** İçindeki başlık ve düzen kırılımı bu kabın genişliğine bakar: Card, Surface, Dialog, uygulamanın kökü. */
export function ContainerProvider({ children, style, sides, ref }: ContainerProviderProps) {
  const { reached, onLayout } = useContainer(sides);
  return (
    <View ref={ref} style={style} onLayout={onLayout}>
      <ContainerScope reached={reached}>{children}</ContainerScope>
    </View>
  );
}

/** Kendi `View`'unu çizen bileşen için: `const c = useContainer(); <View onLayout={c.onLayout}><ContainerScope reached={c.reached}>…`. */
export function ContainerScope({ reached, children }: { reached: Reached; children: ReactNode }) {
  return (
    <ContainerContext value={reached}>
      <SideContext value={0}>
        <RowContext value={false}>{children}</RowContext>
      </SideContext>
    </ContainerContext>
  );
}
