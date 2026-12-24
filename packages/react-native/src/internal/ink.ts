import { createContext, use } from 'react';
import type { TypeStyle } from '@tofygo/tokens/native';
import { useTokens } from '../TofyProvider/context.ts';

/** Kabın yazı rengi. Web'de bunu CSS mirası yapar: butonun, pasif kartın ve koyu yüzeyin içi kendi rengini alır. */
export const InkContext = createContext<string | null>(null);

/** Çevredeki `Text` ya da `Heading` hangi yazıyla çiziliyor? Dışarıdaysak `null`: orada duran bağlantı yazı boyunu kimseden alamaz, tek başına durur. */
export const InTextContext = createContext<TypeStyle | null>(null);

export function useInk(): string {
  const ink = use(InkContext);
  const tokens = useTokens();
  return ink ?? tokens.text.default;
}
