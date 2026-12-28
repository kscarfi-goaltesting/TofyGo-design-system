// Tarayıcının oynatıcısı: ağ, tek ses sahnesi, ilk dokunuş, titreşim deseni ve gerçekten çıkan ses.
import { soundGate, systemClock, type MomentName } from '@ds/core';
import { afterEach, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';
import { server, userEvent } from 'vitest/browser';
import { sounds } from '../../src/data.ts';
import { createPlayer, type SoundPlayer } from '../../src/index.ts';
import { createMusic, musicNames } from '../../src/music.ts';
import { rare } from '../../src/rules.ts';
import { vibrate } from '../../src/web/vibrate.ts';

/** Tarayıcının kurduğu sahneler ve hoparlöre giden ses. Kod bunları görmez. */
const Real = window.AudioContext;
const scenes: AudioContext[] = [];
let meter: AnalyserNode | undefined;
class Watched extends Real {
  constructor(options?: AudioContextOptions) {
    super(options);
    scenes.push(this);
    meter = super.createAnalyser();
    meter.fftSize = 2048;
  }
  override createGain() {
    const node = super.createGain();
    node.connect(meter!);
    return node;
  }
}
const starts: { at: number; when: number }[] = [];
const realStart = AudioBufferSourceNode.prototype.start;

const inbound = (part: string) => performance.getEntriesByType('resource').map(({ name }) => name).filter((name) => name.includes(part));
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const level = () => {
  const samples = new Float32Array(2048);
  meter?.getFloatTimeDomainData(samples);
  return Math.max(...samples.map(Math.abs));
};
const button = document.createElement('button');
button.textContent = 'Dokun';
const tap = () => userEvent.click(button);
/** Sayfaya dokunur ve sahnenin çalışmasını bekler. Ses donanımı olmayan makinede Firefox ve WebKit sahneyi başlatmayabilir; sinyal orada ölçülemez. */
const awake = async (skip: (note: string) => void) => {
  await tap();
  try {
    await expect.poll(() => scenes[0]?.state, { timeout: 3000 }).toBe('running');
  } catch (error) {
    if (server.browser === 'chromium') throw error;
    skip('bu makinede ses sahnesi başlamıyor');
  }
};
const players: SoundPlayer[] = [];
const open = (settings = {}) => {
  const player = createPlayer({ settings });
  players.push(player);
  return player;
};
/** Bütün dosyalar yüklendi mi: sırayla iner, sonuncusu en son gelir. */
const ready = async (player: SoundPlayer, moment: MomentName) => {
  await expect.poll(() => player.play(moment), { timeout: 10_000 }).toBeGreaterThan(0);
  player.stop();
};

beforeAll(() => {
  document.body.append(button);
  window.AudioContext = Watched;
  AudioBufferSourceNode.prototype.start = function (this: AudioBufferSourceNode, ...args) {
    starts.push({ at: performance.now(), when: args[0] ?? 0 });
    realStart.apply(this, args);
  };
  return () => {
    window.AudioContext = Real;
    AudioBufferSourceNode.prototype.start = realStart;
    button.remove();
  };
});
beforeEach(() => void starts.splice(0));
afterEach(() => {
  players.splice(0).forEach((player) => player.settings.set({ effects: false, haptics: false, music: false }));
  vi.restoreAllMocks();
});

// Sıra önemlidir: ilk deneme sayfaya hiç dokunulmadan koşar.
test('dokunulmamış sayfada ses istenince hata çıkmaz, sahne kurulmaz', async () => {
  const player = open({ effects: true, haptics: true });
  player.play('app-open');
  player.settings.preview('effects');
  await wait(200);
  if (!navigator.userActivation?.hasBeenActive) expect(scenes).toHaveLength(0);
});

// Sahne ilk kez burada kurulur ve dokunuşun içinde baştan uyanık olabilir.
test('müziği açık bırakmış kişide parça ilk dokunuşla başlar', async ({ skip }) => {
  createMusic(open({ music: true })).start(musicNames[0]);
  await wait(50);
  if (!navigator.userActivation?.hasBeenActive) expect(starts).toEqual([]);
  await awake(skip);
  await expect.poll(() => starts.length, { timeout: 10_000 }).toBe(1);
});

test('kapalıyken dosya inmez, dokunuş sahne açmaz', async () => {
  // Bir önceki denemede yola çıkmış dosyalar insin.
  await wait(400);
  performance.clearResourceTimings();
  const [player, before] = [open(), scenes.length];
  const music = createMusic(player);
  music.start(musicNames[0]);
  await tap();
  expect(player.play('correct')).toBe(0);
  await wait(200);
  expect([inbound('/data/sound/'), inbound('.m4a')]).toEqual([[], []]);
  expect(scenes).toHaveLength(before);
});

test('açılınca yükler ve tek sahnede çalar; imzalar inmez', async () => {
  const [first, second] = [open({ effects: true }), open({ effects: true })];
  await tap();
  await ready(first, 'object-found');
  await ready(second, 'object-found');
  const music = createMusic(first);
  first.settings.set({ music: true });
  music.start(musicNames[0]);
  await expect.poll(() => starts.length, { timeout: 10_000 }).toBeGreaterThan(2);
  expect(scenes).toHaveLength(1);
  for (const name of rare) for (const file of sounds[name]?.files ?? []) expect(inbound(`/data/sound/${file}.`)).toEqual([]);
  first.settings.set({ music: false });
});

test('dokununca ses gerçekten çıkar, duyulan süre kadar döner; ses ile titreşim aynı anda başlar', async ({ skip }) => {
  // Masaüstü tarayıcı titremez: dokunmatik ekranı olan bir telefon gibi davranır, istenen desen yakalanır.
  vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
  const shaken: number[] = [];
  if ('vibrate' in navigator) vi.spyOn(navigator, 'vibrate').mockImplementation(() => !!shaken.push(performance.now()));
  const player = open({ effects: true, haptics: true });
  await awake(skip);
  await ready(player, 'object-found');
  await ready(player, 'city-done');
  await expect.poll(level).toBeLessThan(0.001);
  starts.length = 0;
  shaken.length = 0;
  const length = player.play('stamp');
  expect(length).toBeGreaterThanOrEqual(sounds.stamp!.ends);
  expect(starts).toHaveLength(1);
  if ('vibrate' in navigator) expect(Math.abs(starts[0]!.at - shaken[0]!)).toBeLessThan(25);
  // Hemen başlar: ileri bir ana kurulmaz.
  expect(starts[0]!.when).toBe(0);
  await expect.poll(level, { interval: 5, timeout: 1000 }).toBeGreaterThan(0.005);
});

test('kelime başlayınca ses söner', async ({ skip }) => {
  const player = open({ effects: true });
  await awake(skip);
  await ready(player, 'city-done');
  player.play('city-done');
  await wait(900);
  expect(level()).toBeGreaterThan(0.001);
  const done = soundGate.speak(() => {});
  await expect.poll(level, { interval: 10, timeout: 400 }).toBeLessThan(0.0005);
  expect(player.play('correct')).toBe(0);
  done();
});

test('efekt kapanınca sönme biter, sahne sonra uyur; yeniden açılınca eski sesin kalanı duyulmaz', async ({ skip }) => {
  const player = open({ effects: true });
  await awake(skip);
  await ready(player, 'city-done');
  player.play('city-done');
  await wait(900);
  player.settings.set({ effects: false });
  await expect.poll(() => scenes[0]!.state).toBe('suspended');
  player.settings.set({ effects: true });
  await tap();
  await expect.poll(() => scenes[0]!.state).toBe('running');
  await wait(60);
  expect(level()).toBeLessThan(0.0005);
});

test('"Dene" kapalıyken çalar, sonra sahne yine uyur', async ({ skip }) => {
  const player = open();
  player.settings.preview('effects');
  await awake(skip);
  player.settings.preview('effects');
  await expect.poll(level, { interval: 5, timeout: 3000 }).toBeGreaterThan(0.005);
  expect(player.settings.get().effects).toBe(false);
  await expect.poll(() => scenes[0]!.state, { timeout: 5000 }).toBe('suspended');
});

test('müzik istenince iner, döner ve kapatılınca susar', async ({ skip }) => {
  const player = open();
  const music = createMusic(player);
  expect(player.settings.channels).toContain('music');
  await tap();
  performance.clearResourceTimings();
  music.start(musicNames[1]!);
  player.settings.set({ music: true });
  await expect.poll(() => starts.length, { timeout: 10_000 }).toBe(1);
  expect(inbound('.m4a').length + inbound('/assets/music/').length).toBeGreaterThan(0);
  await awake(skip);
  await expect.poll(level, { interval: 20, timeout: 3000 }).toBeGreaterThan(0.005);
  player.settings.set({ music: false });
  await expect.poll(() => scenes[0]!.state, { timeout: 5000 }).toBe('suspended');
});

describe('titreşim', () => {
  const spy = () => vi.spyOn(navigator, 'vibrate').mockReturnValue(true);
  /** Tarayıcıdan istenen desenler. `0` susturma isteğidir. */
  const asked = (shaken: ReturnType<typeof spy>) => shaken.mock.calls.map(([pattern]) => pattern as unknown).filter((pattern) => pattern !== 0);

  test.skipIf(!('vibrate' in navigator))('desen vuruşların yerini taşır, her desen sesle biter', async () => {
    await tap();
    const shaken = spy();
    vibrate([[0, 10], [116, 24]], systemClock);
    expect(asked(shaken)).toEqual([[10, 106, 24]]);
  });

  test.skipIf(!('vibrate' in navigator))('geç başlayan desen beklerken kesilirse hiç gelmez', async () => {
    await tap();
    const shaken = spy();
    const drop = vibrate([[80, 20]], systemClock)!;
    drop();
    await wait(150);
    expect(asked(shaken)).toEqual([]);
  });

  test.skipIf(!('vibrate' in navigator))('yeni desen eskisinin yerine geçer: eskiyi bırakmak yeniyi kesmez, bekleyeni diriltmez', async () => {
    await tap();
    const shaken = spy();
    const old = vibrate([[60, 20]], systemClock)!;
    vibrate([[0, 14]], systemClock);
    old();
    await wait(120);
    expect(asked(shaken)).toEqual([[14]]);
    expect(shaken.mock.lastCall).toEqual([[14]]);
  });

  test.skipIf(!('vibrate' in navigator))('geç başlayan desen süreni kendisi susturmaz: kesen, zaman çizgisidir', async () => {
    await tap();
    const shaken = spy();
    const old = vibrate([[0, 10], [100, 24]], systemClock)!;
    vibrate([[40, 20]], systemClock);
    expect(shaken.mock.calls).toEqual([[[10, 90, 24]]]);
    old();
    expect(shaken.mock.lastCall).toEqual([0]);
    await wait(100);
    expect(shaken.mock.lastCall).toEqual([[20]]);
  });
});

describe('eksik tarayıcı', () => {
  test('Web Audio yoksa efekt anahtarı çıkmaz, istek hata vermez', () => {
    window.AudioContext = undefined as unknown as typeof AudioContext;
    try {
      const player = open({ effects: true });
      expect(player.settings.channels).not.toContain('effects');
      expect(player.play('correct')).toBe(0);
      player.settings.preview('effects');
      createMusic(player).start(musicNames[0]);
      player.settings.set({ music: true });
    } finally {
      window.AudioContext = Watched;
    }
  });
  test('titreşim işlevi yoksa (Safari) anahtar çıkmaz, istek hata vermez', () => {
    const own = Object.getOwnPropertyDescriptor(Navigator.prototype, 'vibrate');
    if (own) delete (Navigator.prototype as Partial<Navigator>).vibrate;
    try {
      const player = open({ haptics: true });
      expect(player.settings.channels).not.toContain('haptics');
      expect(player.play('press')).toBe(0);
      player.settings.preview('haptics');
    } finally {
      if (own) Object.defineProperty(Navigator.prototype, 'vibrate', own);
    }
  });
});
