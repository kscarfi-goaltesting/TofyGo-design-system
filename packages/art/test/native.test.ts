// Telefonun modülleri: adlar web ile aynı mı, dosyalar yerinde mi, uygulamaya ne kadar yük biner? Her markanın paketi ayrı denetlenir.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { webpSize } from '../../brand/build/art.ts';
import { packs, type Pack } from './packs.ts';

const doors = ['index', 'extra'] as const;
type Records<T = string> = Record<string, Record<string, T>>;

const expectedOf = ({ brand, web: { art } }: Pack): Record<(typeof doors)[number], Record<string, readonly string[]>> => ({
  index: {
    stampSources: art.cityNames,
    printedStampSources: art.cityNames,
    sceneSources: art.sceneNames,
    cityViewSources: art.cityNames,
    wordSources: art.wordNames,
    logoSources: art.logoNames,
    lockupSources: art.lockupNames,
    neighbourSources: art.neighbourNames,
    poseSources: art.poseNames,
    patternSources: art.patternNames,
    fontSources: brand.fonts.faces.map(({ file }) => file),
  },
  extra: { emblemWindowSources: art.windowNames, teachingSources: art.teachingNames },
});

/** Modülü Metro'nun çalıştırdığı gibi çalıştırır; `require` dosyanın yolunu geri verir. */
function run<T = string>(file: string): { records: Records<T>; asked: string[] } {
  const asked: string[] = [];
  const code = readFileSync(file, 'utf8')
    .replace(/^import (\w+) from ('[^']+')$/gm, 'const $1 = require($2)')
    .replace(/^export const (\w+) =/gm, 'exports.$1 =');
  const records: Records<T> = {};
  const require = (path: string): string => {
    asked.push(path);
    return path.replace(/^\.\.\//, '');
  };
  runInNewContext(code, { exports: records, require });
  return { records, asked };
}

for (const pack of packs) {
  const { name, dir } = pack;
  const expected = expectedOf(pack);
  const at = (door: string): string => join(dir, 'native', door);
  const filesOf = (door: string): string[] => Object.values(run(at(`${door}.js`)).records).flatMap((items) => Object.values(items));

  test(`${name}: native adlar web ile aynı, her ad kendi dosyasına bağlı`, () => {
    for (const door of doors) {
      const { records } = run(at(`${door}.js`));
      assert.deepEqual(Object.keys(records), Object.keys(expected[door]));
      for (const [record, names] of Object.entries(expected[door])) {
        assert.deepEqual(Object.keys(records[record]!), names, record);
        for (const [item, file] of Object.entries(records[record]!)) {
          assert.match(file, new RegExp(`^assets/[a-z/-]+/${item}\\.(webp|ttf)$`), record);
          assert.ok(existsSync(join(dir, file)), file);
        }
      }
    }
  });

  test(`${name}: Metro ve Jest modülü dosyayı ancak istendiğinde okur`, () => {
    for (const door of doors) {
      const { records, asked } = run(at(`${door}.js`));
      assert.deepEqual(asked, []);
      for (const items of Object.values(records)) for (const item of Object.keys(items)) assert.equal(`../${items[item]}`, asked.at(-1));
      assert.equal(asked.length, Object.values(expected[door]).flat().length);
    }
  });

  test(`${name}: web modülü aynı dosyaları boylarıyla verir`, () => {
    for (const door of doors) {
      const native = run(at(`${door}.js`)).records;
      const web = run<string | { uri: string; width: number; height: number }>(at(door === 'index' ? 'web.js' : 'extra.web.js')).records;
      assert.deepEqual(Object.keys(web), Object.keys(native));
      for (const [record, items] of Object.entries(native)) {
        // Vite dosyayı adresle verir; resmin boyu yanında gelir, fontun boyu yoktur.
        const wanted = Object.entries(items).map(([item, file]) => [item, record === 'fontSources' ? file : { uri: file, ...webpSize(readFileSync(join(dir, file))) }]);
        assert.equal(JSON.stringify(web[record]), JSON.stringify(Object.fromEntries(wanted)), record);
      }
    }
  });

  test(`${name}: tür dosyası bütün adları sayar`, () => {
    for (const door of doors) {
      const types = readFileSync(at(`${door}.d.ts`), 'utf8');
      for (const [record, names] of Object.entries(expected[door])) {
        const body = new RegExp(`const ${record}: Readonly<([\\s\\S]*?)\\n>`).exec(types)?.[1];
        assert.ok(body, record);
        assert.deepEqual([...body.matchAll(/'([^']+)'/g)].map(([, item]) => item), names, record);
        if (!names.length) assert.match(body, /Record< never,/, record);
      }
    }
  });

  test(`${name}: Android kaynak adları çakışmaz`, () => {
    // React Native adı küçük harfe çevirir, harf ve rakam dışındaki işaretleri atar.
    const seen = new Map<string, string>();
    for (const file of doors.flatMap(filesOf)) {
      const id = file.replace(/\.\w+$/, '').toLowerCase().replaceAll('/', '_').replace(/[^a-z0-9_]/g, '');
      assert.equal(seen.get(id), undefined, `${file} ile ${seen.get(id)}`);
      seen.set(id, file);
    }
  });

  test(`${name}: uygulamaya eklenen yük bütçede`, () => {
    const size = (file: string): number => statSync(join(dir, file)).size;
    const total = (door: string): number => filesOf(door).reduce((sum, file) => sum + size(file), 0);
    // Metro `native` kapısından tek ad istense bile hepsini uygulamaya koyar. Karakterin pozları tam ekranda 384 px durur.
    assert.ok(total('index') <= 3_620_000, `native ${total('index')} bayt`);
    assert.ok(total('extra') <= 800_000, `native/extra ${total('extra')} bayt`);
    for (const file of doors.flatMap(filesOf)) assert.ok(size(file) <= 130_000, `${file} ${size(file)} bayt`);
  });
}
