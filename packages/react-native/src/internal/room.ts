import { use, useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { RowContext } from './container.tsx';

/**
 * Dizinin tek satırda kullanabileceği yer; ölçülene kadar 0. Yazının eni dile, fonta ve yazı boyuna bağlıdır,
 * sığıp sığmadığını sabit bir kırılım bilemez. `onLayout`, diziyi saran `View`'a verilir.
 * Kabını doldurmayan dizi sıkışık görünüşe geçince kutusu da küçülür: orada pencere değişene kadar en geniş ölçü geçerlidir.
 */
export function useRoom() {
  const { width: screen } = useWindowDimensions();
  const fills = use(RowContext) === false;
  const [seen, setSeen] = useState({ screen, width: 0 });
  return {
    room: seen.screen === screen || fills ? seen.width : 0,
    onLayout: ({ nativeEvent }: LayoutChangeEvent) => {
      const { width } = nativeEvent.layout;
      setSeen((held) => (held.screen === screen && (held.width === width || (!fills && held.width > width)) ? held : { screen, width }));
    },
  };
}
