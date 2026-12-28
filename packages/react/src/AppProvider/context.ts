import { createContext, use, useMemo } from 'react';
import type { AppProviderProps, CreateAudio, CreateSpeech } from '@ds/core';

/** Bir kapsamda geçerli olan ayarlar. Her sağlayıcı ve her marka yüzeyi yalnızca verdiği değeri değiştirir. */
export interface AppContextValue {
  theme: NonNullable<AppProviderProps['theme']>;
  contrast: NonNullable<AppProviderProps['contrast']>;
  audience: NonNullable<AppProviderProps['audience']>;
  motion: NonNullable<AppProviderProps['motion']>;
  createAudio: CreateAudio | undefined;
  createSpeech: CreateSpeech | undefined;
}

/** Sağlayıcı yokken geçerli olan değerler; `tokens.css` içindeki `:root` ile aynıdır. */
export const fallback: AppContextValue = {
  theme: 'light',
  contrast: 'normal',
  audience: 'child',
  motion: 'auto',
  createAudio: undefined,
  createSpeech: undefined,
};

export const AppContext = createContext<AppContextValue | null>(null);

export const useApp = (): AppContextValue => use(AppContext) ?? fallback;

/** Kapsamın `data-` öznitelikleri. Gövdeye çizilen katman tetikleyicinin temasını bununla taşır. */
export function useScope() {
  const { theme, contrast, audience, motion } = useApp();
  return useMemo(
    () => ({
      'data-theme': theme,
      'data-contrast': contrast,
      'data-audience': audience,
      'data-motion': motion === 'reduce' ? 'reduce' : undefined,
    }),
    [theme, contrast, audience, motion],
  );
}
