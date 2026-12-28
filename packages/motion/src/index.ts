import type { CharacterMotion } from '@ds/brand/names';
import * as files from '../generated/files.js';
import type { EmblemMotion } from './types.ts';

export * from './shared.ts';

type Loader<T> = () => Promise<{ readonly default: T }>;

const take = async <T>(loaders: unknown, name: string): Promise<T> => {
  const load = (loaders as Readonly<Record<string, Loader<T>>>)[name];
  if (!load) throw new Error(`"${name}" bu markada yok.`);
  return (await load()).default;
};

/** Hareketin Lottie verisi. Her hareket ayrı parçadır; istenmeden hiçbiri inmez. */
export const loadCharacterMotion = (name: CharacterMotion): Promise<object> => take(files.characterFiles, name);

/** En anlamlı karenin SVG metni. Hareket gelene kadar ve azaltılmış harekette bu çizilir. */
export const loadCharacterStill = (name: CharacterMotion): Promise<string> => take(files.stillFiles, name);

/** Amblemin hareketi: dolma, bekleme, damganın basılması. */
export const loadEmblemMotion = (name: EmblemMotion): Promise<object> => take(files.emblemFiles, name);
