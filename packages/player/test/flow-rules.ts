import type { MomentName, SoundTurn } from '@ds/core';
import type { RecordedEvent } from '../src/recorder.ts';
import { rankOf } from '../src/rules.ts';

/** Bir akışta olup biten her şey. Süreler akışın başından, ms. İki kütüphanenin zaman çizgisi testleri bunu doldurur. */
export interface Flow {
  /** Bileşenlerin oynatıcıdan istediği anlar. Duyulmayan da buradadır, süresi 0'dır. */
  asked: readonly { at: number; moment: MomentName; length: number }[];
  /** Duyulan ve hissedilen anlar. */
  events: readonly RecordedEvent[];
  /** Kapının tutulduğu aralıklar. Hâlâ tutuluyorsa `to` sonsuzdur. */
  gates: readonly { by: SoundTurn; from: number; to: number }[];
}

/** Görüntünün, sesin ve titreşimin vuruşları arasında kabul edilen en büyük fark, ms. */
export const near = 25;

/** Çocuğun parmağından gelen anlar. Bunlar yerini her sonuca bırakır; süren sonucun üstüne basılınca da duyulmaz. */
const fingers: readonly MomentName[] = ['tap', 'press', 'select', 'back', 'switch-on', 'switch-off', 'step', 'hold', 'letter', 'card-flip', 'listen'];

/** Dört becerinin notaları tek ezgidir: birlikte dolarlarsa her biri öncekini kendi notasında devralır. */
const phrase = (first: MomentName, second: MomentName) => first.startsWith('skill-') && second.startsWith('skill-');

/** Anın gerçekten sustuğu an. */
const endOf = ({ at, length, cut }: RecordedEvent) => cut ?? at + length;
const lastBeatOf = ({ at, sound, haptic }: RecordedEvent) => at + Math.max(0, ...(sound?.beats ?? []), ...(haptic?.beats ?? []));

/**
 * Akışın bozuk yerleri, cümle olarak. Boş liste: aynı anda tek an, kelimede ve kayıtta sessizlik, konuşmada doğru sıra.
 * Her kaydın önünde biten bir "sıra sende", ardında hemen gelen bir "kayıt bitti" vardır. Ses de titreşim de kapalıysa sıra aranmaz.
 */
export function problemsIn({ asked, events, gates }: Flow): string[] {
  const problems: string[] = [];
  for (const event of events) {
    const { at: start, moment, cut } = event;
    if (cut === undefined || fingers.includes(moment)) continue;
    const next = events.find((other) => other.moment !== moment && other.at >= start && other.at <= cut && rankOf(other.moment) >= rankOf(moment));
    if (next && !(phrase(moment, next.moment) && cut > lastBeatOf(event))) problems.push(`${moment} (${start}) sürerken ${next.moment} (${next.at}) onu kesti`);
  }
  for (const { at, moment, length } of asked) {
    const over = events.find((event) => event.at <= at && at < endOf(event));
    if (length === 0 && over && !fingers.includes(moment)) problems.push(`${over.moment} (${over.at}) sürerken ${moment} (${at}) istendi, duyulmadı`);
  }
  for (const { by, from, to } of gates) {
    for (const event of events) if (event.at < to && endOf(event) > from) problems.push(`${by} (${from}-${to}) sürerken ${event.moment} (${event.at}-${endOf(event)}) sürdü`);
    if (by !== 'recording' || events.length === 0) continue;
    const before = gates.filter((gate) => gate.by === 'recording' && gate.from < from).at(-1)?.to ?? 0;
    const turn = events.filter(({ at, moment }) => moment === 'your-turn' && at >= before && at <= from).at(-1);
    if (!turn) problems.push(`kayıt (${from}) "sıra sende" duyulmadan açıldı`);
    else if (turn.cut === from) problems.push(`your-turn (${turn.at}) bitmeden kayıt (${from}) açıldı`);
    if (to !== Infinity && !events.some(({ at, moment }) => moment === 'recorded' && at >= to && at <= to + near)) problems.push(`kayıt (${to}) kapandı, "kayıt bitti" duyulmadı`);
  }
  return problems;
}

/** Hareketin bir anında öğenin boyu ve kendi yerinden uzaklığı. */
export interface Pose {
  scale: number;
  way: number;
}
/** Hareketin vuruşları, başından ms. Ölçeği ya da yeri değişmeyen harekette yokturlar. */
export interface Beats {
  /** İnen parça kâğıda değdi: ölçek son hâline ilk vardığı kare. */
  lands?: number;
  /** Yerinde basıp kalkan parça en dipte. */
  presses?: number;
  /** Yolda gelen parça yerine vardı. */
  arrives?: number;
}
export function beatsIn(poseAt: (ms: number) => Pose, end: number): Beats {
  const [first, last] = [poseAt(0), poseAt(end)];
  const side = Math.abs(first.scale - last.scale) < 0.005 ? 0 : Math.sign(first.scale - last.scale);
  const beats: Beats = {};
  let least = last.scale - 0.005;
  for (let time = 0; time <= end; time += 2) {
    const { scale, way } = poseAt(time);
    if (side !== 0 && (scale - last.scale) * side <= 0.002) beats.lands ??= time;
    if (side === 0 && scale < least) [beats.presses, least] = [time, scale];
    if (first.way > last.way + 1 && way <= last.way + 0.5) beats.arrives ??= time;
  }
  return beats;
}
/** Vuruşların anı, hareketin başladığı andan sayılarak. */
export const beatsFrom = (start: number, beats: Beats): Beats => Object.fromEntries(Object.entries(beats).map(([name, beat]: [string, number]) => [name, start + beat]));

/** Görüntünün anına en yakın vuruş kaç ms uzakta? Beliren işaretin ve basan kartın iki ucu verilir: kıpırdadığı ve oturduğu an. Vuruş yoksa sonsuz. */
export const apart = (beats: readonly number[], start: number, end = start): number => Math.min(...beats.map((beat) => Math.max(start - beat, beat - end, 0)));
/** Anın sesinin ya da titreşiminin vuruşları, akışın başından. */
export const beatsOf = (event: RecordedEvent | undefined, part: 'sound' | 'haptic'): number[] => (event?.[part]?.beats ?? []).map((beat) => event!.at + beat);
/** Titreşimin parmakta bıraktığı desen: hangi anda, nasıl. İki farklı anlamın deseni aynı olamaz. */
export const patternOf = (event: RecordedEvent | undefined): string => (event?.haptic?.beats ?? []).map((beat, index) => `${beat}:${event!.haptic!.how[index]}`).join(' ');
