// Adlar, dosyalar ve paketin verdiği çizimler birbirini tutuyor mu? Her markanın paketi ayrı denetlenir.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { appIcons, familiesOf } from '../../brand/build/art.ts';
import { draftMark } from '../../brand/build/city.ts';
import { brandIds, readBrand } from '../../brand/build/read.ts';
import { flatten, parsePath } from '../../icons/build/lib/path.ts';
import { loadersOf, packs } from './packs.ts';

const keys = (record: object | undefined): string[] => Object.keys(record ?? {});
/** Pakete giren çizim: taslağın imzası marka klasöründe kalır. */
const shipped = (svg: Buffer): Buffer => Buffer.from(svg.toString('utf8').replace(draftMark, ''));
/** Yolun kapladığı biçimler, yazılış sırasından bağımsız. */
const shapesIn = (d: string): string[] =>
  flatten(parsePath(d))
    .map((polygon) => polygon.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '))
    .sort();
/** Damga ve şehir kesiti şehrin verisiyle istenir; markanın çizmediği şehirde boş döner. */
const cityFamilies = ['stamp', 'printed-stamp', 'city-view'];
const filesIn = (dir: string): string[] =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)))
    .sort();

for (const { name: pack, brand, dir, web: { art } } of packs) {
  const { pictures, logo, character, fonts } = brand;
  const families = familiesOf(brand);
  const read = (path: string): Buffer => readFileSync(join(dir, path));

  test(`${pack}: ad listeleri marka dosyalarındakidir, olmayan parçanınki boştur`, () => {
    const lists = {
      cityNames: keys(pictures.cities),
      firstCities: pictures.firstCities,
      sceneNames: keys(pictures.scenes),
      wordNames: keys(pictures.words),
      logoNames: keys(logo.colors),
      lockupNames: logo.lockups,
      neighbourNames: keys(pictures.neighbours),
      poseNames: keys(character?.poses),
      patternNames: pictures.patterns ?? [],
      windowNames: pictures.windows ?? [],
      arrowNames: pictures.arrows ?? [],
      teachingNames: keys(pictures.teaching),
    };
    for (const [list, names] of Object.entries(lists)) assert.deepEqual(art[list as keyof typeof lists], names, list);
    const records = { cities: 'cityNames', scenes: 'sceneNames', words: 'wordNames', logos: 'logoNames', neighbours: 'neighbourNames', poses: 'poseNames', arrows: 'arrowNames', teachingPictures: 'teachingNames' } as const;
    for (const [record, list] of Object.entries(records)) assert.deepEqual(keys(art[record as keyof typeof records]), lists[list], record);
    for (const frame of Object.values(art.teachingSeries).flat()) assert.ok(lists.teachingNames.includes(frame), frame);
  });

  test(`${pack}: her adın bir çizimi ve veri modülü var, fazladan dosya yok`, () => {
    const drawn = families.flatMap(({ name: family, names, pixels, inline, webOnly }) =>
      names.flatMap((name) => [`assets/${family}/${name}.${pixels ? 'webp' : 'svg'}`, ...(pixels || webOnly ? [] : [`assets/native/${family}/${name}.webp`]), ...(inline ? [] : [`data/${family}/${name}.js`])]),
    );
    const written = fonts.faces.flatMap(({ file }) => [`assets/font/${file}.woff2`, `assets/font/${file}-ext.woff2`, `assets/font/native/${file}.ttf`]);
    const icons = appIcons.filter((file) => brand.has('app-icon', file)).map((file) => `assets/app-icon/${file}`);
    const code = ['files.d.ts', 'files.js', 'index.d.ts', 'index.js', ...['extra.d.ts', 'extra.js', 'extra.web.js', 'index.d.ts', 'index.js', 'web.js'].map((file) => `native/${file}`)];
    assert.deepEqual(filesIn(dir), [...drawn, ...written, ...icons, ...code, 'LICENSE-THIRD-PARTY.md', 'assets/font/fonts.css'].sort());
  });

  test(`${pack}: yüklenen çizim marka klasöründeki dosyadır; çizilmemiş ad hata verir, çizilmemiş şehir boş döner`, async () => {
    const loaders = loadersOf(art);
    const later = families.filter(({ inline }) => !inline);
    assert.deepEqual(later.map((family) => family.name).sort(), keys(loaders).sort());
    for (const { name: family, from, names, files, pixels } of later) {
      for (const name of names) {
        const file = readFileSync(brand.path(from, `${files?.[name] ?? name}.${pixels ? 'webp' : 'svg'}`));
        const own = pixels ? file : shipped(file);
        const value = await loaders[family]!(name);
        assert.equal(value, pixels ? `data:image/webp;base64,${own.toString('base64')}` : own.toString('utf8'), `${family}/${name}`);
        assert.deepEqual(read(`assets/${family}/${name}.${pixels ? 'webp' : 'svg'}`), own, `${family}/${name}`);
      }
      if (cityFamilies.includes(family)) assert.equal(await loaders[family]!('olmayan-ad'), '', family);
      else await assert.rejects(loaders[family]!('olmayan-ad'), /"olmayan-ad" bu markada çizilmemiş/, family);
    }
    for (const [name, svg] of Object.entries(art.arrows)) assert.equal(svg, readFileSync(brand.path('pictures/arrow', `${name}.svg`), 'utf8'), name);
  });

  test(`${pack}: logolar marka klasöründeki dosyayla aynı harfler ve renklerdir`, () => {
    const parts = (svg: string): unknown => ({
      viewBox: /viewBox="([^"]+)"/.exec(svg)?.[1],
      paths: [...svg.matchAll(/<path ([^>]+)\/>/g)].map(([, attributes]) => Object.fromEntries([...attributes!.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, name === 'd' ? shapesIn(value!) : value]))),
    });
    for (const [name, svg] of Object.entries(art.logos)) assert.deepEqual(parts(svg), parts(readFileSync(brand.path('logo', `${name}.svg`), 'utf8')), name);
  });

  test(`${pack}: svgToUrl metni kayıpsız taşır`, async () => {
    const all = [...Object.values(art.logos), ...Object.values(art.arrows), ...(await Promise.all(art.lockupNames.map(art.loadLockup))), ...(await Promise.all(art.cityNames.map((city) => art.loadPrintedStamp(city))))];
    for (const svg of all) {
      const url = art.svgToUrl(svg);
      assert.doesNotMatch(url, /["#<>\n]/);
      assert.equal(decodeURIComponent(url.slice(url.indexOf(',') + 1)), svg);
    }
  });
}

for (const id of brandIds()) {
  test(`${id}: marka klasöründe adı olmayan çizim yok`, () => {
    const brand = readBrand(id);
    const known = familiesOf(brand).flatMap(({ from, names, files, pixels, webOnly }) =>
      [...new Set(names.map((name) => files?.[name] ?? name))].flatMap((name) => [...(pixels ? [] : ['svg']), ...(webOnly ? [] : ['webp'])].map((type) => `${from}/${name}.${type}`)),
    );
    const found = ['pictures', 'logo', 'character/pose'].flatMap((folder) => (brand.has(folder) ? filesIn(brand.path(folder)).map((file) => `${folder}/${file}`) : []));
    assert.deepEqual(found.filter((file) => !file.endsWith('.json')).sort(), known.sort());
  });
}
