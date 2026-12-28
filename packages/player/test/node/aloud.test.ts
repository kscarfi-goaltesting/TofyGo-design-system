// Sessiz mod: efekt ve müzik telefonun sessiz tuşuna uyar, öğretilen kelime uymaz.
import type { CreateAudio, SoundChannel } from '@ds/core';
import { afterEach, expect, test, vi } from 'vitest';
import { sounds } from '../../src/data.ts';
import { freshPackage, phoneOf } from './phones.ts';

afterEach(() => void vi.useRealTimers());
const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);
const files = Object.values(sounds).flatMap((sound) => sound.files);

async function open(settings: Partial<Record<SoundChannel, boolean>>, modeTime = 5) {
  const phone = phoneOf('ios', { files });
  phone.modeTime = modeTime;
  const { createPlayer, soundGate } = await freshPackage();
  const player = createPlayer({ settings });
  const word: { at: number; did: string }[] = [];
  const note = (did: string) => () => void word.push({ at: Date.now(), did });
  const plain: CreateAudio = () => ({ play: note('play'), pause: note('pause'), seek() {}, setRate() {}, dispose: note('dispose') });
  return { phone, player, gate: soundGate, word, say: player.aloud!(plain)('kelime.mp3', () => {}) };
}
/** Telefonun son ayarı: sessizde de duyuluyor mu? */
const aloudNow = ({ modes }: { modes: { silent: boolean | undefined }[] }) => modes.at(-1)?.silent;

test('efekt açıkken sessiz tuş sayılır, kelime başlamadan önce telefon ses açar', async () => {
  const { phone, gate, word, say } = await open({ effects: true });
  await pass(1000);
  expect(aloudNow(phone)).toBe(false);
  const pressed = Date.now();
  const done = gate.speak(() => {});
  say.play();
  await pass(phone.modeTime);
  expect(aloudNow(phone)).toBe(true);
  expect(word).toEqual([{ at: pressed + phone.modeTime, did: 'play' }]);
  await pass(900);
  done();
  // Art arda gelen kelimelerde ayar gidip gelmez.
  await pass(100);
  expect(aloudNow(phone)).toBe(true);
  await pass(400);
  expect(aloudNow(phone)).toBe(false);
});

test('efekt ve müzik kapalıyken kelime hiç beklemez, ayar hep açıktır', async () => {
  const { phone, word, say } = await open({});
  await pass(1000);
  expect(phone.modes.map(({ silent }) => silent)).toEqual([true]);
  say.play();
  await pass(0);
  expect(word).toHaveLength(1);
});

test('telefon ayarı geciktirirse kelime 200 ms sonra yine başlar', async () => {
  const { word, say } = await open({ effects: true }, 5000);
  await pass(1000);
  const pressed = Date.now();
  say.play();
  await pass(1000);
  expect(word[0]!.at - pressed).toBe(200);
});

test('başlamadan durdurulan kelime sonradan çalmaz', async () => {
  const { word, say } = await open({ effects: true }, 100);
  await pass(1000);
  say.play();
  await pass(20);
  say.pause();
  await pass(1000);
  expect(word.map(({ did }) => did)).toEqual(['pause']);
});

test('kelime çalarken ya da mikrofon açıkken sessiz ayara dönülmez', async () => {
  const { phone, gate, player } = await open({ effects: true });
  await pass(1000);
  const before = phone.modes.length;
  const done = gate.record(() => {});
  player.settings.set({ music: true });
  await pass(5000);
  expect(phone.modes).toHaveLength(before);
  done();
});

test('kelimeyi uygulama kendi çalıcısıyla çalsa da ses açılır, bitince sessiz tuş yeniden sayılır', async () => {
  const { phone, gate } = await open({ effects: true });
  await pass(1000);
  const done = gate.hold();
  await pass(phone.modeTime);
  expect(aloudNow(phone)).toBe(true);
  done();
  await pass(1000);
  expect(aloudNow(phone)).toBe(false);
});

test('ayar açılış sesinden önce yazılır ve öteki uygulamaların sesi durmaz', async () => {
  const { phone } = await open({ effects: true });
  await pass(0);
  expect(phone.modes.map(({ silent }) => silent)).toEqual([false]);
});
