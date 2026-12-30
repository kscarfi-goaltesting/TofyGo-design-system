// Ekranda görülen bir bileşen, Figma'daki kümesinin bir örneği olabilir mi? Olabiliyorsa hangi varyant, hangi yazı ve ikonla.
// Karşılaştırılan iki ağaç: gördüğümüz (`a`) ve kümenin o varyantı (`b`). Fark yalnızca prop'larla açıklanabiliyorsa örnektir.
import type { Raw } from '../../apps/docs/figma/tip.ts';
import type { Capture } from '../../apps/docs/figma/tip.ts';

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
    // İkonu kapanan parçanın iç payı kümede kendi kuralıyla değişir.
    if (key === 'padding-left' && a.kids.length !== b.kids.length) return false;
    if (key === 'align') return /center/.test(x!) !== /center/.test(y!);
    return key !== 'border-color-top' || Number(a.s['border-top']) > 0 || Number(b.s['border-top']) > 0;
    // Tek satırlık yazıda hiza görünmez, yine de hizası tutan varyant yeğlenir.
  }).map((key) => `${a.t} ${a.name} ${key === 'align' && a.box[3] < Number(a.s['line-height']) * 1.5 ? 'tek-satır-align' : key} ${a.s[key]} ≠ ${b.s[key]}`);
  // Seçmeli parça eksik olabilir: her parça sıradaki adaşıyla karşılaştırılır.
  let next = 0;
  return [...own, ...a.kids.flatMap((kid) => {
    const j = b.kids.findIndex((one, i) => i >= next && one.t === kid.t && (kid.t !== 'box' || one.name === kid.name));
    if (j < 0) return [];
    next = j + 1;
    return lookOf(kid, b.kids[j]);
  })];
}

/** Kabın genişliği, üst öğeden gelen hiza ve o anki durum prop'larda yazmaz: görünüşü en çok tutan varyant seçilir. `theme`: örneğin durduğu kilitli tema. */
export function matchCopy(seen: Raw, target: Capture, artName: (of: string) => string, theme?: 'light' | 'dark'): Match {
  // Görünüş eşitse boy karar verir: açık ile kapalı hâl çoğu zaman yalnızca boyuyla ayrılır.
  const drawn = (copy: Copy) => (theme === 'dark' ? target.dark : target.plain)[copy.index];
  const gap = (copy: Copy) => Math.abs((drawn(copy)?.box[3] ?? seen.kids[0]!.box[3]) - seen.kids[0]!.box[3]);
  const off = (copy: Copy) => {
    const own = drawn(copy);
    const apart = gap(copy);
    return lookOf(seen.kids[0]!, own).length + (apart > 6 ? Math.min(0.9, apart / 1000) : 0);
  };
  const first = matchOne(seen, target, artName, {});
  const least = 'copy' in first ? off(first.copy) : Infinity;
  if (!least) return first;
  let best = { match: first, least };
  const aligns = seen.props?.align === undefined ? (target.spec.axes?.align ?? []) : [];
  // Gruptan gelen seçenek (ButtonGroup `shape`) düğmenin kendi prop'unda yazmaz.
  const quiet = Object.entries(target.spec.axes ?? {}).filter(([key, values]) => key !== 'align' && (key === 'open' || /^on[A-Z]/.test(key) || values[0] !== false) && seen.props?.[key] === undefined && seen.props?.[`default${key[0]!.toUpperCase()}${key.slice(1)}`] === undefined && seen.data?.[key] === undefined).flatMap(([key, values]) => values.slice(1).map((value) => ({ [key]: value })));
  const states = target.spec.states ?? [];
  for (const state of [undefined, ...states])
    for (const kap of [undefined, ...Object.keys(target.spec.widths ?? {})])
      for (const align of [undefined, ...aligns]) for (const group of [{}, ...quiet]) {
        const match = matchOne(seen, target, artName, { ...group, ...(kap ? { kap } : {}), ...(align ? { align } : {}), ...(state ? { state } : {}) });
        if (!('copy' in match)) continue;
        // Yalnızca boyu yaklaşıyor diye başka bir prop değeri (`size`) seçilmez: boy birebir tutmalıdır ya da görünüş farkı kapanmalıdır.
        // Dar ya da geniş hâl de öyledir: örneğin kendi eni hangi hâli söylüyorsa o yeğlenir (düğmeli Alert).
        const other = Boolean(kap) && 'copy' in first && target.combos[match.copy.index]!.kap !== target.combos[first.copy.index]!.kap;
        const left = off(match.copy) + (other || Object.keys(group).some((key) => key !== 'open' && !/^on[A-Z]/.test(key)) ? (gap(match.copy) < 1 ? 0.001 : 0.95) : 0);
        if (left < best.least) best = { match, least: left };
        if (!left) return match;
      }
  // Başka seçeneği seçili duran grup ya da menü, kabıyla büyüyen yazı kümesinde yoktur: örneği yanlış görünür, kendi katmanlarıyla çizilir.
  if ('copy' in best.match) {
    const wrong = lookOf(seen.kids[0]!, drawn(best.match.copy)).filter((line) => / (opacity|font-size|padding-left) \S+ ≠ /.test(line));
    if (wrong.length) return { why: `başka hâlde: ${wrong[0]}` };
  }
  return best.match;
}

function matchOne(seen: Raw, target: Capture, artName: (of: string) => string, fixed: Record<string, unknown>): Match {
  const { axes = {}, states = [], text = {}, optionalText = [], icons = {}, arts = {}, slots = {}, widths } = target.spec;
  const props = seen.props ?? {};
  const data = seen.data ?? {};
  const combo: Record<string, unknown> = {};
  for (const [key, values] of Object.entries(axes)) {
    // Kendi kendini yöneten örnek (`defaultChecked`, `defaultOpen`) aynı görünüşün ilk hâlidir.
    const given = props[key] ?? props[`default${key[0]!.toUpperCase()}${key.slice(1)}`];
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
  /** Görünmeyen dokunma katmanı: basılmayan örnekte hiç çizilmez. */
  const ghost = (raw: Raw) => raw.t === 'box' && /^(before|state)$/.test(raw.name) && Number(raw.s.opacity) === 0 && !raw.kids.length;
  const same = (a: Raw, b: Raw, path: number[]): boolean => {
    // Kökün adı dıştaki bileşenin verdiği sınıftan gelebilir (PageHeader `title`).
    if (a.t !== b.t || (a.name !== b.name && a.t === 'box' && path.length)) return fail(`${b.name}: başka parça (${a.t} ${a.name})`);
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
      while (i < end && ghost(a.kids[i]!) && a.kids[i]!.name !== kid.name) i++;
      if (i < end && same(a.kids[i]!, kid, [...path, i])) i++;
      else if (optional(kid) || ghost(kid)) why = '';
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
    while (i < end && ghost(a.kids[i]!)) i++;
    if (i === end) return true;
    Object.assign(copy, JSON.parse(keep));
    return fail(`fazla parça: ${a.kids[i]!.name}`);
  };
  return same(seen.kids[0]!, target.plain[index]!, []) ? { copy } : { why };
}
