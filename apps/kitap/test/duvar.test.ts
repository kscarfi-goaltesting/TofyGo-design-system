// Önizleme duvarı: her bileşen bir kart, her kesimde parçanın kendisi. Yeni bileşen duvarı bozmaz, eksiği söylenir.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { components, root, type Component } from '../../../scripts/lib/components.ts';
import { cutOut, wallPage, withCuts, withWall } from '../src/duvar.ts';
import { cropNotes, cropOf, drawnIn, measured } from '../src/kesimler.ts';
import { read } from '../src/kitap.ts';
import { render } from '../src/markdown.ts';

const { pages, byPath } = read();
const html = withWall(render(pages.find(({ path }) => path === wallPage)!, byPath, '../').html, '../');
const cards = [...html.matchAll(/<li data-id="([\w-]+)" data-kitle="([\w ]+)"><a class="oge" href="\.\.\/bilesenler\/([\w-]+)\/">/g)];
const lines = [...html.matchAll(/<tr data-id="([\w-]+)" data-kitle="([\w ]+)">/g)];
const button = components.find(({ id }) => id === 'button')!;
/** Sayfası olan, ama satırı ve görseli henüz olmayan bileşen. */
const fresh: Component = { ...button, id: 'yeni-parca' };

test('her bileşenin bir kartı ve listede bir satırı var, ikisi aynı kitleye yazılı', () => {
  const ids = components.map(({ id }) => id).sort();
  assert.deepEqual(cards.map(([, id]) => id).sort(), ids);
  assert.deepEqual(lines.map(([, id]) => id).sort(), ids);
  assert.ok(cards.every(([, id, , path]) => id === path || path === undefined));
  const listed = new Map(lines.map(([, id, audience]) => [id, audience]));
  assert.deepEqual(cards.filter(([, id, audience]) => listed.get(id) !== audience).map(([, id]) => id), []);
});

test('sayılar kartlardan sayılır: bölümde ve süzgeçte', () => {
  const inGroups = [...html.matchAll(/<h2><a [^>]*>.*?<span class="duvar__sayi">(\d+)<\/span>/g)].reduce((sum, [, number]) => sum + Number(number), 0);
  assert.equal(inGroups, components.length);
  const choice = (key: string) => Number(new RegExp(`data-kitle-sec="${key}"[^>]*>[^<]*<span class="duvar__sayi">(\\d+)`).exec(html)![1]);
  assert.equal(choice(''), components.length);
  for (const [key, kind] of [['cocuk', 'child'], ['yetiskin', 'adult']] as const) assert.equal(choice(key), components.filter(({ audience }) => audience.includes(kind)).length, key);
});

test('kesimde parçanın kendisi görünür: görselin dolu yeri kutunun içindedir', () => {
  const lost = components.flatMap((component) => {
    const crop = cropOf(component);
    if (!crop) return [];
    const [left, top, right, bottom] = drawnIn(readFileSync(`${root}kitap/.gitbook/assets/${crop.picture}.png`));
    const width = crop.box[0] / crop.scale;
    const [x, y, height] = [-crop.x * width, -crop.y * width, (width * 2) / 3];
    const shown = Math.max(0, Math.min(right, x + width) - Math.max(left, x)) * Math.max(0, Math.min(bottom, y + height) - Math.max(top, y));
    // Büyük parçanın bir bölümü, küçük parçanın tamamı görünür. Alçak parçanın altında kendi zemini sürer.
    const share = shown / Math.min((right - left) * (bottom - top), width * height);
    return share < 0.4 ? [`${component.id}: %${Math.round(share * 100)}`] : [];
  });
  assert.deepEqual(lost, []);
});

test('bölüm sayfasının kartı duvardaki kesimi taşır: kapalı duran parça orada da açık görünür', () => {
  const up = '../../';
  const wrong: string[] = [];
  let checked = 0;
  for (const page of pages.filter(({ path }) => path.startsWith('bilesenler/grup-'))) {
    const drawn = withCuts(render(page, byPath, up).html, up);
    for (const [, id, picture] of drawn.matchAll(/<a class="kart"[^>]* href="[^"]*bilesenler\/([\w-]+)\/">(<span class="kesim[\s\S]*?<\/span>)?/g)) {
      const component = components.find((one) => one.id === id)!;
      checked++;
      if (picture !== cutOut(up, component)) wrong.push(`${page.path}: ${id}`);
      // Kitabı GitBook'ta okuyan da aynı resmi görür: kapak Markdown'da yazar.
      if (!page.source.includes(`assets/${cropOf(component)!.picture}.png">`)) wrong.push(`${page.path}: ${id} kapağı duvardaki resim değil`);
    }
  }
  assert.equal(checked, components.length);
  assert.deepEqual(wrong, []);
});

test('kesimi olmayan bileşenin yerinde bölümünün damgası durur ve önerilen satırı söylenir', () => {
  assert.equal(cropOf(fresh), undefined);
  const card = cutOut('', fresh);
  assert.match(card, /^<span class="kesim kesim--damga"><span class="damga"[^>]*data-ton="[\w]+"/);
  assert.doesNotMatch(card, /<img/);
  const known = cropNotes().length;
  const notes = cropNotes([...components, fresh]);
  assert.equal(notes.length, known + 1);
  assert.ok(notes.includes('Button: görseli yok (kapak/yeni-parca--primary-dar.png), önce çekin'), notes.join('\n'));
  // Görseli olanın satırı kapağından ölçülür: olduğu gibi tabloya yapıştırılır.
  assert.match(measured(button), /^'button': \[-?\d+, -?\d+, 204\],$/);
  // Silinen bileşenin satırı da söylenir.
  assert.ok(cropNotes(components.filter(({ id }) => id !== 'button')).some((note) => note.startsWith('button: ')));
});

test('kesim tablosu 12 KB’ı, görseli ekran dışındaki kart yükü geçmez', () => {
  assert.ok(statSync(`${root}apps/kitap/src/kesimler.ts`).size <= 12 * 1024);
  const pictures = [...html.matchAll(/<span class="kesim"[\s\S]*?<\/span>/g)].flatMap(([crop]) => crop.match(/<img [^>]*>/g)!);
  assert.ok(pictures.length >= components.length);
  assert.deepEqual(pictures.filter((image) => !image.includes('loading="lazy"') || !/width="\d+" height="\d+"/.test(image)), []);
});
