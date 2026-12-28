// Sunucunun bütün bilgisi tek dosyadadır: generated/data.json. Dosyayı `node scripts/ai.ts` yazar; sunucu depoyu okumaz.
import { readFileSync } from 'node:fs';

export type Platform = 'web' | 'native';
export const platformNames: Record<Platform, string> = { web: 'React', native: 'React Native' };
export const packages: Record<Platform, string> = { web: '@ds/react', native: '@ds/react-native' };

export interface PropInfo {
  name: string;
  type: string;
  required?: true;
  default?: string;
  text: string;
  /** Yalnızca yetişkin ekranında. */
  adult?: true;
  only?: Platform;
}
export interface TypeInfo {
  name: string;
  text: string;
  props: PropInfo[];
}
export interface ComponentInfo {
  name: string;
  /** İngilizce tek cümle ve arama kelimeleri: scripts/lib/ai-catalog.ts */
  text: string;
  words: string;
  group: string;
  platforms: Platform[];
  audience: ('child' | 'adult')[];
  sizes: string[];
  /** Bundan sonrası belgenin kendisidir (X.doc.ts), dili Türkçedir. */
  summary: string;
  when: string[];
  whenNot: { text: string; use?: string }[];
  rules: { do: string; dont: string; why: string }[];
  behavior: { topic: string; text: string }[];
  motion: { when: string; what: string; tokens: string[] }[];
  writing: { rules: string[]; examples: { audience: 'child' | 'adult'; good: string; bad: string }[] };
  accessibility: { keyboard: { keys: string; does: string }[]; says: string[]; notes?: string[] };
  related: string[];
  parts: TypeInfo[];
  types: TypeInfo[];
  /** Okuduğu token adları. */
  tokens: string[];
  /** `@ds/ui` yazan örnek; platforma göre paket adı konur. */
  example: string;
}
export interface TokenInfo {
  id: string;
  type: string;
  layer: 'semantic' | 'component';
  css?: string;
  js: string;
  /** İngilizce arama kelimeleri: ailesi ve adı. */
  words: string;
  /** Ne için olduğu, Türkçe. */
  text?: string;
  value: string | Record<string, string>;
}
export interface IconInfo {
  name: string;
  exportName: string;
  category: string;
  words: string;
  child: boolean;
  motion?: string;
}
export interface MotionInfo {
  name: string;
  duration: number;
  loop: boolean;
  moment?: string;
  alt: string;
  use: string;
  avoid: string;
}
export interface RecipeInfo {
  id: string;
  title: string;
  text: string;
  words: string;
  files: Record<string, string>;
}
export interface HookInfo {
  name: string;
  text: string;
  signature: string;
}
export interface GuideInfo {
  topic: string;
  title: string;
  words: string;
  body: string;
}
export interface ScreenInfo {
  name: string;
  summary: string;
  why: { topic: string; text: string }[];
  components: string[];
  code: string;
}
export interface Data {
  /** Paketlerin ortak sürümü. */
  version: string;
  /** Sistemin markası: sunucunun adı ve ilk cümlesi */
  brand: { id: string; name: string; about: string; character?: string };
  components: ComponentInfo[];
  hooks: HookInfo[];
  tokens: TokenInfo[];
  icons: IconInfo[];
  motions: MotionInfo[];
  recipes: RecipeInfo[];
  guides: GuideInfo[];
  screens: ScreenInfo[];
}

export const dataFile = new URL('../generated/data.json', import.meta.url);
export const readData = (): Data => JSON.parse(readFileSync(dataFile, 'utf8')) as Data;
