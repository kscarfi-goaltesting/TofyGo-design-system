import { createContext, use, useMemo } from 'react';
import type { CreateAudio, CreateSpeech, HapticName, SoundName, TofyProviderProps } from '@tofygo/core';
import { canPlayEffect } from '@tofygo/core';

/** Bir kapsamda geçerli olan ayarlar. Her sağlayıcı ve her marka yüzeyi yalnızca verdiği değeri değiştirir. */
export interface TofyContextValue {
  theme: NonNullable<TofyProviderProps['theme']>;
  contrast: NonNullable<TofyProviderProps['contrast']>;
  audience: NonNullable<TofyProviderProps['audience']>;
  motion: NonNullable<TofyProviderProps['motion']>;
  onSound: ((name: SoundName) => void) | undefined;
  onHaptic: ((name: HapticName) => void) | undefined;
  createAudio: CreateAudio | undefined;
  createSpeech: CreateSpeech | undefined;
}

/** Sağlayıcı yokken geçerli olan değerler; `tokens.css` içindeki `:root` ile aynıdır. */
export const fallback: TofyContextValue = {
  theme: 'light',
  contrast: 'normal',
  audience: 'child',
  motion: 'auto',
  onSound: undefined,
  onHaptic: undefined,
  createAudio: undefined,
  createSpeech: undefined,
};

export const TofyContext = createContext<TofyContextValue | null>(null);

export const useTofy = (): TofyContextValue => use(TofyContext) ?? fallback;

/** Kapsamın `data-` öznitelikleri. Gövdeye çizilen katman tetikleyicinin temasını bununla taşır. */
export function useScope() {
  const { theme, contrast, audience, motion } = useTofy();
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

/** Ses ve titreşim isteği. Uygulama işlev vermediyse ya da kelime çalıyorsa hiçbir şey olmaz. */
export function useEffects() {
  const { onSound, onHaptic } = useTofy();
  return useMemo(
    () => ({
      sound: (name: SoundName) => {
        if (onSound && canPlayEffect(true)) onSound(name);
      },
      haptic: (name: HapticName) => onHaptic?.(name),
    }),
    [onSound, onHaptic],
  );
}
