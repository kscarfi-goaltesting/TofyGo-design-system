/** Marka klasöründeki hareketler: karakterin on altısı, ardından amblemin üçü. Liste `character.json` ve `emblem.json` içindedir. */
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { type MotionEntry, readBrand, root } from '../../../../packages/brand/build/read.ts';
import type { Motion } from './ir.ts';
import { pawFill, pawLoading, stampPress } from './paw.ts';
import { buildTofy } from './tofy.ts';

export const brand = readBrand('tofygo');
/** Marka deposu: TOFYGO_BRAND ya da yan klasör. Yalnızca okunur, her makinede bulunmaz. */
export const kit = resolve(process.env['TOFYGO_BRAND'] ?? join(root, '../tofygo-branding-website'));

export interface Entry extends MotionEntry {
  name: string;
  folder: 'character' | 'emblem';
}

const entriesOf = (folder: Entry['folder'], motions: Record<string, MotionEntry>): Entry[] => Object.entries(motions).map(([name, entry]) => ({ name, folder, ...entry }));
export const motions = [...entriesOf('character', brand.character!.motions), ...entriesOf('emblem', brand.emblem!.motions!)];

/** Komutta adı verilenler. Ad verilmezse hepsi. */
export const pick = (names: string[]): Entry[] => {
  for (const name of names) if (!motions.some((m) => m.name === name)) throw new Error(`"${name}" diye bir hareket yok. Olanlar: ${motions.map((m) => m.name).join(', ')}.`);
  return motions.filter(({ name }) => names.length === 0 || names.includes(name));
};

/** Paketin verdiği ad → pati izinin çizimi. Markanın kendi adı (`paw-fill`) dosyanın içinde kalır. */
const paws: Record<string, () => Motion> = { 'emblem-fill': pawFill, 'emblem-loading': pawLoading, 'stamp-press': stampPress };

/** Hareketin çizimi: Tofy'ninki markanın iskeletinden, pati izininki buradan. */
export const build = ({ name, file }: Entry): Motion => (file ? buildTofy(name, file) : paws[name]!());

/** Çizimden okunan ölçüler. JSON'a üretici yazar. */
export const measuresOf = ({ fps, frames, loop, still }: Motion): Pick<MotionEntry, 'duration' | 'loop' | 'fps' | 'frames' | 'stillFrame'> => ({ duration: Math.round((frames * 1000) / fps), loop, fps, frames, stillFrame: still });

/** Marka klasöründeki dosyanın metni. */
export const textOf = ({ folder, name }: Entry, kind: 'lottie' | 'svg' | 'still'): string => readFileSync(brand.path(folder, kind, `${name}.${kind === 'lottie' ? 'json' : 'svg'}`), 'utf8');
