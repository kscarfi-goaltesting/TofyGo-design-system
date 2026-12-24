import { use, useMemo, type ReactNode } from 'react';
import type { Tokens } from '@tofygo/tokens/native';
import { resolveTokens, TofyContext, TokensContext, useReducedMotion, useTofy, useTokens } from '../TofyProvider/context.ts';
import { useDevice } from '../TofyProvider/device.ts';
import { InkContext } from './ink.ts';

/**
 * Işıklı parça: koyu temada da açık temanın renklerini taşıyan kart. Web'de bunu `data-lit` yapar.
 * Kartın kendi token'ları buradan, içindekilerinki `Lit` sağlayıcısından gelir. Odak halkası kartın dışında çizilir: basılan kutu
 * (`PressBox`) sağlayıcının dışında durur, halkası çevrenin rengini alır.
 */
export function useLitTokens(on: boolean): Tokens {
  const outer = useTofy();
  const tokens = useTokens();
  const device = useDevice();
  const still = useReducedMotion();
  return on ? resolveTokens({ ...outer, theme: 'light' }, device, still) : tokens;
}

export interface LitProps {
  on: boolean;
  /** İşlev verilirse kapsamın token'larını alır: dizinin içinde kanca çağrılamaz. */
  children: ReactNode | ((tokens: Tokens) => ReactNode);
}

/** Ağacın biçimi `on` değişince de aynı kalır: içindekiler yeniden kurulmaz. */
export function Lit({ on, children }: LitProps) {
  const outer = useTofy();
  const ink = use(InkContext);
  const tokens = useLitTokens(on);
  const inner = useMemo(() => (on ? { ...outer, theme: 'light' as const } : outer), [outer, on]);
  return (
    <TofyContext value={inner}>
      <TokensContext value={tokens}>
        <InkContext value={on ? tokens.text.default : ink}>{typeof children === 'function' ? children(tokens) : children}</InkContext>
      </TokensContext>
    </TofyContext>
  );
}
