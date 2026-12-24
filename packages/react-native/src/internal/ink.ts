import { createContext, use } from 'react';
import { useTokens } from '../TofyProvider/context.ts';

/** Kabın yazı rengi. Web'de bunu CSS mirası yapar: butonun, pasif kartın ve koyu yüzeyin içi kendi rengini alır. */
export const InkContext = createContext<string | null>(null);

export function useInk(): string {
  const ink = use(InkContext);
  const tokens = useTokens();
  return ink ?? tokens.text.default;
}
