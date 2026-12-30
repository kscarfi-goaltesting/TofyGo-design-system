// Figma tanımı elle yazılmaz: prop tipleri ve hikâyenin örnek değerleri okunur, görünüşü değiştiren her prop sağ panele çıkar.
import type { ComponentType, ReactNode } from 'react';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider, OverlayPreview } from '@ds/react';
import * as library from '@ds/react';
import * as iconSet from '@ds/icons';
import api from 'virtual:ds/api';
import { read, rootOf, type Raw } from './oku.ts';
import { combosOf, type Combo, type FigmaSpec, type State, type Value } from './spec.ts';
import { exceptions } from './istisna.tsx';
import { stateRows } from '../src/doc/states.ts';
import type { ComponentApi } from '../../../scripts/lib/api.ts';

type Props = Record<string, unknown>;
interface Module { default: { args?: Props; parameters?: { center?: boolean; audience?: string }; component?: unknown }; [story: string]: { args?: Props } | undefined }
const stories = import.meta.glob<Module>(['../src/components/*/*.stories.tsx', '!../src/components/*/*.native.stories.tsx']);
export interface Exception {
  args?: Props;
  /** Seçmeli içerik: hikâyelerin `args`ında olmayan prop'un örneği. Sağ panelde kapalı başlar. */
  more?: Props;
  /** Sığan bileşende kabını dolduran yuvalar (panelin içi). */
  fills?: string[];
  /** Sağ panele çıkmayan prop'lar */
  skip?: string[];
  /** Eksenin değerleri, ilki varsayılan */
  axes?: Record<string, readonly Value[]>;
  /** Verilip verilmemesi yerleşimi değiştiren içerik (GameCard `icon`): eksen olur, açık hâlinde bu örnek durur. */
  given?: Props;
  /** Değerin görünmesi için gereken öbür prop'lar: kendisi ya da hikâyenin adı. Anahtar `prop=değer`. */
  along?: Record<string, Props | string>;
  /** Uzun eksen (`word`): ilk ikisinden sonraki değerler öbür prop'larla çarpılmaz. */
  rare?: string[];
  /** Çizimin okunacağı öğe */
  root?: string;
  target?: string | null;
  width?: number | Record<string, number> | 'fit';
  height?: number;
  /** Yuva sayılmayan içerik: örnekteki parça olduğu gibi durur. */
  keep?: string[];
  /** Kodda başka bir prop'tan türeyen yazı: örneği sağ panelden değişir, kapatılabilir. */
  text?: Record<string, string>;
  most?: number;
  wrap?: (node: ReactNode) => ReactNode;
  /** Katman yerinde ve açık çizilir: her zaman ya da `open` varyantında. */
  preview?: 'on' | 'axis';
}

const never = /^(testID|className|id|ref|style|key|lang|headingLevel|level|form|autoComplete|enterKeyHint|inputMode|href|target|as)$|^on[A-Z]|^accessibility|^default[A-Z]|^auto[A-Z]|^animated$|^delayed$/;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const iconOf = (value: unknown): string | undefined => (value && typeof value === 'object' && 'paths' in value && 'name' in value ? String(value.name) : undefined);
const iconsIn = (raw: Raw | undefined): string[] => (raw ? [...(raw.t === 'icon' && raw.of ? [raw.of] : []), ...raw.kids.flatMap(iconsIn)] : []);
const isNode = (value: unknown) => typeof value === 'object' && value !== null && '$$typeof' in value;

/** Prop'larla çizer, okur, siler. Çizilemeyen birleşim `undefined` döner. */
async function shoot(list: { node: ReactNode; width: number | 'fit' }[], root?: string): Promise<(Raw | undefined)[]> {
  const host = document.createElement('div');
  document.body.append(host);
  const failed = new Map<number, unknown>();
  const roots = list.map(({ node, width }, i) => {
    const box = document.createElement('div');
    box.style.cssText = `inline-size:${width === 'fit' ? 720 : width}px;${width === 'fit' ? 'display:flex;align-items:start;' : ''}position:relative`;
    host.append(box);
    const own = createRoot(box, { onUncaughtError: (error) => failed.set(i, error) });
    own.render(<AppProvider theme="light" audience="child" contrast="normal" motion="reduce" locale="en"><div data-case="" style={{ display: width === 'fit' ? 'flex' : 'block', inlineSize: '100%' }}>{node}</div></AppProvider>);
    return { own, box };
  });
  // Çok sayıda kök parça parça çizilir: hepsi yerini alana kadar beklenir.
  const drawn = () => roots.every(({ box }, i) => failed.has(i) || box.querySelector('[data-case]')?.firstElementChild);
  for (let i = 0; i < 160 && !drawn(); i++) await wait(50);
  await wait(150);
  for (let i = 0; i < 40 && host.querySelector('.ds-art:not([data-ready])'); i++) await wait(50);
  const shots = roots.map(({ box }, i) => {
    const frame = box.querySelector('[data-case]');
    const el = rootOf(frame, root);
    if (i === 0 && (failed.has(i) || !el)) throw failed.get(i) ?? new Error('ilk çizim boş');
    return failed.has(i) || !el ? undefined : read(el);
  });
  for (const { own } of roots) own.unmount();
  host.remove();
  return shots;
}
const flat = (raw: Raw | undefined) => JSON.stringify(raw, (key, value: unknown) => (key === 'props' || key === 'data' ? undefined : typeof value === 'number' ? Math.round(value * 10) / 10 : value));
/** Yerleşimin biçimi: parçalar, yönleri ve satırları. */
const shape = (raw: Raw | undefined): string => (raw ? `${raw.t}${raw.name}${raw.s.dir}(${raw.kids.map((kid, i) => `${i && Math.abs(kid.box[1] - raw.kids[i - 1]!.box[1]) < 2 ? '|' : '/'}${shape(kid)}`).join('')})` : '');
/** Bileşenin kendi parçalarının ölçüsü de yerleşimdir. İçteki örnekler sayılmaz: onların geniş hâli kendi kümesindedir. */
const layout = (raw: Raw | undefined): string => (raw ? `${['display', 'dir', 'main', 'cross', 'padding-top', 'padding-left', 'row-gap', 'column-gap', 'align', ...(raw.t === 'text' ? ['font-size'] : []), ...(raw.t === 'art' ? ['width'] : [])].map((key) => raw.s[key]).join()}(${raw.t === 'copy' ? '' : raw.kids.map(layout).join('')})` : '');
const texts = (raw: Raw | undefined): string[] => (raw ? [...(raw.text ? [raw.text] : []), ...raw.kids.flatMap(texts)] : []);

export async function auto(name: string): Promise<FigmaSpec> {
  const own = exceptions[name] ?? {};
  const load = stories[`../src/components/${name}/${name}.stories.tsx`] ?? stories[`../src/components/${name}/${name}.web.stories.tsx`];
  if (!load) throw new Error(`${name}: hikâye yok`);
  const module = await load();
  const Component = (library as unknown as Record<string, ComponentType<Props>>)[name]!;
  const meta = module.default;
  const others = Object.entries(module).filter(([key]) => key !== 'default').map(([, story]) => story?.args ?? {});
  const props: ComponentApi['parts'][number]['props'] = (api as Record<string, ComponentApi>)[name]!.parts[0]!.props.filter((prop) => prop.only !== 'native' && !never.test(prop.name) && !own.skip?.includes(prop.name));
  const base: Props = { ...meta.args, ...own.args };
  // Verilince görünüşü değişen olay (ChildRow `onPress`, Chip `onRemove`) aç kapa eksenidir: işlevin kendisi Figma'da yoktur, varlığı vardır.
  const events = (api as Record<string, ComponentApi>)[name]!.parts[0]!.props.filter((prop) => prop.only !== 'native' && !prop.required && /^on[A-Z]/.test(prop.name) && !own.skip?.includes(prop.name)).map((prop) => prop.name);
  const fit = own.width === 'fit' || (own.width === undefined && Boolean(meta.parameters?.center));
  const first = own.width === undefined || own.width === 'fit' ? 342 : typeof own.width === 'number' ? own.width : Object.values(own.width)[0]!;
  const wide = fit ? ('fit' as const) : first;
  // İkonu eksen olan bileşende `true` hikâyenin ikonudur.
  const iconFor = (key: string) => others.map((args) => args[key]).find((x) => iconOf(x)) ?? iconSet.StarIcon;
  const element = (given: Props) => {
    const more = Object.fromEntries(Object.entries(given).map(([key, value]) => [key, typeof value === 'boolean' && own.given && key in own.given ? (value ? own.given[key] : undefined) : typeof value === 'boolean' && /^on[A-Z]/.test(key) ? (value ? () => {} : undefined) : value === 'undefined' ? undefined : typeof value === 'boolean' && own.axes?.[key] && props.find((prop) => prop.name === key)?.type === 'IconData' ? (value ? iconFor(key) : undefined) : value]));
    const { open, ...rest } = more;
    const along = Object.entries(given).map(([key, value]) => own.along?.[`${key}=${value}`]).map((extra) => (typeof extra === 'string' ? module[extra]!.args : extra));
    const drawn = createElement(Component, Object.assign({ ...base, ...(own.preview === 'axis' ? rest : more) }, ...along));
    const node = own.preview === 'on' || (own.preview === 'axis' && open === true) ? <OverlayPreview>{drawn}</OverlayPreview> : drawn;
    return own.wrap ? own.wrap(node) : node;
  };

  // 1. Hikâyelerden seçmeli içerik: açıklama, ikon, düğme.
  const extra: Props = {};
  const candidates = props.filter((prop) => base[prop.name] === undefined && !(own.given && prop.name in own.given) && !prop.values && prop.type !== 'boolean').flatMap((prop) => {
    const value = own.more?.[prop.name] ?? others.map((args) => args[prop.name]).find((x) => typeof x === 'string' || iconOf(x) || isNode(x));
    if (value !== undefined) return [[prop.name, value] as const];
    return prop.type === 'IconData' ? [[prop.name, iconSet.StarIcon] as const] : [];
  });
  const [plain, ...tried] = await shoot([{ node: element({}), width: wide }, ...candidates.map(([key, value]) => ({ node: element({ [key]: value }), width: wide }))], own.root);
  if (!plain) throw new Error(`${name}: çizilemedi`);
  // Verilmeyince kendi yazısı görünen prop (OfflineState `title`) seçmeli değildir: örneği o yazıdır.
  const usual: Record<string, string> = {};
  // Verilmeyince tonun kendi ikonu görünen prop (Alert `icon`) seçmeli değildir: her tonun ikonu ayrı bir özelliktir.
  const builtIn = new Map<string, number>();
  candidates.forEach(([key, value], i) => {
    if (iconOf(value) && tried[i]) {
      const [now, before] = [iconsIn(tried[i]), iconsIn(plain)];
      const place = now.findIndex((icon, at) => icon !== before[at]);
      if (place >= 0 && now.length === before.length) {
        builtIn.set(key, place);
        return;
      }
    }
    const [now, before] = [texts(tried[i]), texts(plain)];
    if (typeof value === 'string' && now.includes(value) && now.length === before.length) {
      const own = before.find((word) => !now.includes(word));
      if (own) {
        usual[key] = own;
        return;
      }
    }
    if (tried[i] && flat(tried[i]) !== flat(plain) && (typeof value !== 'string' || texts(tried[i]).includes(value))) extra[key] = value;
  });
  // Örnekte duran ama zorunlu olmayan içerik kapatılabilir; sağ panelde açık başlar.
  const given = props.filter((prop) => !prop.required && prop.type !== 'boolean' && !prop.values && !own.axes?.[prop.name] && (typeof base[prop.name] === 'string' || iconOf(base[prop.name]) || (isNode(base[prop.name]) && !own.keep?.includes(prop.name)))).map((prop) => prop.name);
  const bared = await shoot([{ node: element({}), width: wide }, ...given.map((key) => ({ node: element({ [key]: undefined }), width: wide }))], own.root);
  // Kaldırılınca yerine kendi yazısı gelen prop zorunlu gibidir.
  const removable = new Set(given.filter((_, i) => bared[i + 1] && flat(bared[i + 1]) !== flat(plain) && texts(bared[i + 1]).every((word) => texts(plain).includes(word))));
  // 2. Seçenekler: görünüşü değiştiren değer kalır.
  const full = { ...base, ...extra };
  const options = props.flatMap((prop): [string, Value[]][] => {
    if (own.axes?.[prop.name]) return [[prop.name, own.axes[prop.name]!.flatMap((value) => (value === '*' ? prop.values!.map((one) => one.slice(1, -1)).filter((one) => !own.axes![prop.name]!.includes(one)) : [value]))]];
    if (own.given && prop.name in own.given) return [[prop.name, base[prop.name] ? [true, false] : [false, true]]];
    const now = base[prop.name];
    if (prop.type === 'boolean') return [[prop.name, now === true ? [true, false] : [false, true]]];
    if (!prop.values) return [];
    const values = prop.values.filter((value) => /^'.*'$|^-?[\d.]+$|^(true|false)$/.test(value)).map((value): Value => (value.startsWith("'") ? value.slice(1, -1) : value === 'true' ? true : value === 'false' ? false : Number(value)));
    const usual = now ?? /^'(.*)'$/.exec(prop.default ?? '')?.[1];
    return values.length > 1 ? [[prop.name, usual !== undefined && values.includes(usual as Value) ? [usual as Value, ...values.filter((value) => value !== usual)] : values]] : [];
  });
  for (const key of events) options.push([key, base[key] ? [true, false] : [false, true]]);
  if (own.preview === 'axis') options.push(['open', [false, true]]);
  const trials = options.flatMap(([key, values]) => values.map((value) => ({ key, value })));
  const [start, ...shots] = await shoot([{ node: element(extra), width: wide }, ...trials.map(({ key, value }) => ({ node: element({ ...extra, [key]: value }), width: wide }))], own.root);
  const axes: Record<string, Value[]> = {};
  for (const [key, values] of options) {
    const looks = values.map((value) => flat(shots[trials.findIndex((x) => x.key === key && x.value === value)]));
    // Verilmeyen prop'un değeri: görünüşü onunla aynı olan.
    const usual = base[key] === undefined && !own.axes?.[key] ? looks.indexOf(flat(start)) : 0;
    const sorted = usual > 0 ? [values[usual]!, ...values.filter((_, i) => i !== usual)] : values;
    const drawn = sorted.filter((value) => looks[values.indexOf(value)] !== undefined);
    if (own.axes?.[key] || new Set(looks.filter(Boolean)).size > 1) axes[key] = drawn;
  }
  // 3. Yazılar, ikonlar, yuvalar
  // Kapalı başlayan bileşenin (Collapsible) yazısı ancak açık hâlinde görünür.
  const said = [start, ...shots].map(texts);
  const text: Record<string, string> = {};
  const optionalText: string[] = [];
  const icons: NonNullable<FigmaSpec['icons']> = {};
  const slots: NonNullable<FigmaSpec['slots']> = {};
  const arts: NonNullable<FigmaSpec['arts']> = {};
  for (const [key, place] of builtIn) {
    [start, ...shots].forEach((shot, i) => {
      const icon = iconsIn(shot)[place];
      if (icon && !Object.values(icons).some((each) => each.name === icon)) icons[i ? `${key} (${trials[i - 1]!.value})` : key] = { name: icon };
    });
  }
  const nodes = props.filter((prop) => isNode(full[prop.name]) && !own.keep?.includes(prop.name) && !(own.given && prop.name in own.given));
  for (const { name: key } of props) {
    const value = full[key] ?? usual[key];
    const icon = iconOf(value);
    // Fotoğraf prop'u: Figma'da çizimler sayfasından değiştirilir.
    const photo = typeof value === 'string' && /([\w-]+\.webp)(\?|$)/.exec(value)?.[1];
    if (photo) arts[key] = { name: `foto:${photo}`, ...(key in extra || removable.has(key) ? { optional: true } : {}) };
    if (icon) icons[key] = { name: icon, optional: !axes[key] && (base[key] === undefined || removable.has(key)) };
    if (typeof value === 'string' && !axes[key] && said.some((words) => words.filter((x) => x === value).length === 1)) {
      text[key] = value;
      if (key in extra || removable.has(key)) optionalText.push(key);
    }
  }
  for (const [key, value] of Object.entries(own.text ?? {})) {
    text[key] = value;
    optionalText.push(key);
  }
  if (nodes.length) {
    const marks = Object.fromEntries(nodes.map(({ name: key }) => [key, <div key={key} data-figma-slot={key} style={{ inlineSize: '100%', blockSize: 48 }} />]));
    // Kapalı bileşenin yuvası ancak açık hâlinde görünür.
    const marked = await shoot([{}, ...trials.map(({ key, value }) => ({ [key]: value }))].map((given) => ({ node: element({ ...extra, ...marks, ...given }), width: wide })), own.root);
    const find = (raw: Raw | undefined, key: string): Raw | undefined => (raw?.t === 'slot' && raw.name === key ? raw : raw?.kids.map((kid) => find(kid, key)).find(Boolean));
    for (const { name: key } of nodes) {
      const mark = marked.map((raw) => find(raw, key)).find(Boolean);
      // Enini içeriğinden alan yuva örnek bir kareyle durur.
      if (mark) slots[key] = { height: 48, ...(mark.box[2] < 1 || (fit && !own.fills?.includes(key)) ? { width: 48, fill: false } : {}), ...(key in extra || removable.has(key) ? { optional: true } : {}) };
    }
  }
  // 4. Genişlikle değişen yerleşim. Sınırlar kırılım token'larıdır.
  let width: FigmaSpec['width'] = typeof own.width === 'object' ? own.width : first;
  if (!fit && own.width === undefined) {
    const steps = [600, 840, 1280];
    const [narrow, ...wider] = await shoot([342, ...steps].map((size) => ({ node: element(extra), width: size })), own.root);
    const found = wider.findIndex((raw) => shape(raw) !== shape(narrow) || layout(raw) !== layout(narrow));
    if (found >= 0) width = { narrow: 342, wide: steps[found]! };
  }
  // 5. Etkileşim: bileşenin kendi basılan parçası
  // Belgedeki hâl tablosu hangi parçayı gösteriyorsa Figma'daki hâl de onundur.
  const row = stateRows[name];
  // Ancak olay verilince basılan bileşende (WordCard `onPress`) hâller olayın açık olduğu varyantlarındır.
  const event = Object.keys(axes).find((key) => /^on[A-Z]/.test(key));
  const still = own.target === undefined ? await pressable(element(extra), wide, own.root) : (own.target ?? undefined);
  const lively = still === undefined && own.target === undefined ? event : undefined;
  const target = own.target === null ? undefined : row?.target ?? still ?? (lively ? await pressable(element({ ...extra, [lively]: true }), wide, own.root) : undefined);
  // Kendi `state` prop'u olan bileşende (Stamp) eksen odur, basılma durumu yoktur.
  const ownState = 'state' in axes;
  const states: State[] = own.target === null || target === undefined || ownState ? [] : ['hover', ...(row?.field ? [] : (['pressed'] as const)), 'focus'];
  const most = own.most ?? 120;
  const draft: FigmaSpec = { axes, states, interactive: (combo) => combo.disabled !== true && combo.loading !== true && (!lively || combo[lively] === true), width, draw: () => null };
  const base0 = combosOf(draft)[0]!;
  const far = (combo: Combo) => Object.entries(combo).reduce((sum, [key, value]) => sum + (value === base0[key] ? 0 : own.rare?.includes(key) && axes[key]!.indexOf(value as Value) > 1 ? 2 : 1), 0);
  const all = combosOf(draft);
  let depth = Object.keys(base0).length;
  while (depth > 1 && all.filter((combo) => far(combo) <= depth).length > most) depth--;
  // Belgenin hâl tablosu durumla hâli çarpar: o hücrelerin varyantı her zaman vardır.
  const tabled = (combo: Combo) => Object.entries(combo).every(([key, value]) => value === base0[key] || ['status', 'state', 'disabled'].includes(key));
  const extraCombos = new Set(new URLSearchParams(location.search).getAll('ek'));
  return {
    ...draft,
    only: (combo) => far(combo) <= depth || tabled(combo) || extraCombos.has(Object.entries(combo).map(([key, value]) => `${key}=${value}`).join(', ')),
    text,
    optionalText,
    shown: [...removable, ...Object.keys(own.text ?? {})],
    icons,
    arts,
    slots,
    fit,
    ...(target ? { target } : {}),
    ...(target && row?.focus ? { focus: row.focus } : {}),
    ...(own.root ? { root: own.root } : {}),
    ...(own.height ? { height: () => own.height } : {}),
    draw: ({ state, kap: _, ...combo }, slot) => element({ ...extra, ...combo, ...(ownState ? { state } : {}), ...Object.fromEntries(Object.keys(slots).map((key) => [key, slot(key)])) }),
  };
}

/** Basılan ilk parçanın seçicisi; kökün kendisiyse `:scope`. */
async function pressable(node: ReactNode, width: number | 'fit', root?: string): Promise<string | undefined> {
  const box = document.createElement('div');
  box.style.inlineSize = `${width === 'fit' ? 720 : width}px`;
  document.body.append(box);
  const own = createRoot(box);
  own.render(<AppProvider theme="light" audience="child" motion="reduce" locale="en"><div data-case="">{node}</div></AppProvider>);
  await wait(80);
  const top = rootOf(box.querySelector('[data-case]'), root);
  const parts = 'button, a[href], input:not([type="hidden"]), textarea, select, [role="slider"], [role="tab"], [tabindex="0"]';
  const found = top?.matches(parts) ? top : [...(top?.querySelectorAll(parts) ?? [])].find((el) => !el.matches('[data-disabled], :disabled'));
  // Bütünü basılan kartta düğme görünmez bir örtüdür, hâli kartın kendisi taşır.
  const lone = found && getComputedStyle(found).position === 'absolute';
  const answer = !found ? undefined : found === top || (lone && top?.matches('.ds-press')) ? ':scope' : [...found.classList].find((x) => x.startsWith('ds-')) ? `.${[...found.classList].find((x) => x.startsWith('ds-'))!}` : found.tagName.toLowerCase();
  own.unmount();
  box.remove();
  return answer;
}
