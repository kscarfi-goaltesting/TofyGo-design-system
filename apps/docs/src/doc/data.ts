import { kebab } from '../kebab.ts';
import { use } from 'react';
import type { ComponentApi, PropApi } from '../../../../scripts/lib/api.ts';
import type { ComponentDoc, RuleExamples, ScreenDoc } from '../doc.ts';
import matrix from '../../../../docs/bilesen-matrisi.json';
import type { TokenMeta } from './links-types.ts';

export type { ComponentApi, PropApi, TypeApi } from '../../../../scripts/lib/api.ts';

export type { TokenMeta } from './links-types.ts';
export interface ExampleCode {
  web: { text: string; html: string };
  native: { text: string; html: string };
}

/** Verilmeyen prop'un değeri. Kitleye göre değişiyorsa o kitleninki: `child 'lg', adult 'md'`. */
export function defaultOf(prop: PropApi, audience: 'child' | 'adult'): string | undefined {
  return prop.default?.match(new RegExp(`\\b${audience} ('[^']*')`))?.[1] ?? prop.default;
}

const pathOf = (path: string) => path.split('/').at(-2)!;
const byName = <T,>(files: Record<string, T>) => Object.fromEntries(Object.entries(files).map(([path, value]) => [pathOf(path), value]));

const docs = byName(import.meta.glob<ComponentDoc>('../components/*/*.doc.ts', { import: 'default' }));
const rules = byName(import.meta.glob<RuleExamples>(['../components/*/*.rules.tsx', '!../components/*/*.native.rules.tsx'], { import: 'default' }));
const examples = byName(import.meta.glob<ExampleCode>('../components/*/*.example.tsx', { import: 'default', query: '?code' }));

export interface ComponentData {
  doc: ComponentDoc;
  rules: RuleExamples;
  example: ExampleCode | undefined;
  api: ComponentApi;
  /** Bileşenlerin yarısından çoğunda aynı cümleyle duran prop mu? (`testID`, `className`, `ref`) */
  common: (prop: PropApi) => boolean;
  tokens: TokenMeta[];
  row: MatrixRow;
}
export type MatrixRow = (typeof matrix.components)[number];
export const rows = matrix.components;

let tokens: Promise<TokenMeta[]> | undefined;
export const loadTokens = () => (tokens ??= import('@ds/tokens/meta.json').then((m) => m.default as unknown as TokenMeta[]));

const sentence = ({ name, text }: PropApi) => `${name}: ${text}`;
let shared: Set<string> | undefined;
/** Hangi prop'ların ortak olduğu listeyle değil, sayılarak bulunur. */
function commonProps(api: Record<string, ComponentApi>): Set<string> {
  if (shared) return shared;
  const counts = new Map<string, number>();
  const all = Object.values(api);
  for (const { parts } of all) for (const text of new Set(parts.flatMap(({ props }) => props.map(sentence)))) counts.set(text, (counts.get(text) ?? 0) + 1);
  return (shared = new Set([...counts].flatMap(([text, count]) => (count > all.length / 2 ? [text] : []))));
}

const cache = new Map<string, Promise<ComponentData | null>>();
/** Bir bileşenin belgesi için gereken her şey. Belgesi henüz yazılmamışsa `null`. */
function loadComponent(name: string): Promise<ComponentData | null> {
  const known = cache.get(name);
  if (known) return known;
  const load = (async () => {
    const doc = docs[name];
    const row = rows.find((component) => component.name === name);
    if (!doc || !row) return null;
    const [docData, ruleData, example, api, allTokens] = await Promise.all([doc(), rules[name]?.() ?? {}, examples[name]?.(), import('virtual:ds/api').then((m) => m.default), loadTokens()]);
    const usual = commonProps(api);
    return { doc: docData, rules: ruleData, example, api: api[name]!, common: (prop: PropApi) => usual.has(sentence(prop)), tokens: allTokens, row };
  })();
  cache.set(name, load);
  return load;
}

const screenDocs = byName(import.meta.glob<ScreenDoc>('../screens/*/*.doc.ts', { import: 'default' }));
const screenCode = byName(import.meta.glob<ExampleCode>(['../screens/*/*.tsx', '!../screens/*/*.stories.tsx'], { import: 'default', query: '?code' }));
const screens = new Map<string, Promise<{ doc: ScreenDoc; code: ExampleCode; uses: string[] }>>();
/** Bir örnek ekranın belgesi, kodu ve içinde geçen bileşenler. */
export function useScreenData(name: string) {
  let load = screens.get(name);
  if (!load) {
    load = Promise.all([screenDocs[name]!(), screenCode[name]!()]).then(([doc, code]) => ({ doc, code, uses: rows.map((row) => row.name).filter((component) => new RegExp(`<${component}\\b`).test(code.web.text)) }));
    screens.set(name, load);
  }
  return use(load);
}

export const useComponentData = (name: string) => use(loadComponent(name));
export const useTokenMeta = () => use(loadTokens());

export { kebab };
