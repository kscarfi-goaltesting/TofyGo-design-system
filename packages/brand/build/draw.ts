// Eksik çizimleri yalın biçimde üretir: `pnpm marka:ciz acme`. Renk, font ya da ad değişince kendi taslaklarını yeniler.
// Çizerin dosyasına dokunmaz: o dosya aynı adla taslağın yerine konur (`drafts.ts`).
//   logo              başlık fontunun harflerinden
//   uygulama simgesi  amblemden, amblem yoksa adın ilk harfinden
//   kelime            Solar Bold ikonundan (pictures.json → wordIcons), markanın yüzeylerinden bir karo üstünde
//   şehir             markanın renklerinden ve köşe ölçeğinden: sahne, pencere kesiti, damga
// Elle çizilmiş SVG'nin telefon resmi yoksa onu da çıkarır.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import * as harfbuzz from 'harfbuzzjs';
import type { Page } from 'playwright';
import { loadTokens, type TokenTable } from '../../tokens/build/load.ts';
import { appIcons, familiesOf } from './art.ts';
import { openBrowser, svgUri } from './canvas.ts';
import { checkBrand, report } from './check.ts';
import { digest, draftFile, isDraft, lookMark, readDrafts } from './drafts.ts';
import { readBrand, root, type Brand, type LogoFile } from './read.ts';
import { citySvg, sceneSvg, stampSvg, svgFile as svg, type Look } from './city.ts';
import { phoneSize, toFlatWebp } from './webp.ts';

const round = (value: number): number => +value.toFixed(3);

/** Yazıyı tek bir yola çevirir. Yol 0,0'dan başlar, `scale` ile büyür. */
async function outline(font: Uint8Array, text: string): Promise<{ width: number; height: number; path: (scale: number, x?: number, y?: number) => string }> {
  const face = new harfbuzz.Font(new harfbuzz.Face(new harfbuzz.Blob(font)));
  const buffer = new harfbuzz.Buffer();
  buffer.addText(text);
  buffer.guessSegmentProperties();
  harfbuzz.shape(face, buffer);
  const positions = buffer.getGlyphPositions();
  let pen = 0;
  const glyphs = buffer.getGlyphInfos().map(({ codepoint }, index) => {
    const { xAdvance, xOffset } = positions[index]!;
    const at = pen + xOffset;
    pen += xAdvance;
    return { at, d: face.glyphToPath(codepoint), box: face.glyphExtents(codepoint)! };
  });
  const left = Math.min(...glyphs.map(({ at, box }) => at + box.xBearing));
  const right = Math.max(...glyphs.map(({ at, box }) => at + box.xBearing + box.width));
  const top = Math.max(...glyphs.map(({ box }) => box.yBearing));
  const bottom = Math.min(...glyphs.map(({ box }) => box.yBearing + box.height));
  return {
    width: right - left,
    height: top - bottom,
    // Fontta y yukarı doğru büyür, SVG'de aşağı doğru.
    path: (scale, x = 0, y = 0) => glyphs.map(({ at, d }) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, gx: string, gy: string) => `${round(x + (at + Number(gx) - left) * scale)} ${round(y + (top - Number(gy)) * scale)}`)).join(''),
  };
}

/** Markanın çizerken kullandığı değerler: token adı → renk, köşe basamağı → piksel. */
function lookOf(brand: Brand, table: TokenTable): Look {
  const value = (id: string): unknown => {
    const token = table.byId.get(id);
    if (!token) throw new Error(`"${id}" diye bir token yok.`);
    return token.values['light|child'];
  };
  return {
    prefix: brand.json.prefix,
    color: (id) => (value(id) as { hex: string }).hex,
    radius: (step) => (value(`ref.radius.${step}`) as { value: number }).value,
  };
}

const titleFont = (brand: Brand, table: TokenTable): Uint8Array => {
  const family = [table.byId.get('ref.font-family.title')!.values['light|child']].flat()[0] as string;
  const own = brand.fonts.faces.filter((face) => face.family === family);
  return readFileSync(brand.path('fonts', `${(own.find((face) => face.weight === 700) ?? own[0])!.file}.ttf`));
};

type Mark = (size: number, color: string, share?: number) => string;

/** Kare bir alanın ortasına amblem ya da ilk harf. `share`, alanın ne kadarını kaplayacağı. */
async function markOf(brand: Brand, font: Uint8Array): Promise<Mark> {
  if (brand.emblem) {
    const { base, segments, box = { x: 0, y: 0, width: 480, height: 384 } } = brand.emblem;
    const parts = segments.map(({ cx, cy, rx, ry, rotate, d }) => (d ? `<path d="${d}"/>` : `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rotate} ${cx} ${cy})"/>`)).join('');
    return (size, color, share = 0.6) => {
      const scale = (size * share) / Math.max(box.width, box.height);
      return `<g fill="${color}" transform="translate(${round(size / 2 - (box.x + box.width / 2) * scale)} ${round(size / 2 - (box.y + box.height / 2) * scale)}) scale(${round(scale)})">${base ? `<path d="${base}"/>` : ''}${parts}</g>`;
    };
  }
  const letter = await outline(font, [...brand.json.name][0]!.toLocaleUpperCase('tr'));
  return (size, color, share = 0.6) => {
    const scale = (size * share) / Math.max(letter.width, letter.height);
    return `<path fill="${color}" d="${letter.path(scale, (size - letter.width * scale) / 2, (size - letter.height * scale) / 2)}"/>`;
  };
}

/** Logonun verisi: yazı 640 birim eninde, tek parça. İki renkli logo isteyen `second` harflerini kendisi ayırır. */
async function logoFile(brand: Brand, look: Look, font: Uint8Array): Promise<LogoFile> {
  const text = await outline(font, brand.json.name);
  const height = round((640 * text.height) / text.width);
  const [ink, white] = [look.color('text.default'), look.color('ref.white')];
  return {
    viewBox: `0 0 640 ${height}`,
    width: 640,
    height,
    gap: round(height * 0.26),
    icon: { horizontal: height, stacked: 320 },
    letters: { first: text.path(640 / text.width) },
    colors: { primary: [ink, look.color('fill.primary.default')], 'on-dark': [white, look.color('ref.soft.400')], 'mono-light': [white, white], 'mono-dark': [ink, ink] },
    lockups: ['horizontal', 'horizontal-on-dark', 'stacked', 'stacked-on-dark', 'app-icon'],
    forSurface: { default: 'primary', page: 'primary', record: 'primary', welcome: 'mono-dark', accent: 'mono-dark', success: 'mono-dark', play: 'mono-dark', brand: 'mono-light', finale: 'on-dark' },
  };
}

/** `.ico`: içinde tek bir PNG duran başlık. */
function ico(png: Buffer): Buffer {
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(32, 6);
  head.writeUInt8(32, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14);
  head.writeUInt32LE(22, 18);
  return Buffer.concat([head, png]);
}

/** Telefon resminin sığdığı kutu, üç kat çözünürlükte. */
const phoneBox: Record<string, [width: number, height: number]> = { stamp: [720, 720], 'printed-stamp': [720, 720], 'city-view': [510, 600], scene: [1674, 942], neighbour: [720, 963], pose: [720, 720], pattern: [1056, 1056], logo: [960, 960], lockup: [960, 960] };
const simple: [width: number, height: number] = [720, 720];

/** Çizimin telefon resmi: en çok 256 renk, kayıpsız. */
async function phonePicture(page: Page, source: string, box: readonly [width: number, height: number]): Promise<Buffer> {
  const [, , width = 1, height = 1] = (/viewBox="([^"]+)"/.exec(source)?.[1] ?? '').split(' ').map(Number);
  const [w, h] = phoneSize(width / height, ...box);
  return toFlatWebp(page, sized(source, w, h), w, h);
}

/** Boy üçe bölünsün diye oran binde bir kayar; çizim kutuyu doldurur, kenarında saydam çizgi kalmaz. */
const sized = (source: string, width: number, height: number): string => svgUri(source.replace('<svg ', `<svg width="${width}" height="${height}" preserveAspectRatio="none" `));

async function png(page: Page, source: string, size: number): Promise<Buffer> {
  const data = await page.evaluate(async ([uri, side]) => (await art.draw(uri, side, side)).canvas.toDataURL('image/png'), [sized(source, size, size), size] as const);
  return Buffer.from(data.slice(data.indexOf(',') + 1), 'base64');
}

const solar = (): Record<string, { body: string }> =>
  (JSON.parse(readFileSync(createRequire(join(root, 'packages/icons/package.json')).resolve('@iconify-json/solar/icons.json'), 'utf8')) as { icons: Record<string, { body: string }> }).icons;

/** Eksikleri ve eskiyen taslakları çizer, yazdığı dosyaları döndürür. */
export async function drawMissing(id: string): Promise<string[]> {
  const first = checkBrand(id).filter(({ level, where }) => level === 'error' && /^(?:brand\.json|tokens\/|fonts\/)/.test(where));
  if (first.length) throw new Error(`Çizim markanın adından, renginden ve fontundan çıkar; önce onlar.\n${report(id, first)}`);
  let brand = readBrand(id);
  const table = await loadTokens({ brand: id });
  const look = lookOf(brand, table);
  const font = titleFont(brand, table);
  const written: string[] = [];
  const drafts = readDrafts(brand);
  const now = { look: lookMark(brand), files: {} as Record<string, string> };
  /** Çizerin dosyası yerinde kalır. Taslak, görünüş ya da kaynağı değiştiyse yeniden çizilir. */
  const write = async (path: string, draw: () => string | Buffer | Promise<string | Buffer>, renew = drafts?.look !== now.look): Promise<void> => {
    const old = brand.has(path) ? readFileSync(brand.path(path)) : undefined;
    const mine = !old || isDraft(brand, path, drafts);
    // Kaydı olmayan markada komutun çizdiğiyle aynı olan dosya taslaktır.
    if (!mine && drafts) return;
    if (old && drafts && !renew) return void (now.files[path] = digest(old));
    const content = Buffer.from(await draw());
    const same = old?.equals(content);
    if (mine || same) now.files[path] = digest(content);
    if (!mine || same) return;
    mkdirSync(dirname(brand.path(path)), { recursive: true });
    writeFileSync(brand.path(path), content);
    written.push(path);
  };

  await write('logo/logo.json', async () => `${JSON.stringify(await logoFile(brand, look, font), null, 2)}\n`);
  brand = readBrand(id);
  const mark = await markOf(brand, font);
  const { logo, pictures } = brand;
  const [fill, on, night] = [look.color('fill.primary.default'), look.color('text.on-primary'), look.color('ref.ink.900')];
  /** Simgenin köşesi köşe ölçeğinden: keskin markada kare kalır. */
  const corner = Math.min(0.5, (look.radius(7) / 24) * 0.225);
  const icon = (size: number, background = fill, color = on, share?: number, rx = corner) => `<rect width="${size}" height="${size}"${rx ? ` rx="${round(size * rx)}"` : ''} fill="${background}"/>${mark(size, color, share)}`;
  const word = ([one, two]: readonly string[]) => `<path fill="${one}"${logo.fillRule ? ` fill-rule="${logo.fillRule}"` : ''} d="${logo.letters.first}"/>${logo.letters.second ? `<path fill="${two}"${logo.fillRule ? ` fill-rule="${logo.fillRule}"` : ''} d="${logo.letters.second}"/>` : ''}`;
  for (const [name, colors] of Object.entries(logo.colors)) await write(`logo/${name}.svg`, () => svg(logo.viewBox, word(colors)));
  for (const name of logo.lockups) {
    const colors = logo.colors[name.endsWith('-on-dark') ? 'on-dark' : 'primary'] ?? Object.values(logo.colors)[0]!;
    const { horizontal, stacked } = logo.icon;
    const drawing =
      name === 'app-icon'
        ? svg('0 0 256 256', icon(256))
        : name.startsWith('stacked')
          ? svg(`0 0 ${logo.width} ${round(stacked + logo.gap + logo.height)}`, `<g transform="translate(${(logo.width - stacked) / 2} 0)">${icon(stacked)}</g><g transform="translate(0 ${round(stacked + logo.gap)})">${word(colors)}</g>`)
          : svg(`0 0 ${round(horizontal + logo.gap + logo.width)} ${logo.height}`, `${icon(horizontal)}<g transform="translate(${round(horizontal + logo.gap)} 0)">${word(colors)}</g>`);
    await write(`logo/lockup/${name}.svg`, () => drawing);
  }

  const icons = solar();
  const tiles = ['calm', 'notice', 'success', 'play', 'record'];
  const iconOf = (name: string): string | undefined => icons[`${pictures.wordIcons?.[name] ?? name}-bold`]?.body;
  const undrawn = Object.keys(pictures.words).filter((name) => !brand.has('pictures/word', `${name}.svg`) || isDraft(brand, `pictures/word/${name}.svg`, drafts));
  const unknown = undrawn.filter((name) => !iconOf(name));
  if (unknown.length) throw new Error(`Solar'da Bold ikonu olmayan kelimeler: ${unknown.join(', ')}. Çizimlerini pictures/word/ içine kendin koy ya da pictures.json → wordIcons ile birer ikon göster: { "${unknown[0]}": "ikon-adı" }`);
  for (const [index, name] of Object.keys(pictures.words).entries()) {
    const body = iconOf(name);
    if (!body || !undrawn.includes(name)) continue;
    await write(`pictures/word/${name}.svg`, () => svg('0 0 96 96', `<rect width="96" height="96" rx="${look.radius(7)}" fill="${look.color(`tone.${tiles[index % tiles.length]}.surface`)}"/><g transform="translate(18 18) scale(2.5)">${body.replaceAll('currentColor', look.color('text.default'))}</g>`));
  }
  for (const [name, scene] of Object.entries(pictures.scenes)) await write(`pictures/scene/${name}.svg`, () => sceneSvg(name, { ground: 'finale', time: 'evening', focusX: 0.5, ...pictures.cities[name], ...scene }, look));
  for (const [name, city] of Object.entries(pictures.cities)) {
    await write(`pictures/city-view/${name}.svg`, () => citySvg(name, city, look));
    await write(`pictures/stamp/${name}.svg`, () => stampSvg(name, city, look));
    await write(`pictures/printed-stamp/${name}.svg`, () => stampSvg(name, city, look, true));
  }

  const { browser, pages: [page] } = await openBrowser();
  try {
    for (const family of familiesOf(readBrand(id))) {
      if (family.pixels || family.webOnly) continue;
      for (const name of new Set(family.names.map((each) => family.files?.[each] ?? each))) {
        const path = `${family.from}/${name}.svg`;
        if (!brand.has(path)) continue;
        const source = readFileSync(brand.path(path), 'utf8');
        // Çizer SVG'yi değiştirdiyse telefon resmi de yenilenir.
        await write(`${family.from}/${name}.webp`, () => phonePicture(page, source, name === 'app-icon' ? [384, 384] : (phoneBox[family.name] ?? simple)), drafts?.files[path] !== digest(source));
      }
    }
    const square = (drawing: string, size: number) => png(page, svg('0 0 1024 1024', drawing), size);
    const full = icon(1024, fill, on, 0.56, 0);
    const adaptive = 0.4; // Android dairesel kesebilir: işaret ortadaki güvenli alanda kalır.
    const drawings: Record<(typeof appIcons)[number], () => string | Promise<Buffer>> = {
      'favicon.svg': () => svg('0 0 16 16', icon(16)),
      'ios-1024.png': () => square(full, 1024),
      'ios-dark-1024.png': () => square(icon(1024, night, look.color('ref.soft.400'), 0.56, 0), 1024),
      'ios-tinted-1024.png': () => square(icon(1024, '#000000', '#ffffff', 0.56, 0), 1024),
      'android-foreground-432.png': () => square(mark(1024, on, adaptive), 432),
      'android-background-432.png': () => square(`<rect width="1024" height="1024" fill="${fill}"/>`, 432),
      'android-monochrome-432.png': () => square(mark(1024, '#ffffff', adaptive), 432),
      'google-play-512.png': () => square(full, 512),
      'favicon.ico': async () => ico(await square(icon(1024), 32)),
      'apple-touch-icon.png': () => square(full, 180),
      'icon-192.png': () => square(icon(1024), 192),
      'icon-512.png': () => square(icon(1024), 512),
      'icon-maskable-192.png': () => square(icon(1024, fill, on, adaptive, 0), 192),
      'icon-maskable-512.png': () => square(icon(1024, fill, on, adaptive, 0), 512),
    };
    for (const file of appIcons) await write(`app-icon/${file}`, drawings[file]);
  } finally {
    await browser.close();
  }
  if (Object.keys(now.files).length) writeFileSync(brand.path(draftFile), `${JSON.stringify(now, null, 2)}\n`);
  return written;
}

if (import.meta.main) {
  const id = process.argv[2];
  try {
    if (!id) throw new Error('Kullanım: pnpm marka:ciz <marka>');
    const files = await drawMissing(id);
    const folders = new Map<string, number>();
    for (const file of files) folders.set(dirname(file), (folders.get(dirname(file)) ?? 0) + 1);
    console.log(files.length ? `${id}: ${files.length} dosya çizildi.\n${[...folders].map(([folder, count]) => `  ${folder}: ${count}`).join('\n')}\nSonra: pnpm marka ${id}` : `${id}: eksik çizim yok, taslaklar güncel.`);
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
}
