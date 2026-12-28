// Testlerin kayıtçısı: oynatıcının kurallarıyla çalışır, olanı saatiyle not eder.
import { createSoundGate } from '@ds/core';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { android, feelOf, ios, soundBeats, sounds, web } from '../../src/data.ts';
import { createRecorder } from '../../src/recorder.ts';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

test('an, sesi, titreşimi ve yeriyle not edilir', () => {
  const recorder = createRecorder();
  vi.advanceTimersByTime(250);
  const length = recorder.play('correct');
  expect(recorder.events).toEqual([
    {
      at: 250,
      moment: 'correct',
      length,
      sound: { name: sounds.correct!.files[0], beats: soundBeats.correct },
      haptic: { name: feelOf.correct, beats: web[feelOf.correct!]!.map(([at]) => at), how: web[feelOf.correct!]!.map(([, ms]) => ms) },
    },
  ]);
});

test('kesilen an ne zaman kesildiğini taşır, biten an taşımaz', () => {
  const recorder = createRecorder();
  vi.advanceTimersByTime(recorder.play('select'));
  recorder.play('city-done');
  vi.advanceTimersByTime(900);
  recorder.stop();
  expect(recorder.events.map(({ cut, at }) => cut && cut - at)).toEqual([undefined, 900]);
});

test('kelimede ve kayıtta susturulan an kaydedilmez', () => {
  const gate = createSoundGate();
  const recorder = createRecorder({ gate });
  gate.speak(() => {});
  expect(recorder.play('correct')).toBe(0);
  expect(recorder.events).toEqual([]);
});

test('her cihazın kendi vuruşlarını not eder', () => {
  for (const [device, feels] of Object.entries({ web, ios, android })) {
    const recorder = createRecorder({ device: device as 'web' });
    recorder.play('match');
    expect(recorder.events[0]!.haptic!.beats, device).toEqual(feels[feelOf.match!]!.map(([at]) => at));
  }
});

test('kanallar kapatılabilir, kayıt boşaltılabilir', () => {
  const recorder = createRecorder({ settings: { haptics: false } });
  recorder.play('press');
  expect(recorder.events[0]).not.toHaveProperty('haptic');
  recorder.clear();
  expect(recorder.events).toEqual([]);
});

test('kendi saatiyle çalışır', () => {
  let now = 5000;
  const recorder = createRecorder({ clock: { now: () => now, setTimeout: () => 0, clearTimeout() {} } });
  now += 40;
  recorder.play('tap');
  expect(recorder.events[0]!.at).toBe(40);
});
