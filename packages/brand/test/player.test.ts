// Ses, titreşim ve müzik: bozuk marka dosyası derlemeyi durdurur, sağlam olanın vuruşları tek çizgidedir.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { checkBrand } from '../build/check.ts';
import { androidEffects, beatTolerance, checkHaptics, iosStyles, longestWebBeat } from '../build/feel.ts';
import { brandIds, defaultBrand, readBrand, root, type Brand } from '../build/read.ts';
import { outputOf } from '../build/write.ts';
import { momentNames } from '../src/names.ts';

type Haptics = NonNullable<Brand['haptics']>;
const devices = ['web', 'ios', 'android'] as const;

/** Tek hisli küçük bir titreşim dosyası; `change` bir yerini bozar. */
const errorsOf = (change: { feel?: object; moments?: Record<string, string>; sounds?: object }): string[] => {
  const feel = { web: [[0, 10]], ios: [[0, 'light']], android: [[0, 'confirm']], ...change.feel };
  const found: string[] = [];
  checkHaptics({ haptics: { feels: { vur: feel }, moments: change.moments ?? { press: 'vur' } } as unknown as Haptics, sounds: change.sounds as Brand['sounds'] }, (where, message) => void found.push(`${where}: ${message}`));
  return found;
};

describe('titreşim dosyasının denetimi', () => {
  test('sağlam dosyada hata yoktur', () => assert.deepEqual(errorsOf({}), []));
  test('bilinmeyen an', () => assert.match(errorsOf({ moments: { press: 'vur', 'uydurma-an': 'vur' } }).join(), /uydurma-an.*böyle bir an yok/));
  test('olmayan his', () => assert.match(errorsOf({ moments: { press: 'vur', tap: 'cikcik' } }).join(), /"cikcik" diye bir his yok/));
  test('hiçbir anın istemediği his', () => assert.match(errorsOf({ moments: { press: 'baska' } }).join(), /hiçbir an bu hissi istemiyor/));
  test('sırasız vuruş', () => assert.match(errorsOf({ feel: { ios: [[100, 'light'], [40, 'light']] } }).join(), /sırayla yazılır/));
  test('vuruşu olmayan cihaz', () => assert.match(errorsOf({ feel: { android: [] } }).join(), /vuruş yok/));
  test('bilinmeyen stil', () => {
    assert.match(errorsOf({ feel: { ios: [[0, 'buzz']] } }).join(), /"buzz" diye bir vuruş yok/);
    assert.match(errorsOf({ feel: { android: [[0, 'light']] } }).join(), /"light" diye bir vuruş yok/);
  });
  test('uyarı titreşimi hiçbir cihazda kullanılmaz', () => {
    for (const how of ['error', 'warning', 'success']) assert.match(errorsOf({ feel: { ios: [[0, how]] } }).join(), /uyarı titreşimidir/);
    assert.match(errorsOf({ feel: { android: [[0, 'reject']] } }).join(), /uyarı titreşimidir/);
  });
  test('tarayıcıda uğultuya dönen uzun vuruş', () => assert.match(errorsOf({ feel: { web: [[0, longestWebBeat + 1]] } }).join(), /1 ile 60 ms arası/));
  test('sesinden kopuk vuruş', () => {
    const at = (ms: number) => errorsOf({ feel: { ios: [[ms, 'light']] }, sounds: { press: { beats: [0] } } });
    assert.deepEqual(at(beatTolerance), []);
    assert.match(at(beatTolerance + 1).join(), /ios titreşimi 26 ms'de vuruyor, sesin vuruşları 0 ms/);
  });
});

test('şema, denetimin bildiği adları tanır: düzenleyici ile derleme aynı şeyi söyler', () => {
  const { properties } = JSON.parse(readFileSync(join(root, 'packages/brand/schema/haptics.json'), 'utf8')) as {
    properties: { feels: { additionalProperties: { properties: Record<string, { items: { prefixItems: [object, { enum?: string[]; maximum?: number }] } }> } }; moments: { propertyNames: { enum: string[] } } };
  };
  const styleOf = (device: string) => properties.feels.additionalProperties.properties[device]!.items.prefixItems[1];
  assert.deepEqual(styleOf('ios').enum, [...iosStyles]);
  assert.deepEqual(styleOf('android').enum, [...androidEffects]);
  assert.equal(styleOf('web').maximum, longestWebBeat);
  assert.deepEqual(properties.moments.propertyNames.enum, [...momentNames]);
});

test('ses ve müzik listesindeki bozuk satır derlemeyi durdurur', () => {
  const said = (change: (brand: Brand) => void) => {
    const own = readBrand(defaultBrand);
    const brand: Brand = { ...own, sounds: structuredClone(own.sounds), music: structuredClone(own.music) };
    change(brand);
    return checkBrand(defaultBrand, brand).filter(({ level }) => level === 'error').map(({ where, message }) => `${where}: ${message}`).join('\n');
  };
  assert.equal(said(() => {}), '');
  assert.match(said(({ sounds }) => void (sounds!['correct']!.beats = [116, 0])), /`beats` sırayla/);
  assert.match(said(({ sounds }) => void (sounds!['press']!.beats = [99_999])), /`beats` sırayla ve sesin içinde/);
  assert.match(said(({ sounds }) => void (sounds!['step'] = sounds!['press']!)), /yalnızca hissedilir, ses almaz/);
  assert.match(said(({ sounds }) => void (sounds!['uydurma'] = sounds!['press']!)), /böyle bir an yok/);
  assert.match(said(({ sounds }) => void (sounds!['press']!.files = ['olmayan'])), /sounds\/olmayan\.m4a.*dosyası yok/);
  assert.match(said(({ music }) => void (music!['theme']!.file = 'olmayan')), /music\/olmayan\.m4a.*dosyası yok/);
  assert.match(said(({ music }) => void (music!['theme']!.duration = 0)), /bir turun süresini/);
});

for (const id of brandIds()) {
  const { sounds, haptics } = readBrand(id);

  describe(id, () => {
    test('titreşimin her vuruşu sesin bir vuruşuna en çok 25 ms uzaktır', () => {
      const wrong = Object.entries(haptics?.moments ?? {}).flatMap(([moment, feel]) => {
        const beats = sounds?.[moment]?.beats;
        if (!beats) return [];
        return devices.flatMap((device) => haptics!.feels[feel]![device].filter(([at]) => !beats.some((beat) => Math.abs(beat - at) <= beatTolerance)).map(([at]) => `${moment} ${device} ${at}`));
      });
      assert.deepEqual(wrong, []);
    });

    test('hissedilen ve duyulan her anın sesinin vuruşu yazılıdır', () => {
      assert.deepEqual(Object.keys(haptics?.moments ?? {}).filter((moment) => sounds?.[moment] && !sounds[moment].beats?.length), []);
    });

    test('`beat.*` token\'ları sesin vuruşlarıyla aynı yerdedir', () => {
      if (!sounds) return;
      const tokens = JSON.parse(readFileSync(join(outputOf(id, 'tokens'), 'meta.json'), 'utf8')) as { id: string; value: string }[];
      const at = (name: string) => Number.parseFloat(tokens.find((token) => token.id === `beat.${name}`)!.value);
      const wanted: [token: string, moment: string][] = [['skill', 'skill-reading'], ['skill', 'skill-listening'], ['skill', 'skill-speaking'], ['skill', 'skill-writing'], ['task', 'task-done'], ['city', 'city-done'], ['city-rise', 'city-done'], ['city-land', 'city-done']];
      for (const [token, moment] of wanted) {
        const { beats = [] } = sounds[moment] ?? {};
        if (beats.length) assert.ok(beats.includes(at(token)), `beat.${token} ${at(token)} ms, ${moment} vuruşları ${beats.join(', ')}`);
      }
    });

    test('ayrı anlamın ayrı deseni vardır', () => {
      const pattern = (moment: string, device: (typeof devices)[number]) => JSON.stringify(haptics?.feels[haptics.moments[moment] ?? '']?.[device] ?? moment);
      const apart = [['press', 'not-yet'], ['correct', 'not-yet'], ['correct', 'city-done'], ['correct', 'task-done'], ['task-done', 'city-done'], ['press', 'hold'], ['press', 'tap'], ['danger', 'not-yet'], ['danger', 'press'], ['stamp', 'press'], ['switch-on', 'switch-off'], ['skill-reading', 'press'], ['your-turn', 'not-yet']] as const;
      for (const device of devices) for (const [one, other] of apart) assert.notEqual(pattern(one, device), pattern(other, device), `${device}: ${one} ile ${other} aynı hissedilir`);
    });
  });
}
