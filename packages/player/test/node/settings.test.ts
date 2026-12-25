// Ayarlar: üç kanal kapalı başlar, kapalı kanal hiçbir şey yüklemez, "Dene" kapalıyken de çalar.
import { createSoundGate, systemClock } from '@ds/core';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { createPlayer as createWebPlayer } from '../../src/index.ts';
import { sounds, web } from '../../src/data.ts';
import { buildPlayer, insideOf, type PlayerOptions } from '../../src/player.ts';
import { rare, stopFade } from '../../src/rules.ts';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

/** `loadTime` verilirse dosya istenince iner ve bu kadar sürer, ms. */
function build(options?: PlayerOptions, loadTime?: number) {
  const ready = new Set<string>();
  // Ses kapanınca yoldaki dosya da, inmiş olanlar da bırakılır.
  let round = 0;
  const calls = { opened: [] as (readonly string[])[], closed: 0, loaded: [] as string[], heard: [] as string[], faded: [] as number[], felt: 0 };
  const gate = createSoundGate();
  const player = buildPlayer(
    {
      sound: {
        open: (files) => void calls.opened.push(files),
        close: () => {
          calls.closed++;
          round++;
          ready.clear();
        },
        load: (file) => {
          calls.loaded.push(file);
          const mine = round;
          return loadTime === undefined ? Promise.resolve() : new Promise<void>((done) => setTimeout(() => (mine === round && ready.add(file), done()), loadTime));
        },
        play: (file) => (loadTime !== undefined && !ready.has(file) ? undefined : (calls.heard.push(file), { late: 0, fade: (ms) => void calls.faded.push(ms) })),
      },
      haptic: () => (calls.felt++, () => {}),
      feels: web,
    },
    options,
    systemClock,
    gate,
  );
  return { player, calls, gate };
}

test('üç kanal da kapalı başlar; hiçbir şey yüklenmez, çalmaz, titremez', () => {
  const { player, calls } = build();
  expect(player.settings.get()).toEqual({ effects: false, haptics: false, music: false });
  expect(player.play('correct')).toBe(0);
  expect(calls).toMatchObject({ opened: [], loaded: [], heard: [], felt: 0 });
});

test('saklanan seçimle açılır; tanınmayan değer kapalı sayılır', () => {
  const { player, calls } = build({ settings: { effects: true, haptics: undefined } });
  expect(player.settings.get()).toEqual({ effects: true, haptics: false, music: false });
  expect(calls.opened).toHaveLength(1);
});

test('efekt açılınca yükler, kapanınca bırakır', () => {
  const { player, calls } = build();
  const closed = calls.closed;
  player.settings.set({ effects: true });
  expect(calls.opened).toHaveLength(1);
  player.play('correct');
  player.settings.set({ effects: false });
  expect(calls.closed).toBe(closed + 1);
  expect(calls.faded).toEqual([stopFade]);
});

test('açılış sesi ilk yüklenir, reklam imzaları hiç yüklenmez', () => {
  const { calls } = build({ settings: { effects: true } });
  const [files = []] = calls.opened;
  expect(files.slice(0, sounds['app-open']!.files.length)).toEqual(sounds['app-open']!.files);
  for (const name of rare) for (const file of sounds[name]?.files ?? []) expect(files).not.toContain(file);
  expect(new Set(files).size).toBe(files.length);
  // İmzalar dışında her sesin her çeşidi listededir.
  const wanted = Object.entries(sounds).flatMap(([name, sound]) => ((rare as readonly string[]).includes(name) ? [] : sound.files));
  expect([...files].sort()).toEqual([...new Set(wanted)].sort());
});

test('istenen sesin bütün çeşitleri yüklenir; efekt kapalıyken bir şey inmez', async () => {
  const { player, calls } = build();
  await player.load('correct');
  expect(calls.loaded).toEqual([]);
  player.settings.set({ effects: true });
  await player.load('correct');
  await player.load('danger');
  expect(calls.loaded).toEqual(sounds.correct!.files);
});

test('yalnızca gerçek değişiklik haber verilir, saklanacak değer üç kanalı da taşır', () => {
  const onSettingsChange = vi.fn();
  const { player } = build({ onSettingsChange });
  const heard = vi.fn();
  const leave = player.settings.subscribe(heard);
  const first = player.settings.get();
  player.settings.set({ haptics: false });
  expect(player.settings.get()).toBe(first);
  player.settings.set({ haptics: true });
  expect(onSettingsChange.mock.calls).toEqual([[{ effects: false, haptics: true, music: false }]]);
  expect(heard).toHaveBeenCalledTimes(1);
  leave();
  player.settings.set({ haptics: false });
  expect(heard).toHaveBeenCalledTimes(1);
});

test('kelime ya da kayıt başlayınca süren an söner', () => {
  const { player, calls, gate } = build({ settings: { effects: true, haptics: true } });
  player.play('city-done');
  gate.speak(() => {});
  expect(calls.faded).toEqual([stopFade]);
  expect(player.play('correct')).toBe(0);
});

test('"Dene" kapalı kanalı duyurur ya da hissettirir, ayarı açmaz', async () => {
  const { player, calls } = build({}, 300);
  // Dosya yoldayken söz döner, ses başlayınca süresiyle biter: buton o ana kadar bekler.
  const sample = player.settings.preview('effects');
  expect(calls.heard).toEqual([]);
  await vi.advanceTimersByTimeAsync(300);
  await expect(sample).resolves.toBe(Math.ceil(sounds['app-open']!.ends));
  expect(calls.loaded).toEqual([sounds['app-open']!.files[0]]);
  expect([calls.heard.length, calls.felt]).toEqual([1, 0]);
  expect(player.settings.preview('haptics')).toBeGreaterThan(0);
  expect([calls.heard.length, calls.felt]).toEqual([1, 1]);
  expect(player.settings.get()).toEqual({ effects: false, haptics: false, music: false });
  // Örnek bitince yüklenen dosya bırakılır.
  const closed = calls.closed;
  await vi.advanceTimersByTimeAsync(5000);
  expect(calls.closed).toBeGreaterThan(closed);
});

test('ekran örneği beklerken kapanırsa ses de kapanır, örnek sonradan çalmaz', async () => {
  const { player, calls } = build({}, 300);
  const sample = player.settings.preview('effects');
  await vi.advanceTimersByTimeAsync(100);
  const closed = calls.closed;
  player.stop();
  await vi.advanceTimersByTimeAsync(5000);
  await expect(sample).resolves.toBe(0);
  expect(calls.heard).toEqual([]);
  expect(calls.closed).toBeGreaterThan(closed);
});

test('geç inen örnek, ayar değişmişse ya da başka örnek istenmişse sonradan çalmaz', async () => {
  const { player, calls } = build({}, 5000);
  const first = player.settings.preview('effects');
  await vi.advanceTimersByTimeAsync(1000);
  player.settings.preview('haptics');
  await vi.advanceTimersByTimeAsync(5000);
  await expect(first).resolves.toBe(0);
  expect(calls.heard).toEqual([]);
});

test('saklama hata verirse seçim yine geçerlidir, hata bildirilir', () => {
  const full = () => {
    throw new Error('bellek dolu');
  };
  const { player } = build({ onSettingsChange: full });
  const told = vi.fn();
  player.settings.subscribe(told);
  player.settings.set({ effects: true });
  expect(player.settings.get().effects).toBe(true);
  expect(told).toHaveBeenCalledTimes(1);
  expect(() => vi.advanceTimersByTime(0)).toThrow('bellek dolu');
});

test('örnek çalarken kelime başlarsa örnek de susar', async () => {
  const { player, calls, gate } = build();
  player.settings.preview('effects');
  await vi.advanceTimersByTimeAsync(10);
  gate.speak(() => {});
  expect(calls.faded).toEqual([stopFade]);
});

test('müzik kanalı ancak müzik bağlanınca listeye girer', () => {
  const { player } = build();
  expect(player.settings.channels).toEqual(['effects', 'haptics']);
  const preview = vi.fn(() => 4000);
  const seen = vi.fn();
  const before = player.settings.get();
  player.settings.subscribe(seen);
  insideOf(player).addMusic(preview, () => {});
  expect(player.settings.channels).toEqual(['effects', 'haptics', 'music']);
  // Açık duran ayar ekranı yeniden çizilsin diye değer nesnesi yenilenir.
  expect(seen).toHaveBeenCalledTimes(1);
  expect(player.settings.get()).not.toBe(before);
  expect(player.settings.get()).toEqual(before);
  expect(player.settings.preview('music')).toBe(4000);
  expect(preview).toHaveBeenCalledTimes(1);
});

test('sunucuda kurulur: kanal yoktur, hiçbir çağrı hata vermez', () => {
  const player = createWebPlayer({ settings: { effects: true, haptics: true, music: true } });
  expect(player.settings.channels).toEqual([]);
  // İçerik var, cihaz yapamıyor: ayarda adları durur.
  expect(player.settings.missing).toEqual(['effects', 'haptics']);
  expect(player.play('correct')).toBe(0);
  player.settings.preview('effects');
  player.settings.preview('haptics');
  player.settings.preview('music');
  player.stop();
});
