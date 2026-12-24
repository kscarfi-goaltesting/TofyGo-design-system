import { useState } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

/** Kayan kutunun hangi ucunda devamı var? `view`, `ScrollView`'a verilir. */
export function useEdges(vertical: boolean) {
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState(0);
  const [whole, setWhole] = useState(0);
  const before = at > 1;
  const after = seen > 0 && at + seen < whole - 1;
  return {
    before,
    after,
    scrolls: before || after,
    /** Görünen yerin uzunluğu. */
    seen,
    view: {
      scrollEventThrottle: 32,
      onScroll: ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => setAt(Math.round(vertical ? nativeEvent.contentOffset.y : nativeEvent.contentOffset.x)),
      onLayout: ({ nativeEvent }: LayoutChangeEvent) => setSeen(vertical ? nativeEvent.layout.height : nativeEvent.layout.width),
      onContentSizeChange: (width: number, height: number) => setWhole(vertical ? height : width),
    },
  };
}
