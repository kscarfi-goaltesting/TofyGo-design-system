// Oynatıcının kuralları: öncelik, kesme, kapı, çeşitler, süre. Ses ve titreşim sahte, saat testin elinde.
import { createSoundGate, momentNames, type Clock, type MomentName } from '@ds/core';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { feelOf, soundBeats, sounds, web } from '../../src/data.ts';
import { createRecorder } from '../../src/recorder.ts';
import { cutFade, echo, rankOf, said, stopFade } from '../../src/rules.ts';
import { createTimeline, type SoundOutput } from '../../src/timeline.ts';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

const clock: Clock = { now: () => Date.now(), setTimeout: (run, ms) => setTimeout(run, ms), clearTimeout: (handle) => clearTimeout(handle as number) };
const all = { effects: true, haptics: true };

function stage({ missing = [] as string[], late = 0, silent = false, still = false } = {}) {
  const heard: string[] = [];
  const faded: [file: string, ms: number][] = [];
  const felt: number[] = [];
  const dropped: number[] = [];
  const order: string[] = [];
  /** Sesin kaç ms içeriden başladığı ve titreşimin vuruşları. */
  const leads: number[] = [];
  const beats: number[][] = [];
  const sound: SoundOutput = {
    open() {},
    close() {},
    load: () => Promise.resolve(),
    play(file, _gain, lead) {
      if (missing.includes(file)) return undefined;
      heard.push(file);
      leads.push(lead);
      order.push('ses');
      return { late, fade: (ms) => void faded.push([file, ms]) };
    },
  };
  const gate = createSoundGate();
  const line = createTimeline(
    {
      sound: silent ? undefined : sound,
      feels: web,
      haptic: still
        ? undefined
        : (given) => {
            order.push('titreşim');
            felt.push(given.length);
            beats.push(given.map(([at]) => at));
            return () => void dropped.push(given.length);
          },
    },
    clock,
    gate,
  );
  return { line, gate, heard, faded, felt, dropped, order, leads, beats };
}

describe('öncelik', () => {
  test('konuşma, sonuç, kutlama, dokunuş', () => {
    const at = (level: number) => momentNames.filter((name) => rankOf(name) === level);
    expect(at(3)).toEqual(['your-turn', 'recorded']);
    expect(at(2)).toEqual(['correct', 'not-yet', 'hint', 'match', 'object-found']);
    expect(at(1)).toEqual(expect.arrayContaining(['stamp', 'task-done', 'city-done', 'ink', 'skill-reading', 'passport-open', 'app-open', 'signature']));
    expect(at(0)).toEqual(expect.arrayContaining(['tap', 'press', 'letter', 'character-walk', 'screen-change', 'notice', 'danger']));
  });

  test('düşük öncelikli an süren anı bozmaz, 0 döner', () => {
    const { line, heard, faded } = stage();
    expect(line.play('correct', all)).toBe(sounds.correct!.ends);
    vi.advanceTimersByTime(100);
    expect(line.play('press', all)).toBe(0);
    expect(line.play('task-done', all)).toBe(0);
    expect(heard).toHaveLength(1);
    expect(faded).toEqual([]);
  });

  test('kutlama sonucun vuruşlarını bekler, yankısını beklemez', () => {
    const { line, heard, faded } = stage();
    line.play('correct', all);
    vi.advanceTimersByTime(250);
    expect(line.wait('task-done')).toBe(said - 250);
    expect(line.play('task-done', all)).toBe(0);
    vi.advanceTimersByTime(said - 250);
    expect(line.wait('task-done')).toBe(0);
    // Dokunuş sonucun bütününü bekler.
    expect(line.wait('press')).toBe(sounds.correct!.ends - said);
    expect(line.play('task-done', all)).toBeGreaterThan(0);
    expect(faded).toEqual([[heard[0], cutFade]]);
    // Eşit ve daha önemli an hiç beklemez.
    expect([line.wait('stamp'), line.wait('your-turn')]).toEqual([0, 0]);
  });

  test('her sonuç, kutlamanın yerini alabildiği andan önce söylenmiştir', () => {
    for (const name of momentNames.filter((name) => rankOf(name) === 2)) expect(soundBeats[name]?.at(-1) ?? 0, name).toBeLessThanOrEqual(said - 100);
  });

  test('titreşimi olmayan yeni an, başlamış tek vuruşu yarıda kesmez', () => {
    const { line, dropped } = stage();
    line.play('press', all);
    line.play('screen-change', all);
    expect(dropped).toEqual([]);
    line.play('press', all);
    line.stop();
    expect(dropped).toEqual([1]);
    // Titreşimi olmayan iki an art arda gelince de hata çıkmaz.
    line.play('screen-change', all);
    line.play('notice', all);
  });

  test('eşit ya da yüksek öncelikli an öncekini 40 ms içinde söndürür', () => {
    const { line, heard, faded, dropped } = stage();
    line.play('press', all);
    vi.advanceTimersByTime(80);
    line.play('select', all);
    line.play('not-yet', all);
    expect(heard).toHaveLength(3);
    expect(faded).toEqual([[sounds.press!.files[0], cutFade], [sounds.select!.files[0], cutFade]]);
    expect(cutFade).toBe(40);
    // Kesilen anın bekleyen vuruşları da bırakılır.
    expect(dropped).toHaveLength(2);
  });

  test('eşit gelen, yerini ilk vuruşunda alır: birlikte dolan dört becerinin dört notası da duyulur', () => {
    const { line, heard, faded, dropped } = stage();
    const skills = ['skill-reading', 'skill-listening', 'skill-speaking', 'skill-writing'] as const;
    const early: string[] = [];
    skills.forEach((skill, index) => {
      setTimeout(() => line.play(skill, all), index * 110);
      setTimeout(() => early.push(...faded.map(([file]) => file).filter((file) => file === sounds[skill]!.files[0])), index * 110 + sounds[skill]!.first! - 1);
    });
    vi.advanceTimersByTime(1500);
    expect(early).toEqual([]);
    expect(heard).toEqual(skills.map((skill) => sounds[skill]!.files[0]));
    expect(faded).toEqual(heard.slice(0, -1).map((file) => [file, cutFade]));
    expect(dropped).toHaveLength(3);
  });

  test('devir sürerken `stop` ve daha yüksek bir an hepsini birden susturur', () => {
    for (const end of [(line: ReturnType<typeof stage>['line']) => line.stop(), (line: ReturnType<typeof stage>['line']) => line.play('your-turn', all)]) {
      const { line, faded, dropped } = stage();
      line.play('skill-reading', all);
      vi.advanceTimersByTime(110);
      line.play('skill-listening', all);
      end(line);
      expect(faded).toHaveLength(2);
      vi.advanceTimersByTime(1000);
      expect([faded.length, dropped.length]).toEqual([2, 2]);
    }
  });

  test('süren an bitince düşük öncelikli olan çalar', () => {
    const { line } = stage();
    vi.advanceTimersByTime(line.play('correct', all));
    expect(line.play('press', all)).toBeGreaterThan(0);
  });

  test('sesi de titreşimi de olmayan an süren anı kesmez', () => {
    const { line, faded, dropped } = stage();
    line.play('press', all);
    expect(line.play('listen', all)).toBe(0);
    expect([faded, dropped]).toEqual([[], []]);
  });

  test('aynı an 60 ms içinde yinelenirse tek sayılır', () => {
    const { line, heard, felt } = stage();
    const length = line.play('correct', all);
    vi.advanceTimersByTime(echo - 1);
    expect(line.play('correct', all)).toBe(length);
    expect([heard.length, felt.length]).toEqual([1, 1]);
    vi.advanceTimersByTime(1);
    line.play('correct', all);
    expect(heard).toHaveLength(2);
  });
});

describe('kapı', () => {
  test('kelime çalarken ve kayıtta hiçbir an başlamaz', () => {
    const { line, gate, heard, felt } = stage();
    gate.speak(() => {});
    expect(line.play('correct', all)).toBe(0);
    gate.record(() => {});
    expect(line.play('correct', all)).toBe(0);
    expect([heard, felt]).toEqual([[], []]);
  });
  test('durdurulan an 60 ms içinde söner, titreşimi bırakılır', () => {
    const { line, faded, dropped } = stage();
    line.play('city-done', all);
    line.stop();
    expect(faded).toEqual([[sounds['city-done']!.files[0], stopFade]]);
    expect(stopFade).toBe(60);
    expect(dropped).toHaveLength(1);
    // Duran an kimseyi susturmaz.
    expect(line.play('tap', all)).toBeGreaterThan(0);
  });
});

describe('ses ile titreşim', () => {
  test('aynı çağrıda başlar, titreşim önce verilir', () => {
    const { line, order } = stage();
    line.play('correct', all);
    expect(order).toEqual(['titreşim', 'ses']);
  });
  test('süre duyulan son noktadır; kulaklığın gecikmesi eklenir, titreşim onu beklemez', () => {
    const { line, felt } = stage({ late: 180 });
    expect(line.play('your-turn', all)).toBe(sounds['your-turn']!.ends + 180);
    expect(felt).toHaveLength(1);
  });
  test('yüklenmemiş ses beklenmez, titreşim yine verilir', () => {
    const { line, heard, felt } = stage({ missing: [...sounds.press!.files] });
    expect(line.play('press', all)).toBeGreaterThan(0);
    expect([heard.length, felt.length]).toEqual([0, 1]);
  });
  test('kapalı kanal sessizdir', () => {
    const { line, heard, felt } = stage();
    line.play('press', { effects: false, haptics: true });
    vi.advanceTimersByTime(1000);
    line.play('press', { effects: true, haptics: false });
    expect([heard.length, felt.length]).toEqual([1, 1]);
    vi.advanceTimersByTime(1000);
    expect(line.play('press', { effects: false, haptics: false })).toBe(0);
  });
  test('sesi olmayan cihaz titrer, titreyemeyen cihaz ses verir, ikisi de yoksa 0 döner', () => {
    const [mute, still, neither] = [stage({ silent: true }), stage({ still: true }), stage({ silent: true, still: true })];
    expect(mute.line.play('stamp', all)).toBeGreaterThan(0);
    expect(still.line.play('stamp', all)).toBe(sounds.stamp!.ends);
    expect(neither.line.play('stamp', all)).toBe(0);
  });
  test('yalnızca hissedilen anın sesi yoktur', () => {
    const { line, heard, felt } = stage();
    for (const moment of ['step', 'hold', 'danger'] satisfies MomentName[]) {
      expect(feelOf[moment], moment).toBeDefined();
      line.play(moment, all);
      vi.advanceTimersByTime(1000);
    }
    expect([heard.length, felt.length]).toEqual([0, 3]);
  });
});

describe('hareket azaltılınca', () => {
  test.each(['web', 'ios', 'android'] as const)('%s: her an ilk vuruşundan başlar, ses ile titreşimin arası değişmez', (device) => {
    const recorder = createRecorder({ clock, gate: createSoundGate(), device });
    const record = (moment: MomentName, still?: boolean) => {
      vi.advanceTimersByTime(10_000);
      recorder.clear();
      const length = recorder.play(moment, still);
      return { length, sound: recorder.events[0]?.sound?.beats, haptic: recorder.events[0]?.haptic?.beats };
    };
    const later = (beats: readonly number[] | undefined, lead: number) => beats?.map((beat) => beat - lead);
    let moved = 0;
    for (const moment of momentNames) {
      const [full, still] = [record(moment), record(moment, true)];
      const lead = full.length - still.length;
      if (full.sound?.length || full.haptic?.length) expect(Math.min(...(still.sound ?? []), ...(still.haptic ?? [])), moment).toBe(0);
      expect([still.sound, still.haptic], moment).toEqual([later(full.sound, lead), later(full.haptic, lead)]);
      if (lead > 0) moved++;
    }
    expect(moved).toBeGreaterThan(4);
  });
  test('ses kapalıyken titreşim de ilk vuruşundan başlar', () => {
    const { line, leads, beats } = stage();
    line.play('city-done', { effects: false, haptics: true }, true);
    expect([leads, beats[0]![0]]).toEqual([[], 0]);
    vi.advanceTimersByTime(10_000);
    line.play('city-done', all, true);
    expect(leads).toEqual([sounds['city-done']!.first]);
    expect(beats[1]).toEqual(beats[0]);
  });
});

describe('çeşitler', () => {
  test('sırayla döner, art arda aynı dosya çalmaz', () => {
    const { line, heard } = stage();
    const files = sounds.correct!.files;
    for (let count = 0; count < 9; count++) vi.advanceTimersByTime(line.play('correct', all));
    expect(files.length).toBeGreaterThan(1);
    expect(heard).toEqual(Array.from({ length: 9 }, (_, index) => files[index % files.length]));
  });
  test('sıradaki dosya hazır değilse hazır olan çalar; yalnızca az önceki hazırsa susar', () => {
    const files = sounds.correct!.files;
    const { line, heard } = stage({ missing: files.slice(1) });
    vi.advanceTimersByTime(line.play('correct', { effects: true, haptics: false }));
    expect(heard).toEqual([files[0]]);
    expect(line.play('correct', { effects: true, haptics: false })).toBe(0);
    expect(heard).toEqual([files[0]]);
  });
});
