import { getAnimatedStyle } from 'react-native-reanimated';
import type { TestInstance } from 'test-renderer';

/** Öğeyi taşıyan kutu dikeyde kaç px kaymış? Bulunamazsa `null`. */
export function pulledBy(item: TestInstance): number | null {
  for (let node: TestInstance | null = item; node; node = node.parent) {
    // Tip kaynağı `void` der ama işlev stili döndürür.
    const { transform = [] } = (getAnimatedStyle as unknown as (node: TestInstance) => { transform?: { translateY?: number }[] })(node);
    const move = transform.find(({ translateY }) => translateY !== undefined);
    if (move) return move.translateY!;
  }
  return null;
}
