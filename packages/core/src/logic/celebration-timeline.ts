import { settleTouch } from '@ds/brand';
import { useEffect, useEffectEvent, useState } from 'react';
import type { CelebrationMotion } from './celebration.ts';
import { timing } from './timing.ts';

/** Kutlamanın anları, milisaniye. Ezgi hareketle birlikte başlar: her vuruşu ekrandaki bir vuruşla aynı karededir. */
export interface CelebrationTimeline {
  /** `task-done` ya da `city-done` istenir. */
  melody: number;
  /** Şehrin damgası inmeye başlar. Görevde damgayı karakter basar, bu an ezgininkiyle aynıdır. */
  stamp: number;
  /** Görevde yıldızlar basılır, şehirde karakter zıplar. */
  first: number;
  title: number;
  ink: number;
}

/**
 * Görevde ezginin son akoru damganın ya da karakterin elinin vurduğu karede duyulur; yıldızlar onun ardından basılır.
 * Şehirde damga kâğıda değer, karakter ilk notada kalkar, son akorda yere basar; başlık o an sayfaya basılır.
 * `cue`: karakterin vuruş anı, `characterMotions[motion].cues[0]`. Karakteri olmayan markada verilmez.
 */
export function celebrationTimeline(motion: CelebrationMotion, cue: number | undefined, stars: number): CelebrationTimeline {
  if (motion === 'jump') {
    // Başlık sekerek oturur: kâğıda değdiği an markanın eğrisinden gelir.
    const title = Math.round(timing.beatCityLand - timing.place * settleTouch);
    return { melody: 0, stamp: timing.beatCity - timing.stampLand, first: timing.beatCityRise - (cue ?? 0), title, ink: title + 2 * timing.emblemStagger };
  }
  const melody = Math.max(0, (cue ?? timing.beatTask) - timing.beatTask);
  const first = melody + timing.beatTask + timing.stampPress;
  const title = first + timing.emblemStagger * Math.max(1, stars);
  return { melody, stamp: melody, first, title, ink: title + 2 * timing.emblemStagger };
}

/** Görüntünün adımları; ezgi adım değildir, bir kez istenir. */
type Step = Exclude<keyof CelebrationTimeline, 'melody'>;
const steps = ['stamp', 'first', 'title', 'ink'] as const satisfies readonly Step[];

/** Adım geldi mi? Hareket biterse ya da atlanırsa hepsi gelmiştir: son kare durur. `onMelody` vaktinde bir kez çağrılır. */
export function useCelebrationTimeline(timeline: CelebrationTimeline, playing: boolean, onMelody: () => void): (step: Step) => boolean {
  const [now, setNow] = useState(-1);
  const sing = useEffectEvent(onMelody);
  const { melody, stamp, first, title, ink } = timeline;
  useEffect(() => {
    if (!playing) return;
    const at = { stamp, first, title, ink };
    const timers = [setTimeout(sing, melody), ...steps.map((step) => setTimeout(() => setNow(at[step]), at[step]))];
    return () => timers.forEach(clearTimeout);
  }, [playing, melody, stamp, first, title, ink]);
  return (step) => !playing || now >= timeline[step];
}
