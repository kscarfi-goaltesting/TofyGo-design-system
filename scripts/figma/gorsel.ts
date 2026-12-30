// Figma ağacını tarayıcıda çizer ve bileşenin gerçek görünümüyle piksel piksel karşılaştırır, açık ve koyu temada.
//   node scripts/figma/gorsel.ts Button Switch [--kayit <klasör>] [--en-cok 24]
// Figma'ya göndermeden yakalar: örtülen işaret, yanlış sıra, eksik parça, yanlış renk, tema kilidi.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import * as icons from '../../packages/icons/dist/index.js';
import { convert, type Node } from './agac.ts';
import { folders } from './cizim-adlari.ts';
import { idOf } from './durum.ts';
import { openStage } from './sahne.ts';
import { outDir, root } from './yuk.ts';

const require = createRequire(new URL('package.json', root));
const { PNG } = require('pngjs') as typeof import('pngjs');
const args = process.argv.slice(2);
const option = (name: string) => (args.includes(name) ? args.splice(args.indexOf(name), 2)[1] : undefined);
const folder = option('--kayit');
const most = Number(option('--en-cok') ?? 24);

interface Variable { name: string; values: Record<string, number | string | { alias: string }> }
const tokens = JSON.parse(readFileSync(new URL('packages/tokens/dist/figma.json', root), 'utf8')) as { collections: { variables: Variable[] }[]; textStyles: { name: string; bind: Record<string, string> }[] };
const variables = new Map(tokens.collections.flatMap(({ variables: list }) => list.map((one) => [one.name, one] as const)));
const valueOf = (name: string, mode: string): string | number => {
  const { values } = variables.get(name) ?? { values: { '': '#ff00ff' } };
  const value = (values as Variable['values'])[mode] ?? Object.values(values)[0]!;
  return typeof value === 'object' ? valueOf(value.alias, mode) : value;
};
const styles = new Map(tokens.textStyles.map(({ name, bind }) => [name, bind]));
const paths = new Map(Object.values(icons as Record<string, unknown>).flatMap((icon) => (icon && typeof icon === 'object' && 'paths' in icon ? [[(icon as unknown as { name: string }).name, icon as unknown as { grid: number; paths: { d: string; evenOdd?: boolean }[] }] as const] : [])));

/** `word/apple` → markanın çizim dosyası. */
const files = new Map<string, string | undefined>();
const fileOf = (of: string): string | undefined => {
  if (files.has(of)) return files.get(of);
  const [kind, name] = of.split('/');
  const folder = Object.entries(folders).find(([, value]) => value === kind)?.[0];
  const path = folder && name && new URL(`brands/tofygo/${folder}/${name}.svg`, root);
  const found = path && existsSync(path) ? `data:image/svg+xml;base64,${Buffer.from(readFileSync(path, 'utf8').replace(/preserveAspectRatio="[^"]*"/, '').replace('<svg ', '<svg preserveAspectRatio="none" ')).toString('base64')}` : undefined;
  files.set(of, found);
  return found;
};

function html(node: Node, mode: string, from: [number, number], drawings: Record<string, string>): string {
  if (node.mode) mode = node.mode === 'dark' ? 'Koyu' : 'Açık';
  const paint = (name?: string) => (name ? String(valueOf(name, mode)) : 'transparent');
  const css: string[] = ['position:absolute', 'box-sizing:border-box', `left:${node.b[0] - from[0]}px`, `top:${node.b[1] - from[1]}px`, `width:${node.b[2]}px`, `height:${node.b[3]}px`];
  if (node.op) css.push(`opacity:${node.op[0]}`);
  if (node.turn) css.push(`transform:rotate(${node.turn}deg)`);
  if (node.n === 'focus-ring') {
    // Figma'da halka kutunun dışına çizilir.
    const o = node.sw?.[0]?.[0] ?? 0;
    css.push(`outline:${o}px solid ${paint(node.stroke)}`, node.rad ? `border-radius:${node.rad.map(([x]) => `${x}px`).join(' ')}` : '');
    return `<div style='${css.join(';')}'></div>`;
  }
  if (node.t === 'T') {
    const bind = node.style ? styles.get(node.style) : undefined;
    const get = (key: string) => valueOf(bind![key]!, mode);
    if (bind) css.push(`font:${get('fontWeight')} ${get('fontSize')}px/${node.b[3] / Math.max(1, Math.round(node.b[3] / Number(get('lineHeight'))))}px "${get('fontFamily')}"`);
    else if (node.font) css.push(`font:${node.font[0]} ${node.font[1][0]}px/${node.font[2][0]}px "${node.font[3]}"`);
    css.push(`color:${paint(node.fill)}`, `text-align:${(node.align ?? 'LEFT').toLowerCase()}`, node.sh === 'HUG' ? 'white-space:pre' : 'white-space:pre-wrap;text-wrap:pretty', node.deco ? `text-decoration:underline ${node.deco[0] || 'auto'}px;text-underline-offset:${node.deco[1] || 'auto'}px` : '', node.lines ? 'white-space:nowrap;overflow:hidden' : '');
    const text = String(node.text ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
    return `<div style='${css.join(';')}'>${text}</div>`;
  }
  if (node.t === 'I') return `<svg style='${css.join(';')}' viewBox="0 0 ${paths.get(node.of!)?.grid ?? 24} ${paths.get(node.of!)?.grid ?? 24}" fill="${paint(node.fill)}">${(paths.get(node.of!)?.paths ?? []).map(({ d, evenOdd }) => `<path fill-rule="${evenOdd ? 'evenodd' : 'nonzero'}" d="${d}"/>`).join('')}</svg>`;
  if (node.t === 'A' && drawings[node.of!]) return `<div style='${css.join(';')};color:${paint(node.fill)}'>${drawings[node.of!]!.replace(/<svg/, `<svg style="width:100%;height:100%;display:block;${node.fill ? `fill:${paint(node.fill)}` : ''}"`)}</div>`;
  const file = node.t === 'A' && fileOf(node.of!);
  if (file) return `<img style='${css.join(';')};object-fit:fill' src="${file}">`;
  // Başka bileşenin kopyası, dosyadan gelen çizim ve boş yuva iki tarafta da örtülür.
  if (node.t === 'A' || node.t === 'C' || node.t === 'S') return `<div data-ort style='${css.join(';')};background:#808080'></div>`;
  css.push(`background:${paint(node.fill)}`);
  if (node.stroke) css.push('border-style:solid', `border-color:${paint(node.stroke)}`, `border-width:${(node.sw ?? []).map(([x]) => `${x}px`).join(' ')}`);
  if (node.rad) css.push(`border-radius:${node.rad.map(([x]) => `${x}px`).join(' ')}`);
  if (node.clip) css.push('overflow:hidden');
  const inner: [number, number] = node.stroke ? [node.b[0] + (node.sw?.[3]?.[0] ?? 0), node.b[1] + (node.sw?.[0]?.[0] ?? 0)] : [node.b[0], node.b[1]];
  return `<div style='${css.join(';')}'>${(node.k ?? []).map((kid) => html(kid, mode, inner, drawings)).join('')}</div>`;
}

const stage = await openStage();
let bad = 0;
for (const name of args) {
  try {
    // Küçük harfle başlayan ad temel belge sayfasıdır (`temel-renk`): bölümleri karşılaştırılır.
    // `ekran-Welcome-Default` örnek ekrandır.
    const [, screen, story] = /^ekran-(\w+)-(\w+)$/.exec(name) ?? [];
    const page = !screen && /^[a-z]/.test(name);
    const shot = JSON.parse(readFileSync(new URL(`${page ? 'sayfa-' : ''}${name}.json`, outDir), 'utf8')) as Parameters<typeof convert>[0];
    const { trees } = convert(shot, screen ? name.toLowerCase() : idOf(name));
    if (screen) await stage.page.setViewportSize({ width: Math.round(trees[0]!.b[2]), height: shot.heights[0]! });
    await stage.open(screen ?? name, 'light', [], screen ? { ekran: story! } : page && shot.combos.map(({ bolum }) => String(bolum)));
    const { spec, combos } = await stage.page.evaluate(() => window.about());
    await stage.force(spec, combos);
    // Okurken elenen durumlar atlanır: hâller adlarıyla eşlenir.
    const key = (combo: object) => JSON.stringify(Object.entries(combo).sort());
    const index = new Map(combos.map((combo, i) => [key(combo), i]));
    const step = Math.max(1, Math.ceil(trees.length / most));
    const found: { i: number; theme: string; share: number }[] = [];
    const chosen = shot.combos.map((combo, i) => [i, index.get(key(combo)) ?? index.get(key({ ...combo, state: 'default' }))] as const).filter(([i, at]) => at !== undefined && (i % step === 0 || i < 6));
    for (const [theme, mode] of [['light', 'Açık'], ['dark', 'Koyu']] as const) {
      await stage.page.evaluate((x) => window.paint(x), theme);
      const ground = String(valueOf('surface/canvas', mode));
      for (const [i, at] of chosen) {
        const tree = trees[i]!;
        const [w, h] = [Math.ceil(tree.b[2]) + 16, screen ? shot.heights[0]! : Math.ceil(tree.b[3]) + 16];
        const drawn = html(tree, mode, [-8, -8], shot.drawings);
        // Gerçek hâl ile ağacı aynı yere, sırayla koyar.
        const place = await stage.page.evaluate(({ at, drawn, w, h, ground, block }) => {
          const real = document.querySelector<HTMLElement>(`[data-case="${at}"] [data-figma-root]`) ?? (document.querySelector(`[data-case="${at}"]`)!.firstElementChild as HTMLElement);
          real.scrollIntoView({ block });
          const seen = real.getBoundingClientRect();
          // Basılınca inen bileşen: ağaçta kutu yerinde durur, içi iner.
          const css = getComputedStyle(real);
          const move = css.transform !== 'none' ? new DOMMatrix(css.transform).f : 0;
          const drop = css.translate !== 'none' ? parseFloat(css.translate.split(' ')[1] ?? '0') : 0;
          const box = { left: seen.left, top: seen.top - move - drop };
          document.body.style.background = ground;
          document.querySelector('#agac')?.remove();
          const host = document.createElement('div');
          host.id = 'agac';
          host.style.cssText = `position:fixed;z-index:99999;left:${box.left - 8}px;top:${box.top - 8}px;width:${w}px;height:${h}px;background:${ground};visibility:hidden`;
          host.innerHTML = drawn;
          document.body.append(host);
          return { x: box.left - 8, y: box.top - 8, masks: [...host.querySelectorAll('[data-ort]')].map((el) => el.getBoundingClientRect()).map((r) => [r.left - box.left + 8, r.top - box.top + 8, r.width, r.height]) };
        }, { at: at!, drawn, w, h, ground, block: screen ? ('start' as const) : ('center' as const) });
        const clip = { x: Math.max(0, place.x), y: Math.max(0, place.y), width: Math.min(w, 1390), height: Math.min(h, 1390) };
        const take = async () => PNG.sync.read(await stage.page.screenshot({ clip }));
        const real = await take();
        await stage.page.evaluate(() => (document.querySelector<HTMLElement>('#agac')!.style.visibility = 'visible'));
        const ours = await take();
        await stage.page.evaluate(() => document.querySelector('#agac')!.remove());
        let wrong = 0;
        let all = 0;
        for (let y = 0; y < real.height; y++)
          for (let x = 0; x < real.width; x++) {
            if (place.masks.some(([mx, my, mw, mh]) => x >= mx! - 2 && x <= mx! + mw! + 2 && y >= my! - 2 && y <= my! + mh! + 2)) continue;
            all++;
            // Harfin kenar yumuşatması bir piksel kayabilir: komşusunda da bulunmayan renk farktır.
            const at = (y * real.width + x) * 4;
            const near = [0, -4, 4, -4 * real.width, 4 * real.width].some((d) => [0, 1, 2].every((c) => Math.abs((real.data[at + c] ?? 0) - (ours.data[at + d + c] ?? 0)) < 40));
            if (!near) wrong++;
          }
        const share = (100 * wrong) / Math.max(1, all);
        found.push({ i, theme, share });
        if (folder && share > 0.6) {
          mkdirSync(folder, { recursive: true });
          const both = new PNG({ width: real.width * 2 + 8, height: real.height });
          PNG.bitblt(real, both, 0, 0, real.width, real.height, 0, 0);
          PNG.bitblt(ours, both, 0, 0, real.width, real.height, real.width + 8, 0);
          (await import('node:fs')).writeFileSync(`${folder}/${name}-${theme}-${i}.png`, PNG.sync.write(both));
        }
      }
    }
    const off = found.filter(({ share }) => share > 0.6).sort((a, b) => b.share - a.share);
    if (off.length) bad++;
    console.log(`${off.length ? '✗' : '✓'} ${name} ${found.length} görüntü${off.length ? `, farklı ${off.length}: ${off.slice(0, 4).map(({ i, theme, share }) => `${theme} ${i} %${share.toFixed(1)}`).join(', ')}` : ''}`);
  } catch (error) {
    bad++;
    console.log(`✗ ${name} ${String(error).slice(0, 200)}`);
  }
}
await stage.close();
process.exitCode = bad ? 1 : 0;
