import type { CharacterMotion, SoundName } from '@ds/brand/names';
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

const variants = files.soundFiles as Readonly<Record<SoundName, readonly Loader<string>[]>>;
const turn: Partial<Record<SoundName, number>> = {};

/**
 * Sesin adresi. Birden fazla çeşidi olan ses her istekte sıradakini verir: yirmi soruda kulak yorulmaz.
 * Marka bu anı sessiz bıraktıysa `undefined` döner.
 */
export const loadSound = async (name: SoundName): Promise<string | undefined> => {
  const list = variants[name];
  if (!list.length) return undefined;
  const at = turn[name] ?? 0;
  turn[name] = (at + 1) % list.length;
  return (await list[at]!()).default;
};
