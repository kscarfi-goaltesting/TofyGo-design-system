// Telefonun oynatıcısı, iki telefonun ses ve titreşim motoru gibi davranan sahtelerle.
import { afterEach, describe, expect, test, vi } from 'vitest';
import { feelOf, android as androidFeels, ios as iosFeels, sounds } from '../../src/data.ts';
import { cutFade, stopFade } from '../../src/rules.ts';
import { freshPackage, loadTime, phoneOf, seekTime } from './phones.ts';

afterEach(() => void vi.useRealTimers());

const files = Object.values(sounds).flatMap((sound) => sound.files);
const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);
/** Bütün dosyaların yüklenmesine yeten süre. */
const loaded = () => pass(files.length * loadTime + 100);
const fileOf = (name: keyof typeof sounds, turn = 0) => sounds[name]!.files[turn]!;

async function open(os: 'ios' | 'android', { on = { effects: true, haptics: true }, ...options } = {} as Parameters<typeof phoneOf>[1] & { on?: object }) {
  const phone = phoneOf(os, { files, ...options });
  const { createPlayer, soundGate } = await freshPackage();
  return { phone, player: createPlayer({ settings: on }), gate: soundGate };
}

describe.each(['ios', 'android'] as const)('%s: ses', (os) => {
  test('kapalıyken hiçbir dosya yüklenmez, yalnızca kelime sessizde de duyulsun diye ayar açılır', async () => {
    const { phone, player } = await open(os, { on: {} });
    await loaded();
    expect(player.play('press')).toBe(0);
    expect(phone.players).toEqual([]);
    expect(phone.modes.map(({ silent }) => silent)).toEqual([true]);
  });

  test('açılınca sırayla yüklenir, bir dosyanın bir oynatıcısı olur, sayısı sınırlıdır', async () => {
    const { phone } = await open(os);
    expect(phone.players).toHaveLength(1);
    await loaded();
    const names = phone.players.map(({ file }) => file);
    expect(new Set(names).size).toBe(names.length);
    expect(names.length).toBe(30);
    expect(names[0]).toBe(fileOf('app-open'));
  });

  test('ilk çalış da yinelenen çalış da aynı çağrıda başlar, oynatıcı yeniden kurulmaz', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const [press, count] = [phone.of(fileOf('press')), phone.players.length];
    for (let turn = 1; turn <= 3; turn++) {
      const now = Date.now();
      expect(player.play('press')).toBeGreaterThanOrEqual(sounds.press!.ends);
      expect(press.starts.at(-1)).toBe(now);
      await pass(sounds.press!.ends);
      press.finish();
      // Kendini başa sarar ve orada sessiz bekler.
      await pass(seekTime + 200);
      expect([press.playing, press.position]).toEqual([false, 0]);
    }
    expect(press.starts).toHaveLength(3);
    expect(phone.players).toHaveLength(count);
  });

  test('çalarken yeniden istenen ses başa sarılır, sarma bitince başlar', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const press = phone.of(fileOf('press'));
    player.play('press');
    await pass(80);
    const again = Date.now();
    player.play('press');
    await pass(200);
    expect(press.starts).toHaveLength(2);
    expect(press.starts[1]! - again).toBe(seekTime);
    expect(press.volume).toBe(1);
  });

  test('gelen an öncekini söndürür ve başa sarar', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const press = phone.of(fileOf('press'));
    player.play('press');
    await pass(60);
    player.play('correct');
    await pass(cutFade / 2);
    expect(press.volume).toBeGreaterThan(0);
    expect(press.volume).toBeLessThan(1);
    await pass(cutFade / 2);
    expect([press.volume, press.playing]).toEqual([0, false]);
    const correct = phone.of(fileOf('correct'));
    expect([correct.playing, correct.volume]).toEqual([true, 1]);
    await pass(500);
    player.play('press');
    expect([press.playing, press.volume]).toEqual([true, 1]);
  });

  test('hareket azaltılınca ses ilk vuruşundan başlar, bitince de orada bekler', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const [done, first] = [phone.of(fileOf('city-done')), sounds['city-done']!.first!];
    const asked = Date.now();
    player.play('city-done', true);
    await pass(seekTime);
    expect([done.playing, done.position]).toEqual([true, first / 1000]);
    expect(done.starts).toEqual([asked + seekTime]);
    await pass(sounds['city-done']!.ends);
    done.finish();
    await pass(seekTime + 200);
    // Yeri hazırdır: ikinci kez beklemeden başlar.
    const again = Date.now();
    player.play('city-done', true);
    expect(done.starts.at(-1)).toBe(again);
  });

  test('sarma sürerken yeri değişen ses yanlış yerden başlamaz', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const [done, first] = [phone.of(fileOf('city-done')), sounds['city-done']!.first!];
    player.play('city-done');
    await pass(100);
    player.stop();
    await pass(stopFade + seekTime / 2);
    player.play('city-done', true);
    await pass(2 * seekTime);
    expect([done.playing, done.position]).toEqual([true, first / 1000]);
  });

  test('kelime başlayınca süren ses 60 ms içinde söner', async () => {
    const { phone, player, gate } = await open(os);
    await loaded();
    player.play('city-done');
    await pass(300);
    const done = gate.speak(() => {});
    await pass(stopFade);
    expect(phone.of(fileOf('city-done')).playing).toBe(false);
    done();
  });

  test('yüklenmemiş ses beklenmez, titreşim yine gelir', async () => {
    const { phone, player } = await open(os);
    expect(player.play('press')).toBeGreaterThan(0);
    expect(phone.hits).toHaveLength(1);
    await loaded();
    // Geç yüklenen ses sonradan kendiliğinden çalmaz.
    expect(phone.of(fileOf('press')).starts).toEqual([]);
  });

  test('açılamayan dosya bırakılır, sonraki istekte yeniden denenir', async () => {
    const { phone, player } = await open(os, { on: { effects: true } });
    phone.broken.add(fileOf('press'));
    await loaded();
    expect(phone.of(fileOf('press')).released).toBe(true);
    expect(player.play('press')).toBe(0);
    await pass(loadTime);
    phone.broken.clear();
    // Bu istek sessiz geçer ama dosyayı yükler.
    expect(player.play('press')).toBe(0);
    await pass(loadTime);
    expect(player.play('press')).toBeGreaterThan(0);
  });

  test('sırada yeri olmayan ses istenince yüklenir, yer açmak için en eskisi bırakılır', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const rest = Object.values(sounds).flatMap((sound) => sound.files).filter((file) => !phone.players.some((each) => each.file === file));
    expect(rest.length).toBeGreaterThan(4);
    const names = Object.keys(sounds).filter((name) => sounds[name as 'press']!.files.some((file) => rest.includes(file))) as (keyof typeof sounds)[];
    for (const name of names) {
      player.play(name);
      await pass(3000);
    }
    expect(phone.players.filter(({ released }) => !released).length).toBeLessThanOrEqual(34);
  });

  test('önce yüklenen ses, sırada yeri olmasa da ilk istekte duyulur', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const file = fileOf('character-walk');
    expect(phone.players.some((one) => one.file === file)).toBe(false);
    const job = player.load('character-walk');
    await pass(loadTime);
    await job;
    expect(player.play('character-walk')).toBeGreaterThan(0);
    expect(phone.of(file).starts).toHaveLength(1);
    // Hazır olan ses beklemeden biter: düğmenin az önce istediği an ikinci kez çalmaz.
    player.play('press');
    await player.load('press');
    player.play('press');
    expect(phone.of(fileOf('press')).starts).toHaveLength(1);
  });

  test('kapatılınca her oynatıcı bırakılır', async () => {
    const { phone, player } = await open(os);
    await loaded();
    player.play('correct');
    player.settings.set({ effects: false });
    expect(phone.players.every(({ released }) => released)).toBe(true);
    await pass(1000);
  });

  test('bırakılan oynatıcının yolda kalan sarması ona dokunmaz', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const city = phone.of(fileOf('city-done'));
    city.seekTime = 200;
    player.play('city-done');
    await pass(100);
    player.play('city-done', true);
    await pass(100);
    // Sarma sürerken yer değişti: bitince bir daha sarılacaktı.
    player.play('city-done');
    player.settings.set({ effects: false });
    await pass(1000);
    expect(city.released).toBe(true);
    expect(city.seeks).toBe(1);
  });

  test('arka planda ses başlamaz, süren ses susar', async () => {
    const { phone, player } = await open(os);
    await loaded();
    player.play('city-done');
    await pass(100);
    phone.app('background');
    await pass(1);
    expect(phone.of(fileOf('city-done')).playing).toBe(false);
    phone.hits.length = 0;
    await pass(3000);
    expect(player.play('press')).toBe(0);
    expect(phone.hits).toEqual([]);
  });

  test('arka planda, yerini bırakmakta olan ses de susar', async () => {
    const { phone, player } = await open(os);
    await loaded();
    player.play('skill-reading');
    await pass(110);
    player.play('skill-listening');
    const both = (['skill-reading', 'skill-listening'] as const).map((moment) => phone.of(fileOf(moment)));
    expect(both.map(({ playing }) => playing)).toEqual([true, true]);
    phone.app('background');
    await pass(1);
    expect(both.map(({ playing }) => playing)).toEqual([false, false]);
  });

  test('telefonun kendisi sürdürdüğü ve geç haber verdiği ses sonraki çalışı bozmaz', async () => {
    const { phone, player } = await open(os);
    await loaded();
    const press = phone.of(fileOf('press'));
    // Dönüşte telefon duran oynatıcıyı kendiliğinden çalar, ses sonunda durur.
    press.play();
    await pass(300);
    press.finish();
    await pass(seekTime);
    const now = Date.now();
    player.play('press');
    expect(press.starts.at(-1)).toBe(now);
    // Bir önceki çalışın bitiş haberi yeni başlayan sesi kesmez.
    await pass(5);
    const seeks = press.seeks;
    press.tellLate();
    expect([press.playing, press.seeks]).toEqual([true, seeks]);
  });

  test('efekt açıkken telefonun sessiz tuşu sayılır; kapanınca kelime için ses yine açılır', async () => {
    const { phone, player } = await open(os);
    await loaded();
    expect(phone.modes.at(-1)?.silent).toBe(false);
    player.settings.set({ effects: false });
    await pass(300);
    expect(phone.modes.at(-1)?.silent).toBe(true);
  });
});

describe('titreşim', () => {
  test('iPhone hazır stilleri anın içindeki yerinde verir', async () => {
    const { phone, player } = await open('ios', { on: { haptics: true } });
    player.play('correct');
    // İlk vuruş dokunuşla aynı çağrıdadır.
    expect(phone.hits).toHaveLength(1);
    await pass(1000);
    expect(phone.hits).toEqual(iosFeels[feelOf.correct!]!);
  });

  test('iPhone uyarı titreşimlerini kullanmaz', () => {
    const styles = Object.values(iosFeels).flatMap((beats) => beats.map(([, how]) => how));
    expect(styles.filter((how) => ['error', 'warning', 'success'].includes(how))).toEqual([]);
  });

  test('Android kendi vuruşlarını verir, eski sürümde yerine geçeni', async () => {
    for (const [version, expected] of [
      [35, androidFeels[feelOf.correct!]!.map(([, how]) => how)],
      [29, ['context-click', 'virtual-key']],
    ] as const) {
      vi.setSystemTime(0);
      const { phone, player } = await open('android', { version, on: { haptics: true } });
      player.play('correct');
      await pass(1000);
      expect(phone.hits.map(([, how]) => how)).toEqual(expected);
    }
  });

  test('kesilen anın bekleyen vuruşları gelmez', async () => {
    const { phone, player, gate } = await open('ios', { on: { haptics: true } });
    player.play('city-done');
    await pass(1100);
    const before = phone.hits.length;
    const done = gate.record(() => {});
    await pass(3000);
    expect([before, phone.hits.length]).toEqual([2, 2]);
    done();
  });

  test('iPad titremez, ayarda anahtarı da yoktur', async () => {
    const { phone, player } = await open('ios', { pad: true });
    expect(player.settings.channels).toEqual(['effects']);
    player.play('press');
    expect(phone.hits).toEqual([]);
  });
});
