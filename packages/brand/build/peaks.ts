// Seslerin tepe değerleri: `brands/<ad>/sounds/peaks.json`. Ses sayfasındaki dalgalar bundan çizilir.
// Sesi çözmek tarayıcı ister, o iş `scripts/peaks.ts`te yapılır. Burada dosyanın biçimi ve tazeliği durur: onları sormak tarayıcısızdır.
import { readFileSync } from 'node:fs';
import { digest } from './drafts.ts';
import type { Brand, SoundEntry } from './read.ts';

export const peakFile = 'sounds/peaks.json';
/** Dalganın çizildiği çizginin uzunluğu, ms. Bütün sesler aynı çizgidedir; daha uzun süren sesin sonu çizilmez. */
export const waveSpan = 1600;
/** Çizgi boyunca kaç tepe durur. Dosyada her tepe bir harftir. */
export const waveSteps = 240;
/** En yüksek tepe. Harf 36 tabanında bir rakamdır. */
export const waveTop = 35;

/** `of`: tepelerin hangi sesten çıktığı. Ses değişince tutmaz. */
export type Peaks = Record<string, { of: string; peaks: string }>;
/** Sayfaya inen hâli: yalnızca çizimin istediği. */
export interface Waves { span: number; steps: number; top: number; peaks: Record<string, string> }

/** Sesin çizilen parçası, ms: nereden başlar, kaç tepe sürer. */
export const cutOf = ({ from = 0, audible }: Pick<SoundEntry, 'from' | 'audible'>) => ({ from, count: Math.ceil((Math.min(audible, waveSpan) / waveSpan) * waveSteps) });

/** Dosyanın içi, kazancı ve kesildiği yer değişirse dalga da değişir. Çeşitleri olan sesin ilki çizilir. */
export function markOf(brand: Brand, sound: SoundEntry): string {
  const bytes = readFileSync(brand.path('sounds', `${sound.files[0]}.m4a`));
  return digest(JSON.stringify([digest(bytes), sound.gain, cutOf(sound), waveSpan, waveSteps, waveTop])).slice(0, 16);
}

/** Kulak yüksekliği düz bir çizgi gibi duymaz: tepe 0,6 kuvvetiyle çizilir, kısık ses de okunur. */
export const packPeaks = (levels: readonly number[]): string => levels.map((level) => Math.round(Math.min(1, level) ** 0.6 * waveTop).toString(36)).join('');

export const readPeaks = (brand: Brand): Peaks => (brand.has(peakFile) ? (JSON.parse(readFileSync(brand.path(peakFile), 'utf8')) as Peaks) : {});
export const wavesOf = (brand: Brand): Waves => ({ span: waveSpan, steps: waveSteps, top: waveTop, peaks: Object.fromEntries(Object.entries(readPeaks(brand)).map(([name, { peaks }]) => [name, peaks])) });

const voiced = (brand: Brand) => Object.entries(brand.sounds ?? {}).filter(([, { files }]) => files.length > 0);
/** Dalgası olmayan ya da sesi değişmiş sesler. */
export const stalePeaks = (brand: Brand, known = readPeaks(brand)) => voiced(brand).filter(([name, sound]) => known[name]?.of !== markOf(brand, sound));

/** Dosyanın yazılacak hâli, her ses bir satırda. Sesi kalkmış dalga da kalkar. Sesi olmayan markada dosya yoktur. */
export function peaksText(brand: Brand, known: Peaks): string | undefined {
  const lines = voiced(brand).map(([name]) => `  ${JSON.stringify(name)}: ${JSON.stringify(known[name])}`);
  return lines.length ? `{\n${lines.join(',\n')}\n}\n` : undefined;
}
/** Dosya sesleriyle aynı mı? */
export const freshPeaks = (brand: Brand): boolean => !stalePeaks(brand).length && (brand.has(peakFile) ? readFileSync(brand.path(peakFile), 'utf8') : undefined) === peaksText(brand, readPeaks(brand));
