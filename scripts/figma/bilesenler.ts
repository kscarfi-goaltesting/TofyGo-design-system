// Bileşenlerin Figma yükü: koddan okunan ağaç, varyant adları, geçişler.
//   node scripts/figma/bilesenler.ts Button Text …
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import type { Capture } from '../../apps/docs/figma/tip.ts';
import type { Combo } from '../../apps/docs/figma/spec.ts';
import { convert, keyOf } from './agac.ts';
import { idOf, idsOf, knownIn, state, usedIn } from './durum.ts';
import { capture, openStage } from './sahne.ts';
import { digest, outDir, root, writePayload } from './yuk.ts';

const ledger = new URL('docs/figma/hareketler.json', root);
const meta = JSON.parse(readFileSync(new URL('packages/tokens/dist/meta.json', root), 'utf8')) as { id: string; value: unknown }[];
const valueOf = (id: string) => String(meta.find((t) => t.id === id)!.value);
/** `60 ms press` → süre (sn) ve eğri. */
function motion(id: string) {
  const [, ms, , ease] = /^([\d.]+) ms( \+ [\d.]+ ms)? (\w+)/.exec(valueOf(id))!;
  return { duration: Number(ms) / 1000, ease: valueOf(`ease.${ease}`).split(', ').map(Number) };
}
const [pressIn, pressOut, trace, fade] = ['motion.press-in', 'motion.press-out', 'motion.trace', 'motion.fade'].map(motion);

interface Moment { when: string; what: string; tokens: string[] }
/** Belgedeki hareket kayıtları: `motion.moments`. */
const momentsOf = async (name: string) => ((await import(new URL(`apps/docs/src/components/${name}/${name}.doc.ts`, root).href)) as { default: { motion?: { moments?: Moment[] } } }).default.motion?.moments ?? [];
/** Dokununca değişen seçenekler ve kaydı: hangi sözcük açar, hangisi kapatır. */
const toggles: Record<string, [on: RegExp, off: RegExp]> = {
  open: [/açıl|süzgece basılır/i, /kapan|süzgece basılır/i],
  checked: [/işaretlen|seçil|seçin|açıl|değiş/i, /işaret kalk|kapan|değiş/i],
  selected: [/seçil|seçin|değiş|açılınca/i, /kalk|bırakıl|değiş|kapanınca/i],
  flipped: [/^dokununca/i, /^dokununca/i],
  playing: [/ses başla/i, /ses (bit|dur)/i],
  showDetail: [/satıra basınca/i, /geri dönünce/i],
  collapsed: [/daral|değiş|kapan/i, /genişle|değiş|açıl/i],
};
const low = (text: string) => text.toLocaleLowerCase('tr');
const pace = (moment: Moment | undefined) => {
  const id = moment?.tokens.includes('motion.open') ? 'motion.open' : moment?.tokens.find((token) => /^motion\.(?!reduced)/.test(token) && / ms/.test(valueOf(token)));
  return id ? { id, ...motion(id) } : undefined;
};
/** Kaydın Figma'daki karşılığı: `docs/figma/hareketler.json`. */
/** Kendi kendine dönen bileşenler: Figma Motion ile kurulu. */
const looping = new Set(['Spinner', 'Skeleton']);
const counterparts: Record<string, { when: string; tokens: string[]; figma: string }[]> = {};

/** Fare, basma, klavye ve açma kapama geçişleri. */
function wiresOf(combo: Combo, exists: (key: string) => boolean, moments: Moment[]) {
  const to = (state: string) => keyOf({ ...combo, state });
  // Bırakınca geri gelişin süresi kayıttaki ikinci token'dır: satırlar `trace`, butonlar `press-out` ile döner.
  const back = moments.find(({ when, tokens }) => touched.test(low(when)) && tokens[0] === 'motion.press-in')?.tokens[1] === 'motion.trace' ? trace! : pressOut;
  const wire = (trigger: object, state: string, move = trace!) => ({ trigger, to: to(state), ...move });
  const enter = { type: 'MOUSE_ENTER', delay: 0 };
  const leave = { type: 'MOUSE_LEAVE', delay: 0 };
  const down = { type: 'MOUSE_DOWN', delay: 0 };
  const up = { type: 'MOUSE_UP', delay: 0 };
  const tab = { type: 'ON_KEY_DOWN', device: 'KEYBOARD', keyCodes: [9] };
  const all = {
    default: [wire(enter, 'hover'), wire(down, 'pressed', pressIn), wire(tab, 'focus', fade)],
    hover: [wire(leave, 'default'), wire(down, 'pressed', pressIn)],
    pressed: [wire(up, 'hover', back), wire(leave, 'default', back)],
    focus: [wire(tab, 'default', fade), wire(down, 'pressed', pressIn)],
  }[String(combo.state)];
  const list: { trigger: object; to: string; duration: number; ease: number[] }[] = (all ?? []).filter((x) => exists(x.to));
  for (const [axis, [on, off]] of Object.entries(toggles)) {
    if (typeof combo[axis] !== 'boolean' || combo.disabled === true || combo.readOnly === true) continue;
    const move = pace(moments.find(({ when }) => (combo[axis] ? off : on).test(low(when))) ?? moments.find(({ when }) => on.test(low(when))));
    if (!move) continue;
    const next = { ...combo, [axis]: !combo[axis] };
    const target = [next, { ...next, state: 'hover' }, { ...next, state: 'default' }].map((x) => keyOf('state' in combo ? x : next)).slice(combo.state === 'pressed' ? 1 : 0).find(exists);
    if (!target) continue;
    const { id: _, ...how } = move;
    if (combo.state === 'pressed') {
      // Bırakmak hem basılmayı bitirir hem değeri çevirir.
      const at = list.findIndex(({ trigger }) => (trigger as { type: string }).type === 'MOUSE_UP');
      if (at >= 0) list.splice(at, 1);
      list.push({ trigger: up, to: target, ...how });
    } else if (!exists(keyOf({ ...combo, state: 'pressed' }))) list.push({ trigger: { type: 'ON_CLICK' }, to: target, ...how });
    break;
  }
  return list;
}
const touched = /(?<!ekrana |yere |harfe |yeniden |içine )(basınca|basılır|basılınca|dokununca|tutunca)/;
function counterpart(shot: Capture, { when: given, tokens }: Moment): string {
  const when = low(given);
  const states = shot.spec.states ?? [];
  const axes = shot.spec.axes ?? {};
  if (/azalt/i.test(when)) return 'not: Figma önizlemesinin azaltılmış hareket hâli yoktur';
  if (/^bırak/i.test(when) && states.includes('pressed')) return `geçiş: pressed → hover, MOUSE_UP, ${tokens[0]}`;
  if (/odak/i.test(when) && states.includes('focus')) return 'geçiş: default → focus, Tab';
  if (/üstüne|gezin/i.test(when) && states.includes('hover')) return 'geçiş: default → hover, MOUSE_ENTER';
  for (const [axis, [on, off]] of Object.entries(toggles)) if (axes[axis] && (on.test(when) || off.test(when))) return `geçiş: ${axis} false ↔ true, ${tokens[0]}`;
  if (touched.test(when) && states.includes('pressed')) return `geçiş: default → pressed, MOUSE_DOWN, ${tokens.find((token) => token === 'motion.press-in') ?? 'motion.press-in'}`;
  if (/^beklerken|^bekleme/.test(when) && looping.has(shot.name)) return 'Figma Motion: kendi kendine döner';
  const status = ['status', 'state', 'phase', 'tone', 'value', 'done', 'visible', 'loading'].find((axis) => axes[axis]);
  if (/bekle|yükle|playing|sürerken/i.test(when) && axes.loading) return 'varyant: loading, Figma Motion ile döner';
  if (status) return `varyant: ${status}. Değeri uygulama verir, önizlemede sağ panelden seçilir`;
  if (/dar pencerede/.test(when)) return 'not: telefonda Sheet biçimini alır, o hâl Sheet kümesindedir';
  if (/ekrana dokununca|içine basılınca/.test(when)) return 'not: dokunuş süren hareketi keser, önizlemede kesilecek hareket yoktur';
  if (touched.test(when)) return 'not: basılan parça başka bir bileşenin kopyasıdır, hareketi o kümededir';
  if (/gelin|gelir|geliş|gelirken|kapan|açıl|belir|çıkınca|yüklenin|kalmayınca|gidince/.test(when)) return 'not: bileşenin sahnede olmadığı hâl kümede yoktur, geliş ve gidiş önizlemede oynamaz';
  return 'not: hareketi başlatan şey (ses, süre, kaydırma, veri) Figma bileşeninde yoktur';
}

const known = knownIn(state.bilesenler);
function payload(shot: Capture, moments: Moment[]) {
  const { trees, derived, problems } = convert(shot, idOf(shot.name), known);
  const used = usedIn(trees);
  const props: Record<string, object> = {};
  const on = (name: string) => (shot.spec.shown?.includes(name) ? { on: true } : {});
  for (const [name, value] of Object.entries(shot.spec.text ?? {})) props[name] = { type: 'TEXT', value, optional: shot.spec.optionalText?.includes(name), ...on(name) };
  for (const [name, { name: icon, optional }] of Object.entries(shot.spec.icons ?? {})) {
    props[name] = { type: 'ICON', value: icon, optional, ...on(name) };
    used.icons.add(icon);
  }
  for (const [name, { name: art, optional }] of Object.entries(shot.spec.arts ?? {})) {
    props[name] = { type: 'ART', value: art, optional, ...on(name) };
    used.arts.add(art);
  }
  for (const [name, { optional }] of Object.entries(shot.spec.slots ?? {})) props[name] = { type: 'SLOT', optional, ...on(name) };
  const keys = new Set(shot.combos.map(keyOf));
  const states = shot.spec.states?.length ?? 0;
  const [last] = Object.values(shot.spec.axes ?? {}).slice(-1);
  const data = {
    // Kod değişince iş baştan başlar.
    version: digest(['kur', 'bilesen'].map((file) => readFileSync(new URL(`calistir/${file}.js`, import.meta.url), 'utf8')).join('')),
    name: shot.name,
    page: shot.name,
    columns: states ? states + 1 : (last?.length ?? 1),
    derived,
    props,
    ...idsOf(shot.name, used),
    variants: shot.combos.map((combo, i) => ({ key: keyOf(combo), tree: trees[i]!, wires: wiresOf(combo, (key) => keys.has(key), moments) })),
  };
  return { data, problems };
}

const names = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
// `--eski`: sayfa yeniden okunmaz, son okunan kullanılır. `--koru`: Figma'daki varyantların kimliği korunur, içleri yenilenir.
const old = process.argv.includes('--eski');
// `--gecis`: küme kurulmaz, yalnız varyantların arasındaki prototip bağlantıları denetlenip yenilenir.
const onlyWires = process.argv.includes('--gecis');
const wiring: { set: string; name: string; wires: unknown[] }[] = [];
mkdirSync(outDir, { recursive: true });
const stage = old ? undefined : await openStage();
try {
  for (const name of names) {
    const file = new URL(`${name}.json`, outDir);
    const shot = stage ? await capture(stage, name) : (JSON.parse(readFileSync(file, 'utf8')) as Capture);
    if (stage) writeFileSync(file, JSON.stringify(shot));
    const moments = await momentsOf(name);
    const { data, problems } = payload(shot, moments);
    counterparts[name] = moments.map((moment) => ({ when: moment.when, tokens: moment.tokens, figma: counterpart(shot, moment) }));
    if (onlyWires) {
      wiring.push({ set: state.bilesenler[name]!.id, name, wires: data.variants.filter(({ wires }) => wires.length).map(({ key, wires }) => [key, wires]) });
      continue;
    }
    const counts = new Map<string, number>();
    for (const { path, what } of problems) counts.set(`${path}: ${what}`, (counts.get(`${path}: ${what}`) ?? 0) + 1);
    const { files } = writePayload(`bilesen-${idOf(name)}`, ['kur', 'bilesen'], process.argv.includes('--koru') ? { ...data, keep: true } : data);
    console.log(`${name}: ${data.variants.length} hâl, ${data.derived.length} hesap, ${files.length} parça`, [...counts].slice(0, 12).map(([what, n]) => `${what} ×${n}`));
  }
  if (onlyWires) console.log('gecisler', wiring.length, writePayload('gecisler', ['gecisler'], { sets: wiring }).files.length);
  const before = existsSync(ledger) ? (JSON.parse(readFileSync(ledger, 'utf8')) as typeof counterparts) : {};
  writeFileSync(ledger, `${JSON.stringify(Object.fromEntries(Object.entries({ ...before, ...counterparts }).sort(([a], [b]) => a.localeCompare(b, 'en'))), null, 1)}\n`);
} finally {
  await stage?.close();
}
