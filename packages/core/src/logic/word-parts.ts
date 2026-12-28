import { useEffect, useState } from 'react';
import type { SharedAudio } from '../components/shared.ts';
import { systemClock, type Clock } from './clock.ts';

/** Kelime bu kadar parçaya ayrılınca parçaların iç boşluğu daralır: önce boşluk küçülür, sonra harf. */
export const tightParts = 5;

/**
 * Her parçanın kayıtta bittiği saniye. `seconds` her parçanın kendi süresidir. Verilmediyse ya da sayısı tutmuyorsa kayıt harf sayısına
 * bölünür: uzun hece uzun sürer.
 */
export function partEnds(parts: readonly string[], duration: number, seconds?: readonly number[]): number[] {
  const letters = parts.map((part) => [...part].length);
  const timed = seconds?.length === parts.length ? seconds : undefined;
  const total = letters.reduce((sum, count) => sum + count, 0);
  let end = 0;
  return letters.map((count, index) => (end += timed ? timed[index]! : (duration * count) / total));
}

/** Kaydın bu saniyesinde söylenen parçanın sırası. Kaydın sonundaki sessizlik son parçanındır. */
export function partAt(ends: readonly number[], position: number): number {
  const at = ends.findIndex((end) => position < end);
  return at === -1 ? ends.length - 1 : at;
}

/**
 * Şu an duyulan parçanın sırası; ses çalmıyorsa `null`. Sonuç `WordCard`'a `spokenPart` olarak verilir.
 *
 *   const sample = useAudio(word.audio);
 *   const spokenPart = useSpokenPart(sample, word.parts);
 *
 * Çalıcı yerini saniyede birkaç kez söyler, parça iki haber arasında da değişir: sıradaki sınıra kalan süreyi saat bekler.
 */
export function useSpokenPart(audio: SharedAudio, parts: readonly string[] | undefined, seconds?: readonly number[], clock: Clock = systemClock): number | null {
  const { playing, position = 0, duration = null, rate = 1 } = audio;
  const isKnown = duration !== null || seconds?.length === parts?.length;
  const ends = playing && parts?.length && isKnown ? partEnds(parts, duration ?? 0, seconds) : null;
  /** Saatin vardığı sınır (`at`) ve o sıradaki haber. Haber saatten geri kalırsa parça geri dönmez; başa saran ses baştan başlar. */
  const [clocked, setClocked] = useState({ position: 0, at: 0 });
  if (!ends && clocked.at > 0) setClocked({ position: 0, at: 0 });
  const at = position < clocked.position ? position : Math.max(position, clocked.at);
  const part = ends && partAt(ends, at);
  /** Beklenen sınır. Son parçadan sonra beklenecek bir şey yoktur. */
  const end = ends?.slice(0, -1)[part!];
  useEffect(() => {
    if (end === undefined) return;
    const timer = clock.setTimeout(() => setClocked({ position, at: end }), ((end - at) / rate) * 1000);
    return () => clock.clearTimeout(timer);
  }, [clock, position, at, end, rate]);
  return part;
}
