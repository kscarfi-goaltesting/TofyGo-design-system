// Karakter hareketlerini saniyede 12 saydam kareye böler. Kaynak `packages/motion/generated/assets/svg`; önce `pnpm marka`.
// Farklı kareler tek görselde yan yana durur (en çok 4096 px); Figma'daki her katman o görselin kendi hücresini gösterir.
//   node scripts/figma/kareler.ts [hareket…]     dist-figma/kare/<hareket>.png ve kareler.json
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium, chromiumOptions } from '../lib/browser.ts';
import { outDir, root } from './yuk.ts';

const rate = 12;
const size = 512;
interface Motion { name: string; duration: number; loop: boolean; fps: number; stillFrame: number; alt: { tr: string }; use: string; avoid: string; files: { svg: string; dotLottie: string } }
export interface Clip extends Pick<Motion, 'loop' | 'alt' | 'use' | 'avoid'> { file: string; seconds: number; columns: number; rows: number; still: number; frames: [at: number, cell: number][] }

const { motions } = JSON.parse(readFileSync(new URL('packages/motion/generated/manifest.json', root), 'utf8')) as { motions: Motion[] };
const asked = process.argv.slice(2);
const list = motions.filter(({ name }) => (asked.length ? asked.includes(name) : !/^(emblem|stamp-press)/.test(name)));

mkdirSync(new URL('kare/', outDir), { recursive: true });
const browser = await chromium.launch(chromiumOptions);
const result: Record<string, Clip> = {};
try {
  await Promise.all([0, 1].map(async (lane) => {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    for (const { name, duration, loop, fps, stillFrame, alt, use, avoid, files } of list.filter((_, i) => i % 2 === lane)) {
      const seconds = duration / 1000;
      await page.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${readFileSync(new URL(`packages/motion/generated/assets/${files.svg}`, root), 'utf8')}`);
      const seen = new Map<string, { cell: number; png: Buffer }>();
      const frames: Clip['frames'] = [];
      const count = Math.round(seconds * rate);
      const shoot = async (spot: number) => {
        await page.evaluate((time) => {
          const svg = document.querySelector('svg')!;
          svg.pauseAnimations();
          svg.setCurrentTime(time);
        }, spot);
        const png = await page.screenshot({ omitBackground: true });
        const hash = createHash('sha1').update(png).digest('hex');
        if (!seen.has(hash)) seen.set(hash, { cell: seen.size, png });
        return seen.get(hash)!.cell;
      };
      for (let i = 0; i < count; i++) {
        // Bir kez oynayan hareket son karesinde durur, dönen hareket başına bağlanır.
        const cell = await shoot(!loop && i === count - 1 ? seconds : i / rate);
        if (frames.at(-1)?.[1] !== cell) frames.push([+(i / rate).toFixed(4), cell]);
      }
      const still = await shoot(stillFrame / fps);
      const columns = Math.min(8, seen.size);
      const rows = Math.ceil(seen.size / columns);
      const sheet = await browser.newPage({ viewport: { width: columns * size, height: rows * size } });
      await sheet.setContent(`<style>*{margin:0}body{display:grid;grid-template-columns:repeat(${columns},${size}px);grid-auto-rows:${size}px}</style>${[...seen.values()].map(({ png }) => `<img src="data:image/png;base64,${png.toString('base64')}">`).join('')}`);
      writeFileSync(new URL(`kare/${name}.png`, outDir), await sheet.screenshot({ omitBackground: true }));
      await sheet.close();
      result[name] = { file: files.dotLottie, seconds, loop, alt, use, avoid, columns, rows, still, frames };
      console.log(`${name}: ${count} kare, ${seen.size} görsel, ${seconds} sn${loop ? ', döner' : ''}`);
    }
  }));
} finally {
  await browser.close();
}
writeFileSync(new URL('kareler.json', outDir), JSON.stringify(Object.fromEntries(list.map(({ name }) => [name, result[name]])), null, 1));
