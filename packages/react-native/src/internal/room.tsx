import { use, useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type LayoutChangeEvent, type ViewStyle } from 'react-native';
import { RowContext } from './container.tsx';

/** Görünmeyen ölçü kutusu: içinde durduğu kutuyu kaplar, dokunuşu almaz. */
export const PROBE: ViewStyle = { ...StyleSheet.absoluteFill, pointerEvents: 'none' };

/**
 * Dizinin tek satırda kullanabileceği yer; ölçülene kadar 0. Yazının eni dile, fonta ve yazı boyuna bağlıdır,
 * sığıp sığmadığını sabit bir kırılım bilemez. Yeri `probe` ölçer: diziyi saran, payı ve kenarı olmayan `View`'un içine konur.
 * Pencerenin eni değişince yeniden doğar. Eni aynı kalan kutu yeni ölçü bildirmez, dizi eski kararında takılırdı.
 * Kabını doldurmayan dizi sıkışık görünüşe geçince kutusu da küçülür: orada pencere değişene kadar en geniş ölçü geçerlidir.
 */
export function useRoom() {
  const { width: screen } = useWindowDimensions();
  const fills = use(RowContext) === false;
  const [seen, setSeen] = useState({ screen, width: 0, now: 0 });
  const measure = ({ nativeEvent }: LayoutChangeEvent) => {
    const now = nativeEvent.layout.width;
    setSeen((held) => {
      const width = fills || held.screen !== screen ? now : Math.max(now, held.width);
      return held.screen === screen && held.width === width && held.now === now ? held : { screen, width, now };
    });
  };
  return {
    room: seen.screen === screen || fills ? seen.width : 0,
    /** Kutunun son bildirdiği en. `room` ondan geniş olabilir. */
    now: seen.now,
    probe: <View key={screen} onLayout={measure} style={PROBE} />,
  };
}

interface Held {
  width: number;
  /** Ölçüldüğü anda dizinin eni. İki ölçü aynı düzenden gelir, bu bir sonraki çizimde yazılır. */
  within?: number;
  /** Ölçen kutunun sırası. */
  round: number;
}

/**
 * Dizideki parçaların doğal enleri, ada göre: ad yazıyı, boyu ve yazı ölçeğini içerir. Dizi bir an dar durmuşken alınan ölçü kesilmiş olabilir
 * (sayfa açılırken, telefon dönerken). Satırı dolduran ölçüye bu yüzden güvenilmez: dizi genişleyince parça yeniden doğar ve yeniden ölçülür.
 * `now`: `useRoom`'un son ölçüsü. `around`: satırda ölçülen kutunun çevresinde kalan pay.
 */
export function useNaturalWidths(now: number) {
  const [held, setHeld] = useState<Readonly<Record<string, Held>>>({});
  const fresh = Object.entries(held).filter(([, each]) => each.within === undefined);
  if (now > 0 && fresh.length > 0) setHeld({ ...held, ...Object.fromEntries(fresh.map(([name, each]) => [name, { ...each, within: now }])) });
  /** Ölçülmediyse ya da ölçüsüne güvenilmiyorsa `undefined`. */
  const of = (name: string, around = 0): number | undefined => {
    const own = held[name];
    if (own === undefined) return undefined;
    const within = own.within ?? now;
    return within >= now || own.width + around < within - 1 ? own.width : undefined; // token-dışı: yuvarlama payı
  };
  return {
    of,
    /** Ölçülen kutuya verilir. `key` değişince kutu yeniden doğar: eni aynı kalsa bile ölçüsü gelir. */
    measure: (name: string, around = 0) => {
      const round = of(name, around) === undefined ? now : held[name]!.round;
      return {
        key: `${name}|${round}`,
        onLayout: ({ nativeEvent }: LayoutChangeEvent) => {
          const { width } = nativeEvent.layout;
          // Aynı kutunun sonraki ölçüsü sayılmaz: daralan parçada alt satıra inen yazının eni doğal eni değildir.
          setHeld((known) => (known[name]?.round === round ? known : { ...known, [name]: { width, round } }));
        },
      };
    },
  };
}
