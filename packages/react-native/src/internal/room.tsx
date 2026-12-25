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
  const [seen, setSeen] = useState({ screen, width: 0 });
  const measure = ({ nativeEvent }: LayoutChangeEvent) => {
    const { width } = nativeEvent.layout;
    setSeen((held) => (held.screen === screen && (held.width === width || (!fills && held.width > width)) ? held : { screen, width }));
  };
  return {
    room: seen.screen === screen || fills ? seen.width : 0,
    probe: <View key={screen} onLayout={measure} style={PROBE} />,
  };
}
