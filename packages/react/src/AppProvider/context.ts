import { createContext, use, useMemo } from 'react';
import type { CreateAudio, CreateSpeech, HapticName, SoundName, AppProviderProps } from '@ds/core';
import { canPlayEffect } from '@ds/core';

/** Bir kapsamda geçerli olan ayarlar. Her sağlayıcı ve her marka yüzeyi yalnızca verdiği değeri değiştirir. */
export interface AppContextValue {
  theme: NonNullable<AppProviderProps['theme']>;
  contrast: NonNullable<AppProviderProps['contrast']>;
  audience: NonNullable<AppProviderProps['audience']>;
  motion: NonNullable<AppProviderProps['motion']>;
  onSound: ((name: SoundName) => void) | undefined;
  onHaptic: ((name: HapticName) => void) | undefined;
  createAudio: CreateAudio | undefined;
  createSpeech: CreateSpeech | undefined;
}

/** Sağlayıcı yokken geçerli olan değerler; `tokens.css` içindeki `:root` ile aynıdır. */
export const fallback: AppContextValue = {
  theme: 'light',
  contrast: 'normal',
  audience: 'child',
  motion: 'auto',
  onSound: undefined,
  onHaptic: undefined,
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

/** Ses ve titreşim isteği. Uygulama işlev vermediyse ya da kelime çalıyorsa hiçbir şey olmaz. */
export function useEffects() {
  const { onSound, onHaptic } = useApp();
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
