/** Her markanın her dosyası tarayıcıda açılır: boş kare yok, dosyalar aynı anda aynı duruşu çizer, azaltılmış harekette canlı SVG duran karededir. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { after, test } from 'node:test';
import type { Page } from 'playwright';
import { launch } from '../../icons/build/lib/browser.ts';
import type { Stand } from '../src/types.ts';
import { packs } from './packs.ts';

const SIZE = 512;
/** Beş an: hareketin neresinde ve karenin hangi evresinde. Oynatıcı karenin tam başında çizmek zorunda değildir. */
const moments = [[0.08, 0.5], [0.27, 0.25], [0.45, 0.002], [0.63, 0.75], [0.86, 0.5]] as const;
const COLUMNS = moments.length;
/** Aynı duruşun iki dosyası arasındaki belirgin fark, kenarlar dahil: en çok binde bir. */
const LIMIT = Math.round(SIZE * SIZE * 0.001);

/** Tek dosya: Lottie bir karede, SVG bir saniyede ya da PNG. */
type Cell = { lottie: object; frame: number; stand?: Stand | undefined } | { svg: string; time?: number } | { png: string };

const player = readFileSync(createRequire(import.meta.url).resolve('lottie-web/build/player/lottie_light.min.js'), 'utf8');
const browser = await launch(['--force-color-profile=srgb']);
after(() => browser.close());
const open = async (columns: number, rows: number, reducedMotion: 'no-preference' | 'reduce'): Promise<Page> => {
  const page = await browser.newPage({ viewport: { width: SIZE * columns, height: SIZE * rows }, reducedMotion });
  await page.setContent(`<!doctype html><style>*{margin:0}body{display:grid;grid-template-columns:repeat(${columns},${SIZE}px);background:transparent}div,div>*{display:block;width:${SIZE}px;height:${SIZE}px;overflow:hidden}</style>`);
  await page.addScriptTag({ content: player });
  return page;
};
const [sheet, reduced] = [await open(COLUMNS, 3, 'no-preference'), await open(1, 1, 'reduce')];

/** Dosyaları yan yana çizer, ekran görüntüsünü verir. */
async function draw(page: Page, cells: Cell[]): Promise<Buffer> {
  const errors = await page.evaluate(async (list) => {
    type Animation = { goToAndStop(frame: number, isFrame: boolean): void; addEventListener(name: string, listener: () => void): void };
    const { lottie } = window as unknown as { lottie: { destroy(): void; loadAnimation(options: object): Animation } };
    lottie.destroy();
    document.body.replaceChildren();
    const failed: string[] = [];
    for (const cell of list) {
      const box = document.body.appendChild(document.createElement('div'));
      if ('png' in cell) {
        const image = box.appendChild(new Image());
        image.src = `data:image/png;base64,${cell.png}`;
        await image.decode();
      } else if ('svg' in cell) {
        const file = new DOMParser().parseFromString(cell.svg, 'image/svg+xml');
        if (file.querySelector('parsererror')) failed.push('SVG okunamadı');
        // Gölge ağacı: aynı dosyanın kopyaları birbirinin kırpma yolunu kullanmasın.
        const drawing = box.attachShadow({ mode: 'open' }).appendChild(document.importNode(file.documentElement, true)) as unknown as SVGSVGElement;
        drawing.style.cssText = 'display:block;width:100%;height:100%';
        if (cell.time !== undefined) {
          drawing.pauseAnimations();
          drawing.setCurrentTime(cell.time);
          // Hareketi SMIL ile değil CSS ile yazan marka da olabilir.
          for (const animation of drawing.getAnimations({ subtree: true })) {
            animation.pause();
            animation.currentTime = cell.time * 1000;
          }
        }
      } else {
        const layer = box.appendChild(document.createElement('div'));
        // Karakter öbür hareketlerdeki boyuna ve yerine geri getirilir.
        layer.style.cssText = `width:100%;height:100%;${cell.stand ? `transform:scale(${1 / cell.stand.scale}) translate(${-100 * cell.stand.x}%,${-100 * cell.stand.y}%)` : ''}`;
        const animation = lottie.loadAnimation({ container: layer, renderer: 'svg', loop: false, autoplay: false, animationData: structuredClone(cell.lottie) });
        for (const event of ['data_failed', 'error']) animation.addEventListener(event, () => failed.push(`Lottie: ${event}`));
        animation.goToAndStop(cell.frame, true);
      }
    }
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    return failed;
  }, cells);
  assert.deepEqual(errors, []);
  return page.screenshot({ omitBackground: true });
}

/** Görüntüdeki her dosyada kaç piksel boyalı, `like` içinde sırası yazan dosyadan kaçı belirgin farklı (bir kanalı dörtte birden çok değişmiş)? */
const measure = (shot: Buffer, like: number[]): Promise<{ painted: number; changed: number }[]> =>
  sheet.evaluate(
    async ([data, like, size, columns]) => {
      const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
      const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
      context.drawImage(image, 0, 0);
      const pictures = like.map((_, i) => context.getImageData((i % columns) * size, Math.floor(i / columns) * size, size, size).data);
      return pictures.map((own, i) => {
        const other = pictures[like[i]!]!;
        let [painted, changed] = [0, 0];
        for (let at = 0; at < own.length; at += 4) {
          const [a, b] = [own[at + 3]!, other[at + 3]!];
          let far = Math.abs(a - b);
          for (let channel = at; channel < at + 3; channel++) far = Math.max(far, Math.abs(own[channel]! * a - other[channel]! * b) / 255);
          painted += Number(a > 0);
          changed += Number(far > 64);
        }
        return { painted, changed };
      });
    },
    [shot.toString('base64'), like, SIZE, COLUMNS] as const,
  );

for (const { name: pack, dir, manifest } of packs)
  for (const { name, files, fps, frames, stillFrame, duration } of manifest.motions) {
    const read = (path: string): Buffer => readFileSync(join(dir, 'assets', path));
    const live = read(files.svg).toString();
    const still: Cell = { svg: read(files.still).toString() };

    test(`${pack}, ${name}: dosyalar açılıyor, boş kare yok, hepsi aynı duruşu çiziyor`, async (t) => {
      const lottie = JSON.parse(read(files.lottie).toString()) as object;
      // Bir kez oynayan harekette en anlamlı kare sonuncu olabilir: çizilen son an, bitişin hemen öncesidir.
      const pose = Math.min(stillFrame, frames - 0.002);
      const at = [pose, ...moments.map(([part, phase]) => Math.floor(part * frames) + phase)];
      const cells: Cell[] = [still, { png: read(files.png).toString('base64') }, ...at.flatMap((frame): Cell[] => [{ lottie, frame }, { svg: live, time: frame / fps }])];
      const kinds = ['duran SVG', 'PNG', ...at.flatMap((frame) => [`Lottie ${frame}. kare`, `canlı SVG ${frame}. kare`])];
      // En anlamlı kare duran SVG ile, öbür beş anın canlı SVG'si aynı andaki Lottie ile karşılaştırılır.
      const found = await measure(await draw(sheet, cells), cells.map((_, i) => (i < 4 ? 0 : i - (i % 2))));
      const worst = found.reduce((most, { changed }, i) => (changed > found[most]!.changed ? i : most), 0);
      t.diagnostic(`en büyük fark: ${kinds[worst]}, ${found[worst]!.changed} px (sınır ${LIMIT})`);
      assert.deepEqual(kinds.filter((_, i) => found[i]!.painted === 0), [], 'boş kare');
      assert.deepEqual(kinds.filter((_, i) => found[i]!.changed > LIMIT), [], `başka duruş çiziyor: farkı ${LIMIT} pikselden çok`);
    });

    test(`${pack}, ${name}: azaltılmış harekette canlı SVG duran kareyle piksel piksel aynı`, async () => {
      const expected = await draw(reduced, [still]);
      for (const part of [0, 0.3, 0.7]) assert.ok((await draw(reduced, [{ svg: live, time: (part * duration) / 1000 }])).equals(expected), `${part * duration} ms`);
    });
  }

/** Her karede çizimin boyanan ilk satırı, karenin oranı olarak. */
const tops = (shot: Buffer, count: number): Promise<number[]> =>
  sheet.evaluate(
    async ([data, count, size, columns]) => {
      const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
      const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
      context.drawImage(image, 0, 0);
      return Array.from({ length: count }, (_, i) => {
        const { data: own } = context.getImageData((i % columns) * size, Math.floor(i / columns) * size, size, size);
        for (let at = 3; at < own.length; at += 4) if (own[at]! > 32) return Math.floor(at / 4 / size) / size;
        return 1;
      });
    },
    [shot.toString('base64'), count, SIZE, COLUMNS] as const,
  );

for (const { name: pack, dir, manifest } of packs) {
  const jump = manifest.motions.find(({ name }) => name === 'jump');
  test(`${pack}: sıçrayışın duran karesi en yüksek andır, karakterin yeri ona göre ayrılır`, { skip: !jump }, async () => {
    const lottie = JSON.parse(readFileSync(join(dir, 'assets', jump!.files.lottie)).toString()) as object;
    const count = COLUMNS * 3;
    const cells = Array.from({ length: count }, (_, i): Cell => ({ lottie, frame: Math.round((i * (jump!.frames - 1)) / (count - 1)) }));
    const highest = Math.min(...(await tops(await draw(sheet, cells), count)));
    // Sallanan saçın ya da pervanenin payı: karenin yüzde biri.
    assert.ok(highest >= jump!.trim!.top - 0.01, `en yüksek kare ${highest}, duran kare ${jump!.trim!.top}`);
  });
}

for (const { name: pack, dir, manifest } of packs) {
  const lottieOf = (path: string) => JSON.parse(readFileSync(join(dir, 'assets', path)).toString()) as object;
  const breathe = manifest.motions.find(({ name }) => name === 'breathe');
  const standing = manifest.motions.filter(({ loop, trim }) => trim && !loop && trim.start > 0);
  test(`${pack}: bir kez oynayan hareketler nefesteki karakterin boyunda ve yerinde başlar`, { skip: !breathe }, async () => {
    const start: Cell = { lottie: lottieOf(breathe!.files.lottie), frame: 0 };
    for (const { name, files, stand } of standing) {
      const [, found] = await measure(await draw(sheet, [start, { lottie: lottieOf(files.lottie), frame: 0, stand }]), [0, 0]);
      // Yeniden ölçeklenen kenarlar yarım piksel kayabilir: sınır iki dosyanın aynı karesindekinden geniştir.
      assert.ok(found!.changed <= 6 * LIMIT, `${name}: ${found!.changed} px farklı. Karakter başka boyda ya da yerde duruyorsa farkını character.json içindeki \`stand\` alanına yaz.`);
    }
  });
}
