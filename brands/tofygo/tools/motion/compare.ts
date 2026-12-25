/**
 * Uzun denetim: her hareketin her çeyrek karesi, Lottie ve canlı SVG olarak iskeletle karşılaştırılır.
 *   pnpm --filter @brand/tofygo-tools compare:motion            → hepsi, yaklaşık 8 dakika
 *   pnpm --filter @brand/tofygo-tools compare:motion jump walk  → yalnızca adı verilenler
 * Oynatıcı karenin tam başında çizmek zorunda değildir; tam karelere bakan bir denetim aradaki sapmayı görmez.
 */
import pixelmatch from 'pixelmatch';
import { type Cell, openBrowser, openPlayer, renderCells } from './browser.ts';
import { pick, textOf } from './motions.ts';
import { referenceSvg } from './reference.ts';

const SIZE = 512;
const COLUMNS = 8;
/** Tam karenin hemen sonrası: o karede başlayan parça da görünsün. */
const PHASES = [0.002, 0.25, 0.5, 0.75];

const browser = await openBrowser();
const page = await openPlayer(browser, SIZE, COLUMNS, 3);
const all: { name: string; frame: number; lottie: number; live: number }[] = [];
for (const motion of pick(process.argv.slice(2))) {
  const data = JSON.parse(textOf(motion, 'lottie')) as object;
  const svg = textOf(motion, 'svg');
  const frames = Array.from({ length: motion.frames }, (_, f) => PHASES.map((phase) => f + phase)).flat();
  const found: typeof all = [];
  for (let at = 0; at < frames.length; at += COLUMNS) {
    const row = frames.slice(at, at + COLUMNS);
    // Son sıra kısa kalabilir: üç sıra alt alta dursun diye ilk kareyle doldurulur.
    const filled = Array.from({ length: COLUMNS }, (_, i) => row[i] ?? row[0]!);
    const images = await renderCells(page, SIZE, COLUMNS, [
      ...filled.map((frame): Cell => ({ data, frame })),
      ...filled.map((frame): Cell => ({ svg, time: frame / motion.fps })),
      ...filled.map((frame): Cell => ({ svg: referenceSvg(motion, frame) })),
    ]);
    const difference = (i: number, reference: number): number => pixelmatch(images[i]!.data, images[reference]!.data, undefined, SIZE, SIZE, { threshold: 0.1 });
    row.forEach((frame, i) => found.push({ name: motion.name, frame, lottie: difference(i, 2 * COLUMNS + i), live: difference(COLUMNS + i, 2 * COLUMNS + i) }));
  }
  all.push(...found);
  const worst = (key: 'lottie' | 'live'): string => {
    const top = found.reduce((a, b) => (b[key] > a[key] ? b : a));
    return `en çok ${String(top[key]).padStart(5)} (kare ${top.frame})`.padEnd(30) + `ortalama ${(found.reduce((sum, e) => sum + e[key], 0) / found.length).toFixed(1)}`;
  };
  console.log(`${motion.name.padEnd(12)} ${String(found.length).padStart(4)} an · Lottie ${worst('lottie')} · canlı SVG ${worst('live')}`);
}
await browser.close();
const mean = (key: 'lottie' | 'live'): string => (all.reduce((sum, e) => sum + e[key], 0) / all.length).toFixed(1);
const over = all.filter((e) => Math.max(e.lottie, e.live) > 80);
console.log(`\n${all.length} an, ${SIZE} × ${SIZE} piksel, kenar yumuşatması sayılmadan. Ortalama fark: Lottie ${mean('lottie')}, canlı SVG ${mean('live')} piksel.`);
console.log(`80 pikselin üstünde ${over.length} an: ${over.map((e) => `${e.name} ${e.frame}`).join(', ') || 'yok'}`);
