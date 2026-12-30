// Figma'da ne var: kimlikler `docs/figma/durum.json` içindedir.
import { existsSync, readFileSync } from 'node:fs';
import type { Node } from './agac.ts';
import type { Capture } from '../../apps/docs/figma/sahne.tsx';
import { outDir, root } from './yuk.ts';

export const state = JSON.parse(readFileSync(new URL('docs/figma/durum.json', root), 'utf8')) as { ikonlar: Record<string, string>; cizimler: Record<string, string>; bilesenler: Record<string, { id: string; sayfa: string }> };
export const idOf = (name: string) => name.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase();
/** Storybook'taki sayfanın kimliği. */
export const bookIdOf = (name: string) => (name === 'QRCode' ? 'qrcode' : idOf(name));

export interface Used { icons: Set<string>; arts: Set<string>; sets: Set<string> }
/** Ağaçların kullandığı ikon, çizim ve bileşenler. */
export function usedIn(trees: Node[]): Used {
  const used: Used = { icons: new Set(), arts: new Set(), sets: new Set() };
  const walk = (node: Node) => {
    if (node.t === 'I') used.icons.add(node.of!);
    if (node.t === 'A') used.arts.add(node.of!);
    if (node.t === 'C') {
      used.sets.add(node.of!);
      for (const icon of Object.values(node.icons ?? {})) used.icons.add(icon);
      for (const art of Object.values(node.arts ?? {})) used.arts.add(art);
      Object.values(node.slots ?? {}).flat().forEach(walk);
    }
    node.k?.forEach(walk);
  };
  trees.forEach(walk);
  return used;
}
/** Adları Figma kimliğine çevirir. Eksik parça durdurur. */
export function idsOf(owner: string, used: Used) {
  const pick = (from: Record<string, string>, names: Set<string>, what: string) =>
    Object.fromEntries([...names].map((name) => {
      if (!from[name]) throw new Error(`${owner}: Figma'da ${what} yok: ${name}`);
      return [name, from[name]];
    }));
  return {
    icons: pick(state.ikonlar, used.icons, 'ikon'),
    arts: pick(state.cizimler, used.arts, 'çizim'),
    sets: Object.fromEntries([...used.sets].map((name) => [name, state.bilesenler[name]!.id])),
  };
}
/** Kümesi `names` içinde olan bileşenin son okunan hâli. */
export function knownIn(names: Record<string, unknown>) {
  const cache = new Map<string, Capture | undefined>();
  return (name: string): Capture | undefined => {
    if (!cache.has(name)) {
      const file = new URL(`${name}.json`, outDir);
      cache.set(name, name in names && existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Capture) : undefined);
    }
    return cache.get(name);
  };
}
