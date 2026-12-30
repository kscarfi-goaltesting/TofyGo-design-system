// Ekranda görülen bir bileşen, Figma'daki kümesinin bir örneği olabilir mi? Olabiliyorsa hangi varyant, hangi yazı ve ikonla.
// Karşılaştırılan iki ağaç: gördüğümüz (`a`) ve kümenin o varyantı (`b`). Fark yalnızca prop'larla açıklanabiliyorsa örnektir.
import type { Raw } from '../../apps/docs/figma/oku.ts';
import type { Capture } from '../../apps/docs/figma/sahne.tsx';

export interface Copy { variant: string; index: number; texts: Record<string, string>; icons: Record<string, string>; arts: Record<string, string>; slots: Record<string, number[][]> }
export type Match = { copy: Copy } | { why: string; needs?: string };
const keyOf = (combo: Record<string, unknown>) => Object.entries(combo).map(([name, value]) => `${name}=${value}`).join(', ');

const clear = (value: unknown) => !value || value === 'transparent' || /, 0\)$/.test(String(value));
/** Aynı yapıdaki iki çizimin görünüş farkları: yazı, zemin, kenar, örtü ve odak halkası. Yapı tutsa da örnek başka görünebilir. */
export function lookOf(a: Raw, b: Raw | undefined): string[] {
  if (!b || a.t !== b.t || a.t === 'copy' || a.t === 'slot') return [];
  // İkisinde de görünmeyen örtünün rengi fark değildir.
  if (Number(a.s.opacity) === 0 && Number(b.s.opacity) === 0) return [];
  const keys = a.t === 'text' ? ['font-size', 'line-height', 'align', 'color'] : a.t === 'box' ? ['bg', 'border-color-top', 'opacity', 'outline', 'padding-left', ...['top-left', 'top-right', 'bottom-right', 'bottom-left'].map((corner) => `radius-${corner}`)] : ['color'];
  const own = keys.filter((key) => {
    const [x, y] = [a.s[key], b.s[key]].map((value) => String(value ?? ''));
    if (x === y || (clear(x) && clear(y))) return false;
    if (key === 'align') return /center/.test(x!) !== /center/.test(y!);
    return key !== 'border-color-top' || Number(a.s['border-top']) > 0 || Number(b.s['border-top']) > 0;
  }).map((key) => `${a.t} ${a.name} ${key} ${a.s[key]} ≠ ${b.s[key]}`);
  return [...own, ...a.kids.flatMap((kid, i) => lookOf(kid, b.kids[i]))];
}

/** Kabın genişliği, üst öğeden gelen hiza ve o anki durum prop'larda yazmaz: görünüşü en çok tutan varyant seçilir. `theme`: örneğin durduğu kilitli tema. */
export function matchCopy(seen: Raw, target: Capture, artName: (of: string) => string, theme?: 'light' | 'dark'): Match {
  const off = (copy: Copy) => lookOf(seen.kids[0]!, (theme === 'dark' ? target.dark : target.plain)[copy.index]).length;
  const first = matchOne(seen, target, artName, {});
  const least = 'copy' in first ? off(first.copy) : Infinity;
  if (!least) return first;
  let best = { match: first, least };
  const aligns = seen.props?.align === undefined ? (target.spec.axes?.align ?? []) : [];
  // Gruptan gelen seçenek (ButtonGroup `shape`) düğmenin kendi prop'unda yazmaz.
  const quiet = Object.entries(target.spec.axes ?? {}).filter(([key, values]) => key !== 'align' && typeof values[0] !== 'boolean' && seen.props?.[key] === undefined && seen.data?.[key] === undefined).flatMap(([key, values]) => values.slice(1).map((value) => ({ [key]: value })));
  const states = (target.spec.states ?? []).filter((state) => state !== 'default');
  for (const state of [undefined, ...states])
    for (const kap of [undefined, ...Object.keys(target.spec.widths ?? {})])
      for (const align of [undefined, ...aligns]) for (const group of [{}, ...quiet]) {
        const match = matchOne(seen, target, artName, { ...group, ...(kap ? { kap } : {}), ...(align ? { align } : {}), ...(state ? { state } : {}) });
        if (!('copy' in match)) continue;
        const left = off(match.copy);
        if (left < best.least) best = { match, least: left };
        if (!left) return match;
      }
  return best.match;
}

function matchOne(seen: Raw, target: Capture, artName: (of: string) => string, fixed: Record<string, unknown>): Match {
  const { axes = {}, states = [], text = {}, optionalText = [], icons = {}, arts = {}, slots = {}, widths } = target.spec;
  const props = seen.props ?? {};
  const data = seen.data ?? {};
  const combo: Record<string, unknown> = {};
  for (const [key, values] of Object.entries(axes)) {
    const given = props[key];
    const drawn = data[key];
    const flag = typeof values[0] === 'boolean';
    combo[key] = values.find((value) => value === given) ?? (flag ? (drawn === undefined || !values.includes(true) ? (given === undefined ? values[0] : false) : drawn !== 'false') : (values.find((value) => String(value) === drawn) ?? (given === undefined && values.includes('undefined') ? 'undefined' : values[0])));
  }
  if (widths) {
    const sorted = Object.entries(widths).sort(([, a], [, b]) => b - a);
    combo.kap = (sorted.find(([, room]) => room <= seen.box[2] + 1) ?? sorted.at(-1)!)[0];
  }
  if (states.length) combo.state = 'default';
  Object.assign(combo, fixed);
  const variant = keyOf(combo);
  const index = target.combos.findIndex((each) => keyOf(each) === variant);
  if (index < 0) return { why: `varyant yok: ${variant}`, needs: variant };
  const copy: Copy = { variant, index, texts: {}, icons: {}, arts: {}, slots: {} };
  let why = '';
  const fail = (what: string) => ((why ||= what), false);
  const propOf = (b: Raw): string | undefined => {
    if (b.t === 'text') return Object.entries(text).find(([, sample]) => sample === b.text)?.[0];
    if (b.t === 'icon') return Object.entries(icons).find(([, icon]) => icon.name === b.of)?.[0];
    if (b.t === 'art') return Object.entries(arts).find(([, art]) => art.name === artName(b.of ?? ''))?.[0];
    return b.t === 'slot' ? b.of : undefined;
  };
  /** Kapatılabilen parça: içindeki her şey seçmeli prop'lardan gelir. */
  const optional = (b: Raw): boolean => {
    const prop = propOf(b);
    if (prop) return optionalText.includes(prop) || Boolean(icons[prop]?.optional) || Boolean(arts[prop]?.optional) || Boolean(slots[prop]?.optional);
    return b.t === 'box' && b.kids.length > 0 && b.kids.every(optional);
  };
  const same = (a: Raw, b: Raw, path: number[]): boolean => {
    if (a.t !== b.t || (a.name !== b.name && a.t === 'box')) return fail(`${b.name}: başka parça (${a.t} ${a.name})`);
    const prop = propOf(b);
    if (b.t === 'text') return a.text === b.text && !(prop && optionalText.includes(prop)) ? true : prop ? ((copy.texts[prop] = a.text!), true) : fail(`"${a.text}" prop değil`);
    if (b.t === 'icon') return prop ? ((copy.icons[prop] = a.of!), true) : a.of === b.of || fail(`ikon ${a.of} prop değil`);
    if (b.t === 'art') return prop ? ((copy.arts[prop] = artName(a.of ?? '')), true) : a.of === b.of || fail(`çizim ${a.name} prop değil`);
    if (b.t === 'copy') {
      // İçteki örnek dıştakinin prop'uyla değişmez: birebir aynı olmalı.
      if (a.of !== b.of) return fail(`içte ${a.of}, ${b.of} değil`);
      const lines = (raw: Raw): string => `${raw.t}${raw.text ?? raw.of ?? ''}(${raw.kids.map(lines).join()})`;
      return lines(a) === lines(b) || fail(`içteki ${b.of} başka`);
    }
    // Kutu: seçmeli parça eksik olabilir, yuva kalan her şeyi alır.
    const at = b.kids.findIndex((kid) => kid.t === 'slot');
    const before = at < 0 ? b.kids : b.kids.slice(0, at);
    const after = at < 0 ? [] : b.kids.slice(at + 1);
    let i = 0;
    let end = a.kids.length;
    const keep = JSON.stringify(copy);
    for (const kid of before) {
      if (i < end && same(a.kids[i]!, kid, [...path, i])) i++;
      else if (optional(kid)) why = '';
      else return fail(`${kid.name} eksik`);
    }
    for (const kid of after.reverse()) {
      if (end > i && same(a.kids[end - 1]!, kid, [...path, end - 1])) end--;
      else if (optional(kid)) why = '';
      else return fail(`${kid.name} eksik`);
    }
    if (at >= 0) {
      if (end > i) copy.slots[b.kids[at]!.of!] = Array.from({ length: end - i }, (_, n) => [...path, i + n]);
      return true;
    }
    if (i === end) return true;
    Object.assign(copy, JSON.parse(keep));
    return fail(`fazla parça: ${a.kids[i]!.name}`);
  };
  return same(seen.kids[0]!, target.plain[index]!, []) ? { copy } : { why };
}
