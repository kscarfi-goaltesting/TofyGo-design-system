// Telefonda müzik: istenince yüklenir, kelimenin altında 12 dB iner, kayıtta ve arka planda susar.
import { createSoundGate } from '@ds/core';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { sounds } from '../../src/data.ts';
import { createRecorder } from '../../src/recorder.ts';
import { cross, mix, tracks, type MusicName } from '../../src/mix.ts';
import { freshPackage, phoneOf } from './phones.ts';

beforeEach(() => void vi.useFakeTimers({ now: 0 }));
afterEach(() => void vi.useRealTimers());
const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);
const names = Object.keys(tracks) as MusicName[];
const [first, second] = names as [MusicName, MusicName];

async function open(music = true) {
  const phone = phoneOf('ios', { files: [...Object.values(sounds).flatMap((sound) => sound.files), ...names] });
  const { createPlayer, createMusic, soundGate } = await freshPackage();
  const player = createPlayer({ settings: { music } });
  return { phone, player, gate: soundGate, music: createMusic(player) };
}

test('kapalıyken yüklenmez; açılınca istenen parça başlar', async () => {
  const { phone, player, music } = await open(false);
  music.start(first);
  await pass(1000);
  expect(phone.players).toEqual([]);
  player.settings.set({ music: true });
  await pass(cross + 100);
  expect(phone.players).toHaveLength(1);
  expect(phone.of(first)).toMatchObject({ loop: true, playing: true, volume: 1 });
});

test('sessizden yumuşak başlar, kapatılınca söner ve bırakılır', async () => {
  const { phone, player, music } = await open();
  music.start(first);
  expect(phone.of(first).volume).toBe(0);
  await pass(cross / 2);
  expect(phone.of(first).volume).toBeGreaterThan(0.3);
  expect(phone.of(first).volume).toBeLessThan(0.7);
  await pass(cross);
  player.settings.set({ music: false });
  await pass(cross + 100);
  expect(phone.of(first).released).toBe(true);
});

test('kelime çalarken 80 ms içinde 12 dB iner, bitince 400 ms içinde döner', async () => {
  const { phone, gate, music } = await open();
  music.start(first);
  await pass(cross + 100);
  const done = gate.speak(() => {});
  await pass(80 + 20);
  expect(20 * Math.log10(phone.of(first).volume)).toBeCloseTo(-12, 3);
  done();
  await pass(200);
  expect(phone.of(first).volume).toBeLessThan(1);
  await pass(220);
  expect(phone.of(first).volume).toBe(1);
});

test('kayıtta ve arka planda susar, dönünce sürer', async () => {
  const { phone, gate, music } = await open();
  music.start(first);
  await pass(cross + 100);
  const done = gate.record(() => {});
  await pass(100);
  expect(phone.of(first).volume).toBe(0);
  done();
  await pass(420);
  phone.app('background');
  expect(phone.of(first).playing).toBe(false);
  phone.app('active');
  expect(phone.of(first).playing).toBe(true);
});

test('parçadan parçaya yumuşak geçer, eskisi geçişten sonra bırakılır', async () => {
  const { phone, music } = await open();
  music.start(first);
  await pass(cross + 100);
  music.start(second);
  await pass(cross / 2);
  expect([phone.of(first).released, phone.of(second).playing]).toEqual([false, true]);
  await pass(cross);
  expect([phone.of(first).released, phone.of(second).volume]).toEqual([true, 1]);
  // Çalan parça yeniden istenirse baştan başlamaz.
  music.start(second);
  await pass(1000);
  expect(phone.players).toHaveLength(2);
});

test('markada olmayan ad sessiz geçer', async () => {
  const { phone, music } = await open();
  music.start('boyle-bir-parca-yok' as MusicName);
  await pass(1000);
  expect(phone.players).toEqual([]);
});

test('"Dene" kapalıyken dört saniye çalar, çalan müziği bozmaz', () => {
  const recorder = createRecorder({ gate: createSoundGate() });
  const opened: string[] = [];
  const ended: string[] = [];
  mix(recorder, (name) => (opened.push(name), { to() {}, end: () => void ended.push(name) }));
  recorder.settings.preview('music');
  recorder.settings.preview('music');
  expect(opened).toEqual([first]);
  vi.advanceTimersByTime(4000 + cross);
  expect(ended).toEqual([first]);
  expect(recorder.settings.get().music).toBe(false);
});

test('"sıra sende" başlayınca müzik kayıttan önce susar; kayıt açılmazsa geri gelir', () => {
  const gate = createSoundGate();
  const recorder = createRecorder({ gate, settings: { effects: true, music: true } });
  const levels: [level: number, ms: number][] = [];
  mix(recorder, () => ({ to: (level, ms) => void levels.push([level, ms]), end() {} })).music.start(first);
  const length = recorder.play('your-turn');
  expect(levels.at(-1)).toEqual([0, 80]);
  const done = gate.record(() => {});
  vi.advanceTimersByTime(length + 1000);
  expect(levels.at(-1)).toEqual([0, 80]);
  done();
  expect(levels.at(-1)).toEqual([1, 400]);
  recorder.play('your-turn');
  vi.advanceTimersByTime(length + 399);
  expect(levels.at(-1)).toEqual([0, 80]);
  vi.advanceTimersByTime(1);
  expect(levels.at(-1)).toEqual([1, 400]);
});

test('yavaş ağda örneğin süresi parça duyulunca başlar; ayar değişince örnek biter', async () => {
  const recorder = createRecorder({ gate: createSoundGate() });
  const ended: string[] = [];
  mix(recorder, (name) => ({ ready: new Promise((done) => setTimeout(done, 6000)), to() {}, end: () => void ended.push(name) }));
  const sample = recorder.settings.preview('music');
  await pass(6000);
  await expect(sample).resolves.toBe(4000);
  await pass(3000 + cross);
  expect(ended).toEqual([]);
  recorder.settings.set({ effects: false });
  await pass(cross);
  expect(ended).toEqual([first]);
});
