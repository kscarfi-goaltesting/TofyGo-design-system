// Token bağı, ses ve titreşim: tek his ya da tek ses dosyası değişince yalnızca onu isteyen anlar değişir. Renk ve ölçülerin eşi: packages/tokens/test/reach.test.ts.
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import { playerFiles } from '../build/sound.ts';
import { brandIds, readBrand, type Brand } from '../build/read.ts';

const devices = ['web', 'ios', 'android'] as const;
type Beats = [number, unknown][];
interface Generated extends Record<(typeof devices)[number], Record<string, Beats>> {
  feelOf: Record<string, string>;
  sounds: Record<string, { files?: string[] }>;
}

const temp = mkdtempSync(join(tmpdir(), 'ds-reach-'));
after(() => rmSync(temp, { recursive: true, force: true }));

/** Dosyası anın adını taşıyan ses adını yazmaz. */
const filesOf = (moment: string, own: { files?: string[] }) => own.files ?? [moment];

/** Uygulamaya giden dosyalardan, her anın bir cihazda ne duyurduğu ve ne hissettirdiği. */
async function heard(brand: Brand) {
  const files = playerFiles(brand);
  const code = (await import(`data:text/javascript,${encodeURIComponent(files.get('index.js') as string)}`)) as Generated;
  const bytes = (path: string) => Buffer.from(files.get(path) as Uint8Array).toString('base64');
  const feel = Object.fromEntries(devices.map((device) => [device, new Map(Object.entries(code.feelOf).map(([moment, name]) => [moment, JSON.stringify(code[device][name])]))]));
  const sound = {
    web: new Map(Object.entries(code.sounds).map(([moment, own]) => [moment, filesOf(moment, own).map((file) => files.get(`data/sound/${file}.js`)).join()])),
    native: new Map(Object.entries(code.sounds).map(([moment, own]) => [moment, filesOf(moment, own).map((file) => bytes(`assets/sound/${file}.m4a`)).join()])),
  };
  return { feel, sound };
}
const changed = (before: Map<string, unknown>, now: Map<string, unknown>) => [...before.keys()].filter((name) => before.get(name) !== now.get(name)).sort();

for (const id of brandIds()) {
  const brand = readBrand(id);
  if (!brand.haptics && !brand.sounds) continue;
  describe(id, async () => {
    const before = await heard(brand);
    if (brand.haptics)
      test(`titreşim: ${Object.keys(brand.haptics.feels).length} hissin her biri yalnızca kendi anlarını değiştirir`, async () => {
        for (const [name, feel] of Object.entries(brand.haptics!.feels)) {
          const later = Object.fromEntries(devices.map((device) => [device, (feel[device] as Beats).map(([at, how]) => [at + 1, how])]));
          const now = await heard({ ...brand, haptics: { ...brand.haptics!, feels: { ...brand.haptics!.feels, [name]: later as unknown as typeof feel } } });
          const wanted = Object.entries(brand.haptics!.moments).filter(([, own]) => own === name).map(([moment]) => moment).sort();
          assert.ok(wanted.length > 0, `${name} hissini isteyen an yok`);
          for (const device of devices) assert.deepEqual(changed(before.feel[device]!, now.feel[device]!), wanted, `${name}, ${device}`);
          assert.deepEqual(changed(before.sound.web, now.sound.web), [], `${name} hissi değişince ses değişti`);
        }
      });
    if (brand.sounds)
      test('ses: her dosya yalnızca kendi anlarını değiştirir', async () => {
        const recordings = new Set(Object.values(brand.sounds!).flatMap(({ files }) => files));
        for (const file of recordings) {
          const other = join(temp, `${id}-${file}.m4a`);
          writeFileSync(other, `başka bir ses: ${file}`);
          const now = await heard({ ...brand, path: (...parts) => (parts.join('/') === `sounds/${file}.m4a` ? other : brand.path(...parts)) });
          const wanted = Object.entries(brand.sounds!).filter(([, { files }]) => files.includes(file)).map(([moment]) => moment).sort();
          for (const side of ['web', 'native'] as const) assert.deepEqual(changed(before.sound[side], now.sound[side]), wanted, `${file}, ${side}`);
          for (const device of brand.haptics ? devices : []) assert.deepEqual(changed(before.feel[device]!, now.feel[device]!), [], `${file} değişince titreşim değişti`);
        }
      });
  });
}
