import type { MomentName } from '@ds/core';
import * as own from '../generated/index.js';

/** Anın sesi. Dosyası birden çoksa sırayla çalar. */
export interface Sound {
  files: readonly string[];
  /** Son duyulan nokta, ms. Dosya bundan sonra yalnızca söner. */
  ends: number;
  /** İlk vuruşu, ms. Yazılmayan ses vuruşla başlar. */
  first?: number;
  /** Markanın kısma payı. Yoksa dosya olduğu gibi çalar. */
  gain?: number;
}
/** Bir vuruş: anın başından kaç ms sonra, nasıl. Tarayıcıda süre (ms), telefonda hazır stilin adı. */
export type Beat<How> = readonly [at: number, how: How];
/** His adı → vuruşları. */
export type Feels<How> = Readonly<Record<string, readonly Beat<How>[]>>;

/** Dosyası anın adını taşıyan sesin üretilen satırında `files` yazmaz. */
export const sounds = /* @__PURE__ */ Object.fromEntries(Object.entries(own.sounds as Record<string, Sound>).map(([name, sound]) => [name, { ...sound, files: sound.files ?? [name] }])) as Readonly<Partial<Record<MomentName, Sound>>>;
/** Sesin vuruşları, ms. Yalnızca kayıtçı okur. */
export const soundBeats = own.beats as Readonly<Partial<Record<MomentName, readonly number[]>>>;
export const feelOf = own.feelOf as Readonly<Partial<Record<MomentName, string>>>;
export const web = own.web as Feels<number>;
export const ios = own.ios as Feels<string>;
export const android = own.android as Feels<string>;
