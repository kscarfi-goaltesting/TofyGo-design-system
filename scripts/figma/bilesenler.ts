// Bileşenlerin Figma yükü: koddan okunan ağaç, varyant adları, geçişler.
//   node scripts/figma/bilesenler.ts Button Text …
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import type { Capture } from '../../apps/docs/figma/sahne.tsx';
import type { Combo } from '../../apps/docs/figma/spec.ts';
import { convert, keyOf } from './agac.ts';
import { idOf, idsOf, state, usedIn } from './durum.ts';
import { capture, openStage } from './sahne.ts';
import { digest, outDir, root, writePayload } from './yuk.ts';

const meta = JSON.parse(readFileSync(new URL('packages/tokens/dist/meta.json', root), 'utf8')) as { id: string; value: unknown }[];
const valueOf = (id: string) => String(meta.find((t) => t.id === id)!.value);
/** `60 ms press` → süre (sn) ve eğri. */
function motion(id: string) {
  const [, ms, , ease] = /^([\d.]+) ms( \+ [\d.]+ ms)? (\w+)/.exec(valueOf(id))!;
  return { duration: Number(ms) / 1000, ease: valueOf(`ease.${ease}`).split(', ').map(Number) };
}
const [pressIn, pressOut, trace, fade] = ['motion.press-in', 'motion.press-out', 'motion.trace', 'motion.fade'].map(motion);

/** Fare, basma ve klavye geçişleri. */
function wiresOf(combo: Combo, exists: (key: string) => boolean) {
  const to = (state: string) => keyOf({ ...combo, state });
  const wire = (trigger: object, state: string, move = trace!) => ({ trigger, to: to(state), ...move });
  const enter = { type: 'MOUSE_ENTER', delay: 0 };
  const leave = { type: 'MOUSE_LEAVE', delay: 0 };
  const down = { type: 'MOUSE_DOWN', delay: 0 };
  const up = { type: 'MOUSE_UP', delay: 0 };
  const tab = { type: 'ON_KEY_DOWN', device: 'KEYBOARD', keyCodes: [9] };
  const all = {
    default: [wire(enter, 'hover'), wire(down, 'pressed', pressIn), wire(tab, 'focus', fade)],
    hover: [wire(leave, 'default'), wire(down, 'pressed', pressIn)],
    pressed: [wire(up, 'hover', pressOut), wire(leave, 'default', pressOut)],
    focus: [wire(tab, 'default', fade), wire(down, 'pressed', pressIn)],
  }[String(combo.state)];
  return all?.filter((x) => exists(x.to));
}

function payload(shot: Capture) {
  const { trees, derived, problems } = convert(shot, idOf(shot.name));
  const used = usedIn(trees);
  const props: Record<string, object> = {};
  for (const [name, value] of Object.entries(shot.spec.text ?? {})) props[name] = { type: 'TEXT', value };
  for (const [name, { name: icon, optional }] of Object.entries(shot.spec.icons ?? {})) {
    props[name] = { type: 'ICON', value: icon, optional };
    used.icons.add(icon);
  }
  for (const [name, { name: art, optional }] of Object.entries(shot.spec.arts ?? {})) {
    props[name] = { type: 'ART', value: art, optional };
    used.arts.add(art);
  }
  for (const [name, { optional }] of Object.entries(shot.spec.slots ?? {})) props[name] = { type: 'SLOT', optional };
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
    variants: shot.combos.map((combo, i) => ({ key: keyOf(combo), tree: trees[i]!, wires: wiresOf(combo, (key) => keys.has(key)) })),
  };
  return { data, problems };
}

const names = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
// `--eski`: sayfa yeniden okunmaz, son okunan kullanılır.
const old = process.argv.includes('--eski');
mkdirSync(outDir, { recursive: true });
const stage = old ? undefined : await openStage();
try {
  for (const name of names) {
    const file = new URL(`${name}.json`, outDir);
    const shot = stage ? await capture(stage, name, Object.keys(state.bilesenler)) : (JSON.parse(readFileSync(file, 'utf8')) as Capture);
    if (stage) writeFileSync(file, JSON.stringify(shot));
    const { data, problems } = payload(shot);
    const counts = new Map<string, number>();
    for (const { path, what } of problems) counts.set(`${path}: ${what}`, (counts.get(`${path}: ${what}`) ?? 0) + 1);
    const { files } = writePayload(`bilesen-${idOf(name)}`, ['kur', 'bilesen'], data);
    console.log(`${name}: ${data.variants.length} hâl, ${data.derived.length} hesap, ${files.length} parça`, [...counts].slice(0, 12).map(([what, n]) => `${what} ×${n}`));
  }
} finally {
  await stage?.close();
}
