import { createContext, use, useMemo } from 'react';
import { canPlayEffect, type CreateAudio, type CreateSpeech, type CreateVideo, type HapticName, type SoundName, type TofyProviderProps } from '@tofygo/core';
import { getTokens, reduceMotion, type Tokens } from '@tofygo/tokens/native';
import type { DeviceSettings } from './device.ts';

/** Bir kapsamda geçerli olan ayarlar. Her sağlayıcı ve her marka yüzeyi yalnızca verdiği değeri değiştirir. */
export interface TofyContextValue {
  theme: NonNullable<TofyProviderProps['theme']>;
  contrast: NonNullable<TofyProviderProps['contrast']>;
  audience: NonNullable<TofyProviderProps['audience']>;
  motion: NonNullable<TofyProviderProps['motion']>;
  onSound: ((name: SoundName) => void) | undefined;
  onHaptic: ((name: HapticName) => void) | undefined;
  createAudio: CreateAudio | undefined;
  createVideo: CreateVideo | undefined;
  createSpeech: CreateSpeech | undefined;
}

export const fallback: TofyContextValue = {
  theme: 'light',
  contrast: 'normal',
  audience: 'child',
  motion: 'auto',
  onSound: undefined,
  onHaptic: undefined,
  createAudio: undefined,
  createVideo: undefined,
  createSpeech: undefined,
};

export const TofyContext = createContext<TofyContextValue | null>(null);
/** Kapsamın çözülmüş token'ları. Web'de bunu CSS değişkenleri yapar. */
export const TokensContext = createContext<Tokens>(getTokens());
export const ReducedMotionContext = createContext(false);

export const useTofy = (): TofyContextValue => use(TofyContext) ?? fallback;
/** En yakın kapsamın token'ları: `const t = useTokens(); t.text.default`. */
export const useTokens = (): Tokens => use(TokensContext);
/** Cihazın ya da uygulamanın hareket azaltma isteği. */
export const useReducedMotion = (): boolean => use(ReducedMotionContext);

const reduced = new WeakMap<Tokens, Tokens>();

/** Ayarlardan token nesnesi. Aynı ayarlar hep aynı nesneyi verir; stiller yeniden hesaplanmaz. */
export function resolveTokens({ theme, contrast, audience }: Pick<TofyContextValue, 'theme' | 'contrast' | 'audience'>, device: DeviceSettings, still: boolean): Tokens {
  const tokens = getTokens({ theme: theme === 'auto' ? device.theme : theme, contrast: contrast === 'auto' ? device.contrast : contrast, audience });
  if (!still) return tokens;
  const known = reduced.get(tokens) ?? reduceMotion(tokens);
  reduced.set(tokens, known);
  return known;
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
