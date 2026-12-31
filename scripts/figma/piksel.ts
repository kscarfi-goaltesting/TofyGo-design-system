// Koddan çizilen her hâli, Figma'daki varyantın yerine konacak boyda kaydeder. Karşılaştırmayı `piksel.py` yapar.
//   node scripts/figma/piksel.ts <yerler.json> <çıktı klasörü> Button Card …
// `yerler.json`: Figma'dan okunan `[{ name, kapali: [kapalı duran seçmeli parçalar], v: [{ id, w, h, hash }] }]`. `hash`, varyant özelliklerinin FNV-1a özetidir.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { needed, openStage } from './sahne.ts';

const [spots, out, ...names] = process.argv.slice(2) as [string, string, ...string[]];
interface Variant { id: string; w: number; h: number; hash: number }
const sets = new Map((JSON.parse(readFileSync(spots, 'utf8')) as { name: string; kapali: string[]; v: Variant[] }[]).map((set) => [set.name, set]));
const hash = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
};
const keyOf = (combo: object) => hash(Object.entries(combo).map(([key, value]) => `${key}=${String(value)}`).sort().join('|'));

const stage = await openStage();
for (const name of names) {
  try {
    const variants = sets.get(name)!.v;
    // Kapalı parça kalkınca basılan parça değişebilir: ek hâl, durumlu adıyla da istenir.
    const extra = (needed[name] ?? []).flatMap((key) => (key.includes('state=') ? [key] : [key, `${key}, state=default`]));
    await stage.open(name, 'light', extra, false, sets.get(name)!.kapali);
    const { spec, combos } = await stage.page.evaluate(() => window.about());
    await stage.force(spec, combos);
    // Tema denemesinde yeniden kurulan çizimler inene kadar beklenir.
    await stage.drawn();
    await stage.page.waitForTimeout(300);
    const index = new Map<number, number>();
    combos.forEach(({ state, ...rest }, i) => (state === 'default' || state === undefined) && index.set(keyOf(rest), i));
    combos.forEach((combo, i) => index.set(keyOf(combo), i));
    // Görünüşü değiştirmeyen prop (`onSelect`) Figma'da yoktur: ilk değeriyle eşleşir.
    const first = combos[0]!;
    for (const axis of Object.keys(first)) {
      combos.forEach((combo, i) => {
        if (combo[axis] !== first[axis]) return;
        const { [axis]: _, ...rest } = combo;
        if (!index.has(keyOf(rest))) index.set(keyOf(rest), i);
      });
    }
    // Küsuratlı yer kenarları bulandırır: her hâl tam piksele oturur.
    await stage.page.evaluate(() => {
      document.body.style.background = '#fff';
      document.querySelector<HTMLElement>('.figma-scope')!.style.background = '#fff';
      for (const frame of document.querySelectorAll<HTMLElement>('[data-case]')) {
        const top = frame.getBoundingClientRect().top + scrollY;
        frame.style.marginBlockStart = `${Math.ceil(top - 0.01) - top}px`;
      }
    });
    mkdirSync(`${out}/${name}`, { recursive: true });
    const list: { id: string; combo?: object; box?: number[] }[] = [];
    for (const { id, w, h, hash: key } of variants) {
      const at = index.get(key) ?? (combos.length === 1 ? 0 : undefined);
      if (at === undefined) {
        list.push({ id });
        continue;
      }
      const box = await stage.page.evaluate((i) => {
        // Komşu hâlin karakteri kutusundan taşıp görüntüye girmesin. `visibility` ortak kırpma şekillerini de gizler, damga boş çıkar.
        for (const frame of document.querySelectorAll<HTMLElement>('[data-case]')) frame.style.opacity = frame.dataset.case === String(i) ? '' : '0';
        const real = document.querySelector<HTMLElement>(`[data-case="${i}"] [data-figma-root]`) ?? (document.querySelector(`[data-case="${i}"]`)!.firstElementChild as HTMLElement);
        real.scrollIntoView({ block: 'center' });
        scrollTo(0, Math.round(scrollY));
        const seen = real.getBoundingClientRect();
        const css = getComputedStyle(real);
        const move = css.transform !== 'none' ? new DOMMatrix(css.transform).f : 0;
        const drop = css.translate !== 'none' ? parseFloat(css.translate.split(' ')[1] ?? '0') : 0;
        return [seen.left, seen.top - move - drop, seen.width, seen.height];
      }, at);
      const [x, y] = [Math.round(box[0]!) - 8, Math.round(box[1]!) - 8];
      const clip = { x: Math.max(0, x), y: Math.max(0, y), width: Math.min(Math.ceil(w) + 16, 1400 - Math.max(0, x)), height: Math.min(Math.ceil(h) + 16, 1400 - Math.max(0, y)) };
      await stage.page.screenshot({ clip, path: `${out}/${name}/${id.replace(':', '-')}.png` });
      list.push({ id, combo: combos[at], box: [clip.x - x, clip.y - y, box[2]!, box[3]!] });
    }
    writeFileSync(`${out}/${name}.json`, JSON.stringify(list));
    console.log(`${name} ${list.filter(({ box }) => box).length}/${variants.length}`);
  } catch (error) {
    console.log(`${name} HATA ${String(error).slice(0, 200)}`);
  }
}
await stage.close();
