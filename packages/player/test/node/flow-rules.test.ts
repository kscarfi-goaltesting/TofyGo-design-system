import { createSoundGate, type Clock, type MomentName, type SoundTurn } from '@ds/core';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { sounds } from '../../src/data.ts';
import { createRecorder } from '../../src/recorder.ts';
import { problemsIn, type Flow } from '../flow-rules.ts';

// Kuralın kendisi denenir: bozuk akış yakalanmıyorsa iki kütüphanedeki akış testleri de bir şey söylemez.
beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

/** Bir akışı gerçek kayıtçıyla oynatır: `[an ya da kapı, ne zaman]`. */
function play(...steps: [what: MomentName | `${SoundTurn}+` | 'open', at: number][]): string[] {
  const gate = createSoundGate();
  const clock: Clock = { now: () => Date.now(), setTimeout, clearTimeout: (timer) => clearTimeout(timer as never) };
  const zero = clock.now();
  const recorder = createRecorder({ clock, gate });
  const asked: { at: number; moment: MomentName; length: number }[] = [];
  const gates: Flow['gates'][number][] = [];
  let leave = () => {};
  for (const [what, at] of steps) {
    vi.advanceTimersByTime(at - (clock.now() - zero));
    if (what === 'word+' || what === 'recording+') {
      const by = what === 'word+' ? 'word' : 'recording';
      leave = by === 'word' ? gate.speak() : gate.record();
      gates.push({ by, from: at, to: Infinity });
    } else if (what === 'open') {
      leave();
      gates.push({ ...gates.pop()!, to: at });
    } else asked.push({ at, moment: what, length: recorder.play(what) });
  }
  vi.advanceTimersByTime(5000);
  return problemsIn({ asked, events: recorder.events, gates });
}

it.runIf(sounds.correct)('temiz akışta sorun yoktur: dokunuş yerini sonucuna bırakır, süren sonucun üstüne basılabilir', () => {
  expect(play(['select', 0], ['correct', 0], ['press', 200])).toEqual([]);
  expect(play(['your-turn', 0], ['recording+', 206], ['open', 1500], ['recorded', 1500])).toEqual([]);
  expect(play(['press', 0], ['word+', 300], ['open', 900], ['press', 950])).toEqual([]);
  expect(play(['skill-reading', 0], ['skill-listening', 110], ['skill-speaking', 220], ['skill-writing', 330])).toEqual([]);
});

it.runIf(sounds.correct)('üst üste binen iki anı yakalar: biri öbürünü keserse de, sessizce düşerse de', () => {
  expect(play(['task-done', 0], ['stamp', 320])).toEqual(['task-done (0) sürerken stamp (320) onu kesti']);
  expect(play(['match', 0], ['correct', 100])).toEqual(['match (0) sürerken correct (100) onu kesti']);
  expect(play(['city-done', 0], ['character-jump', 1080])).toEqual(['city-done (0) sürerken character-jump (1080) istendi, duyulmadı']);
});

it.runIf(sounds.correct)('kelimenin ve kaydın içine taşan anı, erken açılan kaydı yakalar', () => {
  // Gerçek oynatıcı kapıda susar; kuralın yakaladığı şey susmayan bir oynatıcıdır.
  const loud = { at: 100, moment: 'tap', length: 80 } as const;
  expect(problemsIn({ asked: [loud], events: [loud], gates: [{ by: 'word', from: 50, to: 700 }] })).toEqual(['word (50-700) sürerken tap (100-180) sürdü']);
  expect(play(['your-turn', 0], ['recording+', 100], ['open', 900], ['recorded', 900])).toEqual(['your-turn (0) bitmeden kayıt (100) açıldı']);
});

it.runIf(sounds.correct)('kaydın önünde "sıra sende", ardında "kayıt bitti" arar', () => {
  expect(play(['press', 0], ['recording+', 400], ['open', 900], ['recorded', 900])).toEqual(['kayıt (400) "sıra sende" duyulmadan açıldı']);
  expect(play(['your-turn', 0], ['recording+', 400], ['open', 900])).toEqual(['kayıt (900) kapandı, "kayıt bitti" duyulmadı']);
  expect(play(['your-turn', 0], ['recording+', 400], ['open', 900], ['recorded', 1000])).toEqual(['kayıt (900) kapandı, "kayıt bitti" duyulmadı']);
});
