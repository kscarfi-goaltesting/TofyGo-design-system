// Token kaynaklarını okur, denetler ve her mod için çözer.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig, parse } from '@terrazzo/parser';
import { brandsDir, defaultBrand } from '../../brand/build/read.ts';

export const packageDir = new URL('../', import.meta.url);
export const tokensDir = new URL('tokens/', packageDir);
/** Markanın ham değerleri: renk, yazı ailesi, köşe ölçeği, eğri. */
export const brandTokensDir = (brand: string): URL => pathToFileURL(`${join(brandsDir, brand, 'tokens')}/`);

export const colorModes = ['light', 'dark', 'light-high', 'dark-high'] as const;
export const audiences = ['child', 'adult'] as const;
export type ColorMode = (typeof colorModes)[number];
export type Audience = (typeof audiences)[number];
export type ModeKey = `${ColorMode}|${Audience}`;

/** Button gibi `size` almadığında kitleye bakan gruplar. Uzantının değeri `default-size` altındaki addır, boyu o token söyler (karar 0006). */
const SIZES_EXTENSION = 'ds.default-size';
/** Yazının sığacağı en küçük genişlik: CSS'e `rem` yazılır, okurun yazı boyuyla birlikte büyür. */
const TEXT_EXTENSION = 'ds.with-text';
/** CSS'e yazılmayan token: `"native"` değeri yalnızca telefonda kullanılır, `"script"` değeri yalnızca kod okur. Web uygulaması kullanmadığı değeri indirmez. */
const PLATFORM_EXTENSION = 'ds.platform';

export type TokenLayer = 'ref' | 'semantic' | 'component';
export interface TokenRecord {
  id: string;
  type: string;
  layer: TokenLayer;
  description?: string;
  /** Kaynak dosya, `tokens/` klasörüne göre */
  file: string;
  /** Doğrudan gösterdiği token, mod başına */
  alias: Record<ModeKey, string | undefined>;
  /** Birleşik token'ın parçalarının gösterdiği token'lar: `{ duration: 'ref.duration.60' }`. Yazı ve hareket birleşiktir. */
  parts?: Record<ModeKey, Record<string, string>>;
  values: Record<ModeKey, unknown>;
  dependsOn: 'none' | 'color' | 'audience';
  /** Ölçü yazıyla birlikte büyür. Native tarafında `fontScale` ile çarpılır. */
  withText?: true;
  /** Bileşeni yalnızca React Native'de var ya da değeri yalnızca kod okur: CSS'e yazılmaz. */
  outOfCss?: true;
}
export interface TokenTable {
  tokens: TokenRecord[];
  byId: Map<string, TokenRecord>;
}

type Json = { [key: string]: unknown };
const isObject = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v);
const aliasOf = (v: unknown): string | undefined => (typeof v === 'string' ? /^\{([^{}]+)\}$/.exec(v)?.[1] : undefined);

export class TokenError extends Error {
  override name = 'TokenError';
}

/** JSON.parse aynı adlı ikinci anahtarı sessizce kabul eder. İki grup böyle birbirini ezebilir. */
export function assertNoDuplicateKeys(source: string, file: string): void {
  const stack: { keys: Set<string>; path: string }[] = [];
  let pendingKey = '';
  const re = /"((?:[^"\\]|\\.)*)"\s*(:)?|[{}[\]]/g;
  for (let m = re.exec(source); m; m = re.exec(source)) {
    const text = m[0];
    if (text === '{') {
      const parent = stack.at(-1);
      stack.push({ keys: new Set(), path: parent ? `${parent.path}${pendingKey ? `${pendingKey}.` : ''}` : '' });
      pendingKey = '';
    } else if (text === '[') {
      stack.push({ keys: new Set(), path: stack.at(-1)?.path ?? '' });
    } else if (text === '}' || text === ']') {
      stack.pop();
    } else if (m[2]) {
      const top = stack.at(-1);
      const key = m[1] ?? '';
      if (top?.keys.has(key)) throw new TokenError(`${file}: "${top.path}${key}" iki kez yazılmış. İkincisi birincisini ezerdi.`);
      top?.keys.add(key);
      pendingKey = key;
    }
  }
}

function flatten(node: Json, path: string[] = [], out = new Map<string, Json>()): Map<string, Json> {
  if ('$value' in node) {
    out.set(path.join('.'), node);
    return out;
  }
  for (const [key, child] of Object.entries(node)) if (!key.startsWith('$') && isObject(child)) flatten(child, [...path, key], out);
  return out;
}

/** `$extensions` işaretli gruplara kitleye bağlı `default` basamağını ekler. */
function defaultSizeTokens(node: Json, sizeOf: (name: string) => string, inheritedType?: unknown): Json | undefined {
  const type = node.$type ?? inheritedType;
  const result: Json = {};
  const name = isObject(node.$extensions) ? node.$extensions[SIZES_EXTENSION] : undefined;
  if (name !== undefined) {
    const wanted = sizeOf(String(name));
    const child = node[wanted];
    if (!isObject(child)) throw new TokenError(`"${SIZES_EXTENSION}" işaretli grupta "${wanted}" boyu yok.`);
    result.default = { $type: child.$type ?? type, $value: `{@.${wanted}}`, $description: '`size` verilmeyince: kitle belirler' };
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$') || !isObject(child) || '$value' in child) continue;
    const nested = defaultSizeTokens(child, sizeOf, type);
    if (nested) result[key] = nested;
  }
  return Object.keys(result).length > 0 ? result : undefined;
}
const resolveSelf = (node: Json, path: string[] = []): Json =>
  Object.fromEntries(
    Object.entries(node).map(([key, v]) => [
      key,
      key === '$value' && typeof v === 'string' ? v.replace('{@.', `{${path.slice(0, -1).join('.')}.`) : isObject(v) && !key.startsWith('$') ? resolveSelf(v, [...path, key]) : v,
    ]),
  );

/** `brand/…` markanın klasöründen, kalanı ortak kaynaktan okunur. */
const read = (file: string, brand = defaultBrand) => {
  const own = file.startsWith('brand/');
  try {
    return readFileSync(own ? new URL(file.slice(6), brandTokensDir(brand)) : new URL(file, tokensDir), 'utf8');
  } catch {
    throw new TokenError(`${own ? `brands/${brand}/tokens/${file.slice(6)}` : file} yok.`);
  }
};

/** Bileşen dosyalarını mod dosyasına yazar: yeni dosya eklemek yeter, liste elle tutulmaz. */
export function syncResolver(write: boolean): { resolver: Json; components: string[] } {
  const components = readdirSync(new URL('component/', tokensDir)).filter((f) => f.endsWith('.json')).sort().map((f) => `component/${f}`);
  const before = read('tokens.resolver.json');
  const resolver = JSON.parse(before) as Json & { sets: Record<string, Json>; resolutionOrder: Json[] };
  resolver.sets.component = { description: 'Bileşen değerleri. Her dosyayı yalnızca o bileşen okur', sources: components.map((f) => ({ $ref: `./${f}` })) };
  if (!resolver.resolutionOrder.some((r) => r.$ref === '#/sets/component')) resolver.resolutionOrder.push({ $ref: '#/sets/component' });
  const after = `${JSON.stringify(resolver, null, 2)}\n`;
  if (write && after !== before) writeFileSync(new URL('tokens.resolver.json', tokensDir), after);
  return { resolver, components };
}

export interface LoadOptions {
  /** `brands/` altındaki klasör adı. Verilmezse varsayılan marka. */
  brand?: string;
  /** Test için: dosya içeriğini değiştirir (yol → yeni içerik) */
  overrides?: Record<string, string>;
  writeResolver?: boolean;
}

export async function loadTokens({ brand = defaultBrand, overrides = {}, writeResolver = false }: LoadOptions = {}): Promise<TokenTable> {
  const { resolver } = syncResolver(writeResolver);
  const spec = resolver as unknown as {
    sets: Record<string, { sources: { $ref: string }[] }>;
    modifiers: { color: { contexts: Record<ColorMode, { $ref: string }[]> }; audience: { contexts: Record<Audience, { $ref: string }[]> } };
  };
  const files = new Map<string, Json>();
  const get = (file: string): Json => {
    const cached = files.get(file);
    if (cached) return cached;
    const source = overrides[file] ?? read(file, brand);
    assertNoDuplicateKeys(source, file);
    let json: Json;
    try {
      json = JSON.parse(source) as Json;
    } catch (error) {
      throw new TokenError(`${file}: JSON okunamadı. ${(error as Error).message}`);
    }
    files.set(file, json);
    return json;
  };
  const strip = (r: { $ref: string }) => r.$ref.replace('./', '');

  // 1. Aynı ad iki dosyada olamaz. Yüksek kontrast dosyası bunun tersidir: yalnızca var olanı değiştirir.
  const origin = new Map<string, string>();
  const claim = (file: string) => {
    for (const id of flatten(get(file)).keys()) {
      const other = origin.get(id);
      if (other) throw new TokenError(`"${id}" hem ${other} hem ${file} içinde. Bir ad bir dosyada durur.`);
      origin.set(id, file);
    }
  };
  for (const set of Object.values(spec.sets)) for (const source of set.sources) claim(strip(source));
  const same = (a: string, b: string, why: string) => {
    const [x, y] = [flatten(get(a)), flatten(get(b))].map((m) => [...m.keys()].sort().join('\n'));
    if (x !== y) throw new TokenError(`${a} ile ${b} aynı adları taşımıyor. ${why}`);
  };
  claim('semantic/color.light.json');
  same('semantic/color.light.json', 'semantic/color.dark.json', 'Her renk iki temada da yazılır.');
  claim('semantic/audience.child.json');
  same('semantic/audience.child.json', 'semantic/audience.adult.json', 'Kitleye bağlı her değer iki kitlede de yazılır.');
  for (const mode of ['light', 'dark'] as const)
    for (const id of flatten(get(`semantic/color.${mode}-high.json`)).keys())
      if (origin.get(id) !== 'semantic/color.light.json') throw new TokenError(`Yüksek kontrast dosyasındaki "${id}" ana renk dosyasında yok.`);

  // 2. Kitleye bağlı `default` boylar bellekte eklenir.
  const sizeSources = [...spec.sets.semantic!.sources, ...spec.sets.component!.sources].map(strip);
  const generated = Object.fromEntries(
    audiences.map((audience) => {
      const merged: Json = {};
      const sizes = flatten(get(`semantic/audience.${audience}.json`));
      const sizeOf = (name: string): string => {
        const own = sizes.get(`default-size.${name}`)?.$value;
        if (typeof own !== 'string') throw new TokenError(`"${SIZES_EXTENSION}": "${name}" için \`default-size.${name}\` token'ı yok.`);
        return own;
      };
      for (const file of sizeSources) {
        const extra = defaultSizeTokens(get(file), sizeOf);
        if (extra) for (const [key, value] of Object.entries(resolveSelf(extra))) merged[key] = mergeDeep(merged[key], value);
      }
      return [audience, merged];
    }),
  ) as Record<Audience, Json>;
  for (const id of flatten(generated.child).keys()) {
    if (origin.has(id)) throw new TokenError(`"${id}" elle yazılmış; bu adı derleme üretir.`);
    origin.set(id, 'üretilen');
  }

  // 3. Standart okuyucu çözer ve biçimi denetler.
  const inline = (list: { $ref: string }[]) => list.map((r) => get(strip(r)));
  const document = {
    ...resolver,
    sets: Object.fromEntries(Object.entries(spec.sets).map(([name, set]) => [name, { ...set, sources: inline(set.sources) }])),
    modifiers: {
      color: { ...spec.modifiers.color, contexts: Object.fromEntries(colorModes.map((m) => [m, inline(spec.modifiers.color.contexts[m])])) },
      audience: { ...spec.modifiers.audience, contexts: Object.fromEntries(audiences.map((a) => [a, [...inline(spec.modifiers.audience.contexts[a]), generated[a]]])) },
    },
  };
  const config = defineConfig({}, { cwd: packageDir });
  const { resolver: resolved } = await parse([{ filename: pathToFileURL('/tokens.resolver.json'), src: JSON.stringify(document) }], { config }).catch((error: Error) => {
    // Okuyucu hatayla birlikte bütün kaynağı basar; yalnızca nedeni göster.
    throw new TokenError(error.message.split('\n').filter((line) => !/^\s*>?\s*\d+ \|/.test(line)).join('\n').slice(0, 1200));
  });

  const raw = new Map<string, Map<string, Json>>();
  const rawOf = (id: string, color: ColorMode, audience: Audience): Json | undefined => {
    const file = origin.get(id);
    const candidates =
      file === 'üretilen'
        ? [`üretilen|${audience}`]
        : file === 'semantic/color.light.json'
          ? [`semantic/color.${color}.json`, `semantic/color.${color.replace('-high', '')}.json`]
          : file === 'semantic/audience.child.json'
            ? [`semantic/audience.${audience}.json`]
            : [file ?? ''];
    for (const name of candidates) {
      if (!raw.has(name)) raw.set(name, flatten(name.startsWith('üretilen|') ? generated[audience] : get(name)));
      const found = raw.get(name)?.get(id);
      if (found) return found;
    }
    return undefined;
  };

  const perMode = new Map<ModeKey, Record<string, { $type: string; $value: unknown; $description?: string }>>();
  for (const color of colorModes) for (const audience of audiences) perMode.set(`${color}|${audience}`, resolved.apply({ color, audience }) as never);

  const nativeFiles = new Set([...files].filter(([, json]) => Object.values(json).some((group) => isObject(group) && isObject(group.$extensions) && group.$extensions[PLATFORM_EXTENSION] === 'native')).map(([file]) => file));
  const tokens: TokenRecord[] = [];
  for (const [id, first] of Object.entries(perMode.get('light|child')!)) {
    const file = origin.get(id) ?? '';
    const layer: TokenLayer = id.startsWith('ref.') ? 'ref' : file.startsWith('component/') || (file === 'üretilen' && !/^(size|radius|type)\./.test(id)) ? 'component' : 'semantic';
    const values = {} as TokenRecord['values'];
    const alias = {} as TokenRecord['alias'];
    const parts = {} as NonNullable<TokenRecord['parts']>;
    for (const [key, set] of perMode) {
      const [color, audience] = key.split('|') as [ColorMode, Audience];
      values[key] = settle(set[id]?.$value, set, id);
      alias[key] = aliasOf(rawOf(id, color, audience)?.$value);
      const composite = rawOf(id, color, audience)?.$value;
      if (isObject(composite)) parts[key] = Object.fromEntries(Object.entries(composite).flatMap(([part, v]) => (aliasOf(v) ? [[part, aliasOf(v)!]] : [])));
    }
    const text = (key: ModeKey) => JSON.stringify(values[key]);
    const byColor = colorModes.some((c) => audiences.some((a) => text(`${c}|${a}`) !== text(`light|${a}`)));
    const byAudience = colorModes.some((c) => text(`${c}|child`) !== text(`${c}|adult`));
    if (byColor && byAudience) throw new TokenError(`"${id}" hem renk hem kitle ekseninde değişiyor. Bir token tek eksene bağlıdır (karar 0003).`);
    const source = rawOf(id, 'light', 'child');
    const description = source?.$description as string | undefined;
    const withText = isObject(source?.$extensions) && source.$extensions[TEXT_EXTENSION] === true;
    if (withText && first.$type !== 'dimension') throw new TokenError(`"${id}": "${TEXT_EXTENSION}" yalnızca ölçüde kullanılır.`);
    tokens.push({ id, type: first.$type, layer, ...(description ? { description } : {}), file, alias, ...(Object.keys(parts).length ? { parts } : {}), values, dependsOn: byColor ? 'color' : byAudience ? 'audience' : 'none', ...(withText ? { withText } : {}), ...(nativeFiles.has(file) || (isObject(source?.$extensions) && source.$extensions[PLATFORM_EXTENSION] !== undefined) ? { outOfCss: true } : {}) });
  }
  const byId = new Map(tokens.map((t) => [t.id, t]));
  checkLayers(tokens, byId, rawOf);
  return { tokens, byId };
}

/** Okuyucu 0'ı gösteren takma adı çözmeden bırakıyor (`{ref.opacity.0}`). Zinciri burada tamamla; çözülmeyen kalırsa dur. */
function settle(value: unknown, set: Record<string, { $value: unknown }>, id: string, depth = 0): unknown {
  const target = aliasOf(value);
  if (!target) return value;
  if (depth > 10 || !set[target]) throw new TokenError(`"${id}" içindeki {${target}} çözülemedi.`);
  return settle(set[target].$value, set, id, depth + 1);
}

function mergeDeep(a: unknown, b: unknown): unknown {
  if (!isObject(a)) return b;
  if (!isObject(b)) return a;
  const out: Json = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = mergeDeep(out[k], v);
  return out;
}

/**
 * Bağ hep aşağı gider: bileşen anlamsalı, anlamsal hamı okur, ham katman kimseyi okumaz. Bileşen katmanı ham değer taşımaz.
 * Tek istisna ölçüdür: yalnızca bir bileşenin olan boy, ham ölçekten (`ref.size`) okunur. Anlamsal bir ad ona anlam katmazdı.
 */
function checkLayers(tokens: TokenRecord[], byId: Map<string, TokenRecord>, rawOf: (id: string, c: ColorMode, a: Audience) => Json | undefined): void {
  const problems: string[] = [];
  const references = (v: unknown): string[] =>
    typeof v === 'string' ? [...v.matchAll(/\{([^{}]+)\}/g)].map((m) => m[1]!) : Array.isArray(v) ? v.flatMap(references) : isObject(v) ? Object.values(v).flatMap(references) : [];
  for (const token of tokens) {
    const below = token.layer === 'ref' ? [] : token.layer === 'semantic' ? ['ref'] : undefined;
    if (below)
      for (const color of colorModes)
        for (const target of references(rawOf(token.id, color, 'child')?.$value)) {
          const layer = byId.get(target)?.layer;
          if (layer && !below.includes(layer)) problems.push(`${token.id} kendi katmanını ya da üstünü okuyor: ${target}. ${token.layer === 'ref' ? 'Ham token değer taşır' : 'Anlamsal token yalnızca ham token okur'} (${token.file}).`);
        }
    if (token.layer === 'ref') continue;
    if (token.layer === 'semantic' && !token.description) problems.push(`${token.id} ne için, yazmıyor. "$description" ekle (${token.file}).`);
    for (const color of colorModes) {
      const value = rawOf(token.id, color, 'child')?.$value;
      const refs = references(value);
      for (const target of refs) if (!byId.has(target)) problems.push(`${token.id} → "${target}" yok (${token.file})`);
      if (token.layer === 'component') {
        for (const target of refs) if (target.startsWith('ref.') && token.type === 'color') problems.push(`${token.id} ham renk okuyor: ${target}. Anlamsal bir renk seç (${token.file}).`);
        if (token.type === 'color' && refs.length === 0) problems.push(`${token.id} ham renk taşıyor (${token.file}).`);
        if (['duration', 'cubicBezier', 'transition', 'typography', 'fontFamily'].includes(token.type) && refs.length === 0) problems.push(`${token.id} elle yazılmış ${token.type} taşıyor (${token.file}).`);
        const corner = /(^|[.-])radius([.-]|$)/.test(token.id);
        const sized = token.type === 'dimension' && !corner;
        for (const target of refs)
          if (target.startsWith('ref.') && token.type !== 'color' && !(sized && target.startsWith('ref.size.')))
            problems.push(`${token.id} ham katmanı okuyor: ${target}. ${corner ? 'Köşeyi marka verir: radius.* içinden seç' : 'Anlamsal bir token seç'} (${token.file}).`);
        if (token.type === 'dimension' && refs.length === 0) {
          const px = (token.values['light|child'] as { value: number }).value;
          problems.push(`${token.id}: ${px} px elle yazılmış (${token.file}). ${corner ? 'Köşeyi marka verir: radius.* içinden seç' : `Anlamsal bir ölçü seç ya da ölçeğe bağla: {ref.size.${px}}`}.`);
        }
      } else if (['color', 'dimension', 'duration', 'cubicBezier', 'fontFamily', 'fontWeight'].includes(token.type) && refs.length === 0) {
        problems.push(`${token.id} ham değer taşıyor; ham katmandan okumalı (${token.file}).`);
      }
    }
  }
  if (problems.length > 0) throw new TokenError([...new Set(problems)].join('\n'));
}
