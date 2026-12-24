import { createContext, use } from 'react';
import { useTokens } from '../TofyProvider/context.ts';

/** Kabın yazı rengi. Web'de bunu CSS mirası yapar: butonun, pasif kartın ve koyu yüzeyin içi kendi rengini alır. */
export const InkContext = createContext<string | null>(null);

/** Bir `Text` ya da `Heading` içinde miyiz? Yazının dışında duran bağlantı yazı boyunu kimseden alamaz, tek başına durur. */
export const InTextContext = createContext(false);

export function useInk(): string {
  const ink = use(InkContext);
  const tokens = useTokens();
  return ink ?? tokens.text.default;
}
