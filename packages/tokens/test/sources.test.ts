import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { brandIds, defaultBrand } from '../../brand/build/read.ts';
import { outputOf } from '../../brand/build/write.ts';
import { assertBrand, brandSource } from '../build/brand.ts';
import { outputs } from '../build/build.ts';
import { assertContrast, ratio, suggest } from '../build/contrast.ts';
import { hexOf } from '../build/css.ts';
import { brandTokensDir, loadTokens, tokensDir } from '../build/load.ts';
import { cssOf, nativeOf } from './outputs-of.ts';

/** `brand/…` varsayılan markanın klasöründen okunur. */
const read = (file: string) => readFileSync(file.startsWith('brand/') ? new URL(file.slice(6), brandTokensDir(defaultBrand)) : new URL(file, tokensDir), 'utf8');
/** Kaynağın tek yerini değiştirir: `edit('brand/color.json', 'ref.white.$value', …)`. Değer verilmezse o yer silinir. */
const edit = (file: string, path: string, value?: unknown) => {
  const json = JSON.parse(read(file)) as Record<string, unknown>;
  const keys = path.split('.');
  const last = keys.pop()!;
  const parent = keys.reduce((node, key) => (node[key] ??= {}) as Record<string, unknown>, json);
  if (value === undefined) delete parent[last];
  else parent[last] = value;
  return { [file]: JSON.stringify(json) };
};

for (const brand of brandIds()) {
  test(`${brand}: derlenmiş dosyalar kaynakla aynı, \`pnpm marka\` unutulmamış`, async () => {
    const { files } = await outputs(brand);
    for (const [name, content] of Object.entries(files)) assert.equal(readFileSync(join(outputOf(brand, 'tokens'), name), 'utf8'), content, name);
  });

  const source = brandSource(brand);
  if (!source) continue;
  test(`${brand}: markanın her değeri bir tokena bağlı ya da nedeni yazılı`, async () => {
    for (const name of source.values.keys()) assert.ok(source.map[name] ?? source.skipped[name], name);
    assertBrand(await loadTokens({ brand }), brand);
  });
}

const blue = { colorSpace: 'srgb', hex: '#0000ff', components: [0, 0, 1] };

test('markanın yayımladığı renk değişirse derleme durur', { skip: !brandSource() }, async () => {
  const table = await loadTokens({ overrides: edit('brand/color.json', 'ref.brand.500.$value', blue) });
  assert.throws(() => assertBrand(table), /ref\.brand\.500/);
});

test('eski renk hiçbir çıktıda kalmaz', async () => {
  const before = await loadTokens();
  const old = hexOf(before.byId.get('ref.brand.500')!.values['light|child'] as Parameters<typeof hexOf>[0]);
  const after = await loadTokens({ overrides: edit('brand/color.json', 'ref.brand.500.$value', blue) });
  for (const text of [cssOf(after), nativeOf(after)]) {
    assert.match(text, /#(?:0000ff|00f)\b/i);
    assert.doesNotMatch(text, new RegExp(old, 'i'));
  }
});

test('aynı ad iki kez yazılırsa durur', async () => {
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

test('bileşen ham rengi okuyamaz; ölçüsünü elle yazamaz, ölçekten okur', async () => {
  await assert.rejects(loadTokens({ overrides: edit('component/card.json', 'card.fill.$value', '{ref.brand.500}') }), /card\.fill ham renk okuyor/);
  const basis = (value: unknown) => loadTokens({ overrides: edit('component/card.json', 'card.basis.$value', value) });
  await assert.rejects(basis({ value: 280, unit: 'px' }), /card\.basis: 280 px elle yazılmış .*\{ref\.size\.280\}/);
  await assert.rejects(basis('{ref.size.13}'), /ref\.size\.13/);
  await assert.rejects(basis('{ref.space.4}'), /card\.basis ham katmanı okuyor/);
  // Köşeyi marka verir, ölçek vermez.
  await assert.rejects(loadTokens({ overrides: edit('component/card.json', 'card.radius.$value', '{ref.size.24}') }), /card\.radius ham katmanı okuyor.*Köşeyi marka verir/);
});

test('bir temada unutulan renk derlemeyi durdurur', async () => {
  await assert.rejects(loadTokens({ overrides: edit('semantic/color.dark.json', 'surface.raised') }), /aynı adları taşımıyor/);
});

test('kontrastı düşen çift derlemeyi durdurur ve öneri verir', async () => {
  const table = await loadTokens({ overrides: edit('semantic/color.light.json', 'text.soft.$value', '{ref.white}') });
  assert.throws(() => assertContrast(table), /text\.soft #ffffff \(ref\.white\) \/ surface\.canvas #[0-9a-f]{6} \(ref\.[\w.-]+\): \d\.\d+, gereken 4\.5\. Öneri: #[0-9a-f]{6}/);
});

test('önerilen renk gerçekten geçer', () => {
  for (const [fg, bg] of [['#8fb4d9', '#f4f8fb'], ['#e8c75a', '#ffffff'], ['#3f5a73', '#1b2733']] as const) {
    const hex = suggest(fg, bg, 4.5);
    assert.ok(hex && ratio(hex, bg) >= 4.5, `${fg} → ${hex}`);
  }
});

test('gölge tokenı yok, native dizgi değerlerinde px yok', async () => {
  const table = await loadTokens();
  assert.equal(table.tokens.filter((t) => t.type === 'shadow' || /shadow|gradient/.test(t.id)).length, 0);
  assert.doesNotMatch(nativeOf(table), /\d(px|rem|ms)\b/, 'ölçü bir kez dönüştürülür');
});
