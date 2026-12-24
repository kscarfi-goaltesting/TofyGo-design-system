// Belge sayfalarının ve kitabın birlikte okuduğu kaynaklar: hareket kodu, boy tablosu, kök kodu, konu listesi, ekran okuyucu listesi.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { tabTitle } from '../../docs/.storybook/shell.ts';
import type { ComponentDoc } from '../../docs/src/doc.ts';
import { momentCode, nativeSetup, recipeNames } from '../../docs/src/doc/motion-code.ts';
import { placeNumbers } from '../../docs/src/doc/place.ts';
import { byScale, sizeTable, sizeText, type Token } from '../../docs/src/doc/sizes.ts';
import { forced } from '../../docs/src/doc/states.ts';
import { subjects } from '../../docs/src/pages/screen-reader.ts';
import { rootCode } from '../../../scripts/lib/ai-catalog.ts';
import { components, root } from '../../../scripts/lib/components.ts';
import { checkViews, missingTopics } from '../../../scripts/lib/docs-check.ts';
import { pages } from '../src/sayfalar.ts';

const read = (path: string) => readFileSync(root + path, 'utf8');
const meta = JSON.parse(read('packages/tokens/dist/meta.json')) as Token[];
const docs = await Promise.all(components.map(async ({ name }) => ({ name, doc: ((await import(`${root}apps/docs/src/components/${name}/${name}.doc.ts`)) as { default: ComponentDoc }).default })));
const codes = docs.flatMap(({ name, doc }) => (doc.motion?.moments ?? []).flatMap((moment) => momentCode(name, moment) ?? []));
const collect = (problems: string[]) => assert.deepEqual([...new Set(problems)], []);

test('hareket kodu yalnızca var olan token, kare ve parçayı anar', () => {
  assert.ok(codes.length > 100);
  const css = globSync('packages/react/src/**/*.css', { cwd: root }).map(read).join('\n') + read('packages/tokens/dist/tokens.css');
  const entry = globSync('packages/react-native/src/{index,theme/*,internal/*,motion/*}.ts', { cwd: root }).map(read).join('\n') + read('packages/react-native/src/index.ts');
  const known = new Set(meta.map(({ id }) => id));
  const kebab = (path: string) => path.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  collect([
    ...codes.flatMap(({ web }) => [...web.matchAll(/var\((--tg-[\w-]+)\)/g)].map(([, name]) => name!).filter((name) => !css.includes(`${name}:`))),
    ...codes.flatMap(({ web }) => [...web.matchAll(/\btg-(?:rise|fade)[\w-]*/g)].map(([name]) => name).filter((name) => !css.includes(`@keyframes ${name}`))),
    ...codes.flatMap(({ native }) => [...native.matchAll(/\bt\.([\w.]+)/g)].map(([, path]) => kebab(path!)).filter((path) => !known.has(path))),
    ...codes.flatMap(({ native }) => [...nativeSetup(native).matchAll(/import \{ ([^}]+) \} from '@tofygo\/react-native'/g)].flatMap(([, names]) => names!.split(', ').map((name) => name.replace('type ', ''))).filter((name) => !entry.includes(name))),
    ...codes.flatMap(({ recipe }) => (recipe && !recipeNames[recipe] ? [recipe] : [])),
  ]);
});

test('hareketi olan her bileşenin kitap sayfasında kod iki platform için durur', async () => {
  const book = await pages();
  const button = book.get('bilesenler/button.md')!.split('## Hareket')[1]!;
  assert.match(button, /title="React"[\s\S]*var\(--tg-motion-/);
  assert.match(button, /title="React Native"[\s\S]*@tofygo\/react-native/);
});

test('token’lar ve boylar küçükten büyüğe sıralanır', () => {
  const ids = ['button.height.lg', 'button.height.sm', 'button.height.xl', 'button.height.md', 'button.height.xs', 'button.gap'].map((id) => ({ id }));
  assert.deepEqual(byScale(ids).map(({ id }) => id), ['button.gap', 'button.height.xs', 'button.height.sm', 'button.height.md', 'button.height.lg', 'button.height.xl']);
  const size = { name: 'size', type: '', required: false, values: ["'lg'", "'sm'", "'md'"], default: "'md'" } as unknown as Parameters<typeof sizeTable>[2];
  const table = sizeTable('Button', 'button', size, meta, ['child'])!;
  assert.deepEqual(table.rows.map((row) => row.size), ['sm', 'md', 'lg']);
  const heights = table.rows.map(({ cells }) => Number.parseInt(sizeText(cells[0]!), 10));
  assert.deepEqual(heights, [...heights].sort((a, b) => a - b));
});

test('boyu olan her bileşenin tablosu, basılan her bileşenin hâl sırası var', () => collect(checkViews(components, meta)));

test('hâl, bileşenin kendi stil kuralından çağrılır', () => {
  assert.equal(forced('.tg-button:hover'), ".tg-button[data-doc-state='hover']");
  assert.equal(forced('.tg-card:not(:hover)'), null);
  assert.equal(forced('.doc-link:hover'), null);
});

test('dört konu her bileşende yazılıdır', () => {
  assert.equal(missingTopics([{ topic: 'Boş yere dokunma', text: 'Sayılmaz.' }]).length, 4);
  collect(docs.flatMap(({ name, doc }) => missingTopics(doc.behavior).map((topic) => `${name}: ${topic}`)));
});

test('dışa açık her kanca Kancalar sayfasındadır', () => {
  const page = read('kitap/baslangic/kancalar.md');
  const names = ['react', 'react-native'].flatMap((library) => {
    const index = read(`packages/${library}/src/index.ts`);
    const files = [...index.matchAll(/^export \* from '\.\/(.+)';$/gm)].map(([, path]) => read(`packages/${library}/src/${path}`)).join('\n');
    return [...index.matchAll(/\b(use[A-Z]\w+)/g), ...files.matchAll(/^export (?:function|const) (use[A-Z]\w+)/gm)].map(([, name]) => name!);
  });
  assert.ok(new Set(names).size > 20);
  assert.deepEqual([...new Set(names)].filter((name) => !page.includes(`\`${name}\``) && !page.includes(`## ${name}`)), []);
});

test('kök kodu tek kaynaktan gelir ve çalışan kökün parçalarını taşır', async () => {
  for (const part of ['<SafeAreaProvider', 'useFonts(', '<TofyProvider']) assert.ok(rootCode.native.includes(part), part);
  const page = (await pages()).get('baslangic/kurulum.md')!;
  assert.ok(page.includes(rootCode.native) && page.includes(rootCode.web));
});

test('elle denetim listesi istenen bütün konuları, denenmemiş sonucu gizlemeden taşır', () => {
  assert.deepEqual(subjects.map(({ title }) => title), ['Soru akışı', 'Dialog', 'Sheet', 'Select', 'Slider', 'SwipeActions', 'Toast', 'Carousel', 'JourneyMap']);
  for (const { steps } of subjects) for (const { ios, android } of steps) for (const result of [ios, android]) assert.ok(result === 'Denenmedi' || (result.device && result.day));
});

test('anatomide grup kesik çerçeve alır, numara çerçevenin kenarına bağlanır', () => {
  const body = { x: 0, y: 0, width: 200, height: 120 };
  const [spot] = placeNumbers([{ box: body, target: body, avoid: [], group: true }], body, { width: 400, height: 300 });
  assert.ok(spot!.group);
  const { x, y } = spot!.to;
  assert.ok(x <= 0 || y <= 0 || x >= 200 || y >= 120, `numara içeriye bağlandı: ${x},${y}`);
});

test('sekmede "Button · TofyGo" yazar', () => {
  assert.equal(tabTitle({ title: 'Eylem / Button' }), 'Button · TofyGo');
  assert.equal(tabTitle(undefined), 'TofyGo');
});
