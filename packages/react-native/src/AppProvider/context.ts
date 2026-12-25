import { createContext, use } from 'react';
import type { AppProviderProps, CreateAudio, CreateSpeech, CreateVideo } from '@ds/core';
import { getTokens, reduceMotion, type Tokens } from '@ds/tokens/native';
import type { DeviceSettings } from './device.ts';

/** Bir kapsamda geçerli olan ayarlar. Her sağlayıcı ve her marka yüzeyi yalnızca verdiği değeri değiştirir. */
export interface AppContextValue {
  theme: NonNullable<AppProviderProps['theme']>;
  contrast: NonNullable<AppProviderProps['contrast']>;
  audience: NonNullable<AppProviderProps['audience']>;
  motion: NonNullable<AppProviderProps['motion']>;
  createAudio: CreateAudio | undefined;
  createVideo: CreateVideo | undefined;
  createSpeech: CreateSpeech | undefined;
}

export const fallback: AppContextValue = {
  theme: 'light',
  contrast: 'normal',
  audience: 'child',
  motion: 'auto',
  createAudio: undefined,
  createVideo: undefined,
  createSpeech: undefined,
};

export const AppContext = createContext<AppContextValue | null>(null);
/** Kapsamın çözülmüş token'ları. Web'de bunu CSS değişkenleri yapar. */
export const TokensContext = createContext<Tokens>(getTokens());
export const ReducedMotionContext = createContext(false);

export const useApp = (): AppContextValue => use(AppContext) ?? fallback;
/** En yakın kapsamın token'ları: `const t = useTokens(); t.text.default`. */
export const useTokens = (): Tokens => use(TokensContext);
/** Cihazın ya da uygulamanın hareket azaltma isteği. */
export const useReducedMotion = (): boolean => use(ReducedMotionContext);

const reduced = new WeakMap<Tokens, Tokens>();

/** Ayarlardan token nesnesi. Aynı ayarlar hep aynı nesneyi verir; stiller yeniden hesaplanmaz. */
export function resolveTokens({ theme, contrast, audience }: Pick<AppContextValue, 'theme' | 'contrast' | 'audience'>, device: DeviceSettings, still: boolean): Tokens {
  const tokens = getTokens({ theme: theme === 'auto' ? device.theme : theme, contrast: contrast === 'auto' ? device.contrast : contrast, audience });
  if (!still) return tokens;
  const known = reduced.get(tokens) ?? reduceMotion(tokens);
  reduced.set(tokens, known);
  return known;
}
