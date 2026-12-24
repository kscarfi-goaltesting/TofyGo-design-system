import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { brandMap, brandSkipped, brandValues, assertBrand } from '../build/brand.ts';
import { outputs } from '../build/build.ts';
import { assertContrast, ratio, suggest } from '../build/contrast.ts';
import { buildCss } from '../build/css.ts';
import { buildNative } from '../build/js.ts';
import { buildFigma } from '../build/meta.ts';
import { loadTokens, tokensDir } from '../build/load.ts';

const read = (file: string) => readFileSync(new URL(file, tokensDir), 'utf8');
/** Kaynağın tek yerini değiştirir: `edit('ref/color.json', 'ref.white.$value', …)`. Değer verilmezse o yer silinir. */
const edit = (file: string, path: string, value?: unknown) => {
  const json = JSON.parse(read(file)) as Record<string, unknown>;
  const keys = path.split('.');
  const last = keys.pop()!;
  const parent = keys.reduce((node, key) => (node[key] ??= {}) as Record<string, unknown>, json);
  if (value === undefined) delete parent[last];
  else parent[last] = value;
  return { [file]: JSON.stringify(json) };
};

test('derlenmiş dosyalar kaynakla aynı: `pnpm tokens` unutulmamış', async () => {
  const { files } = await outputs();
  for (const [name, content] of Object.entries(files)) assert.equal(readFileSync(new URL(`../dist/${name}`, import.meta.url), 'utf8'), content, name);
});

test('markanın her değeri bir tokena bağlı ya da nedeni yazılı', async () => {
  for (const name of brandValues().keys()) assert.ok(brandMap[name] ?? brandSkipped[name], name);
  assertBrand(await loadTokens());
});

test('marka rengi değişirse derleme durur', async () => {
  const table = await loadTokens({ overrides: edit('ref/color.json', 'ref.passport.500.$value', { colorSpace: 'srgb', hex: '#0000ff', components: [0, 0, 1] }) });
  assert.throws(() => assertBrand(table), /ref\.passport\.500/);
});

test('tek satırlık renk değişikliği CSS, native ve Figma çıktısına ulaşır', async () => {
  const table = await loadTokens({ overrides: edit('ref/color.json', 'ref.passport.500.$value', { colorSpace: 'srgb', hex: '#123456', components: [18 / 255, 52 / 255, 86 / 255] }) });
  assert.match(buildCss(table), /--tg-fill-primary-default:[^;]*#123456/);
  assert.match(buildNative(table).js, /"#123456"/);
  const figma = JSON.stringify(buildFigma(table));
  assert.match(figma, /"name":"ref\/passport\/500","type":"COLOR","description":"[^"]+","values":\{"Değer":"#123456"\}/);
  assert.doesNotMatch(buildCss(table), /#8350da/i, 'eski renk hiçbir yerde kalmaz');
});

test('aynı ad iki kez yazılırsa durur (Leeward’da sessizce ezilmişti)', async () => {
  const twice = '{"space":{"$type":"dimension","xs":{"$value":"{ref.space.2}"},"xs":{"$value":"{ref.space.4}"}}}';
  await assert.rejects(loadTokens({ overrides: { 'semantic/dimension.json': twice } }), /"space\.xs" iki kez/);
});

test('aynı ad iki dosyada olursa durur', async () => {
  await assert.rejects(loadTokens({ overrides: edit('component/card.json', 'button', { gap: { $type: 'dimension', $value: '{space.xs}' } }) }), /"button\.gap" hem .* hem /);
});

test('bir token hem renge hem kitleye bağlanamaz', async () => {
  const overrides = {
    ...edit('semantic/audience.child.json', 'tint', { $type: 'color', $value: '{text.default}' }),
    ...edit('semantic/audience.adult.json', 'tint', { $type: 'color', $value: '{text.soft}' }),
  };
  await assert.rejects(loadTokens({ overrides }), /"tint" hem renk hem kitle/);
});

test('bileşen ham rengi okuyamaz, ölçekte olmayan sayı yazamaz', async () => {
  await assert.rejects(loadTokens({ overrides: edit('component/card.json', 'card.fill.$value', '{ref.passport.500}') }), /card\.fill ham renk okuyor/);
  await assert.rejects(loadTokens({ overrides: edit('component/card.json', 'card.basis.$value', { value: 13, unit: 'px' }) }), /13 px ölçekte yok/);
});

test('bir temada unutulan renk derlemeyi durdurur', async () => {
  await assert.rejects(loadTokens({ overrides: edit('semantic/color.dark.json', 'surface.raised') }), /aynı adları taşımıyor/);
});

test('kontrastı düşen çift derlemeyi durdurur ve öneri verir', async () => {
  const table = await loadTokens({ overrides: edit('semantic/color.light.json', 'text.soft.$value', '{ref.dusk.400}') });
  assert.throws(() => assertContrast(table), /text\.soft #b596e9 \/ surface\.canvas #f7f5ff: 2\.2\d, gereken 4\.5\. Öneri: #[0-9a-f]{6}/);
});

test('önerilen renk gerçekten geçer', () => {
  for (const [fg, bg] of [['#b596e9', '#f7f5ff'], ['#ffd966', '#ffffff'], ['#4a3175', '#241640']] as const) {
    const hex = suggest(fg, bg, 4.5);
    assert.ok(hex && ratio(hex, bg) >= 4.5, `${fg} → ${hex}`);
  }
});

test('gölge tokenı yok, native dizgi değerlerinde px yok', async () => {
  const table = await loadTokens();
  assert.equal(table.tokens.filter((t) => t.type === 'shadow' || /shadow|gradient/.test(t.id)).length, 0);
  assert.doesNotMatch(buildNative(table).js, /\d(px|rem|ms)\b/, 'ölçü bir kez dönüştürülür');
});
