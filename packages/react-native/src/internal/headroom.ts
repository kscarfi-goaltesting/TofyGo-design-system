import { useWindowDimensions } from 'react-native';
import { useTokens } from '../AppProvider/context.ts';

/** Son şıkla alttaki çubuğun arasında karakterin başına kalan yer. Uzun ekranda karakter daha çok görünür, yeri de büyür. */
export function useHeadroom(): number {
  const { headroom, headroomShare } = useTokens().feedbackBar.character;
  return Math.min(headroom.most, Math.max(headroom.least, (useWindowDimensions().height - headroom.from) * headroomShare));
}
