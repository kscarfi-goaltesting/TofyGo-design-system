// Pırpır'ın çizimleri ve sesleri: fırıldak amblemi, maskot Fırıl ve kısa sesler. Renkler tokens/color.json dosyasından okunur.
//   node brands/pirpir/tools/build.ts [cizim] [ses]
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import type { Browser } from 'playwright';
import { ellipse, onFrames, path, shrink, SIZE, toLive, toLottie, toPath, toStill, turn, type Clip, type Ease, type Part } from './rig.ts';

const brand = resolve(import.meta.dirname, '..');
const root = process.env['DS_ROOT'] ?? resolve(brand, '../..');
const only = process.argv.slice(2);
const wants = (part: string): boolean => !only.length || only.includes(part);
const write = (file: string, content: string | Uint8Array): void => {
  mkdirSync(dirname(join(brand, file)), { recursive: true });
  writeFileSync(join(brand, file), content);
};
const json = (value: unknown): string => `${JSON.stringify(value, null, 2)}\n`;
const tones = (JSON.parse(readFileSync(join(brand, 'tokens/color.json'), 'utf8')) as { ref: Record<string, Record<string, { $value: { hex: string } }> & { $value?: { hex: string } }> }).ref;
const tone = (name: string): string => {
  const [family = '', step] = name.split('.');
  const value = step ? tones[family]?.[step]?.$value : tones[family]?.$value;
  if (!value) throw new Error(`tokens/color.json içinde ${name} yok`);
  return value.hex.toUpperCase();
};

/** Fırıldağın kanadı, yukarı bakarken. Öbür üçü çeyrek dönüşlerdir. */
const centre: [number, number] = [240, 192];
const blade = path('M246 181L246 44C246 24 258 16 276 20C340 34 378 82 372 132C367 172 318 185 246 181Z', '#000000');
const quarter = [0, 90, 180, 270];

function drawings(): { clips: Clip[]; figure: Part[] } {
  const [skin, deep, light, ink, white] = [tone('brand.500'), tone('brand.700'), tone('soft.300'), tone('ink.900'), tone('white')];
  const sails = [tone('accent.400'), tone('green.500'), tone('play.200'), tone('soft.400')];
  const hub: [number, number] = [256, 88];
  const small = path('M260 82L260 18C260 8 266 4 275 6C306 13 324 36 321 60C318 79 295 85 260 82Z', '#000000');
  const eye = (id: string, x: number): Part => ({ id, at: [x, 258], shapes: [ellipse(x, 258, 37, 40, white)], parts: [{ id: `${id}-top`, at: [x, 262], shapes: [ellipse(x, 264, 18, 21, ink), ellipse(x + 7, 255, 6, 6, white)] }] });
  const arm = (id: string, x: number, side: 1 | -1): Part => ({
    id, at: [x, 300],
    shapes: [path(`M${x - 24} 300C${x - 24} 268 ${x + 24} 268 ${x + 24} 300L${x + 24 + side * 22} 392C${x + 24 + side * 22} 424 ${x - 24 + side * 22} 424 ${x - 24 + side * 22} 392Z`, deep)],
  });
  const figure: Part[] = [
    {
      id: 'govde', at: [256, 470],
      parts: [
        arm('sol-kol', 116, -1),
        arm('sag-kol', 396, 1),
        { id: 'ayaklar', at: [256, 470], shapes: [ellipse(196, 460, 48, 26, deep), ellipse(316, 460, 48, 26, deep)] },
        { id: 'sap', at: [256, 160], shapes: [path('M247 88L265 88L265 176L247 176Z', deep)], parts: [{ id: 'firildak', at: hub, shapes: [...quarter.map((angle, i) => turn(small, angle, hub, sails[i])), ellipse(hub[0], hub[1], 13, 13, white)] }] },
        {
          id: 'beden', at: [256, 460],
          shapes: [path('M256 142C360 142 410 214 410 306C410 400 350 462 256 462C162 462 102 400 102 306C102 214 152 142 256 142Z', skin), path('M256 326C318 326 348 356 348 392C348 432 310 452 256 452C202 452 164 432 164 392C164 356 194 326 256 326Z', light)],
          parts: [eye('sol-goz', 204), eye('sag-goz', 308), { id: 'yuz', at: [256, 300], shapes: [ellipse(158, 300, 18, 13, tone('play.200')), ellipse(354, 300, 18, 13, tone('play.200')), path('M226 296C234 326 278 326 286 296C278 303 234 303 226 296Z', ink)] }],
        },
      ],
    },
  ];
  const soft: Ease = [0.4, 0, 0.2, 1];
  const out: Ease = [0.2, 0.7, 0.2, 1];
  const spring: Ease = [0.2, 1.6, 0.4, 1];
  const blink = (at: number) => ({ scale: [[at, [1, 1], soft], [at + 80, [1, 0.08], soft], [at + 180, [1, 1]]] as [number, [number, number], Ease?][] });
  const clips: Clip[] = [
    {
      name: 'breathe', duration: 4000, loop: true, still: 0,
      tracks: {
        firildak: { rotate: [[0, 0], [4000, 360]] },
        govde: { scale: [[0, [1, 1], soft], [2000, [1.012, 0.982], soft], [4000, [1, 1]]] },
        'sol-kol': { rotate: [[0, 0, soft], [2000, 5, soft], [4000, 0]] },
        'sag-kol': { rotate: [[0, 0, soft], [2000, -5, soft], [4000, 0]] },
        'sol-goz': blink(3000), 'sag-goz': blink(3000),
      },
    },
    {
      name: 'wave', duration: 2200, loop: false, still: 700,
      tracks: {
        firildak: { rotate: [[0, 0, out], [2200, 720]] },
        govde: { rotate: [[0, 0, soft], [400, -4, soft], [1800, -4, soft], [2200, 0]] },
        'sag-kol': { rotate: [[0, 0, out], [320, -150, soft], [560, -118, soft], [800, -150, soft], [1040, -118, soft], [1280, -150, soft], [1700, -140, soft], [2200, 0]] },
        'sol-goz': blink(1500), 'sag-goz': blink(1500),
      },
    },
    {
      name: 'cheer', duration: 900, loop: false, still: 420,
      tracks: {
        firildak: { rotate: [[0, 0, out], [900, 720]] },
        govde: {
          move: [[0, [0, 0], soft], [140, [0, 0], out], [420, [0, -44], [0.6, 0, 0.8, 0.4]], [680, [0, 0]]],
          scale: [[0, [1, 1], soft], [140, [1.06, 0.92], out], [420, [0.97, 1.04], soft], [680, [1.06, 0.93], spring], [900, [1, 1]]],
        },
        'sol-kol': { rotate: [[0, 0, soft], [140, -8, out], [420, 148, soft], [680, 120, soft], [900, 0]] },
        'sag-kol': { rotate: [[0, 0, soft], [140, 8, out], [420, -148, soft], [680, -120, soft], [900, 0]] },
      },
    },
    {
      name: 'think', duration: 1500, loop: false, still: 700,
      tracks: {
        firildak: { rotate: [[0, 0, soft], [450, -50, soft], [1000, 35, soft], [1500, 0]] },
        govde: { rotate: [[0, 0, soft], [400, 6, soft], [1100, 6, soft], [1500, 0]] },
        'sol-goz-top': { move: [[0, [0, 0], out], [300, [6, -13], soft], [1150, [6, -13], soft], [1400, [0, 0]]] },
        'sag-goz-top': { move: [[0, [0, 0], out], [300, [6, -13], soft], [1150, [6, -13], soft], [1400, [0, 0]]] },
        'sol-kol': { rotate: [[0, 0, out], [350, 96, soft], [1150, 96, soft], [1500, 0]] },
      },
    },
  ];
  // Zıplayınca fırıldak karenin dışına taşmasın diye bütün gövde biraz küçülür.
  return { clips: clips.map(onFrames), figure: shrink(figure, 0.86, [256, 496]) };
}

/** On altı ad dört klibe dağılır. */
const uses: Record<string, [clip: string, en: string, tr: string, cues?: number[], sound?: string]> = {
  hello: ['wave', 'waves hello.', 'el sallıyor.', [180], 'character-hello'],
  'peek-in': ['wave', 'looks in and waves.', 'içeri bakıp el sallıyor.'],
  breathe: ['breathe', 'stands and smiles.', 'ayakta duruyor, gülümsüyor.'],
  listen: ['breathe', 'listens.', 'dinliyor.'],
  speak: ['breathe', 'is talking.', 'konuşuyor.'],
  point: ['wave', 'points with one arm.', 'bir koluyla gösteriyor.'],
  correct: ['cheer', 'jumps with joy.', 'sevinçle zıplıyor.', [140], 'character-correct'],
  'not-yet': ['think', 'tilts to one side and thinks.', 'yana eğilmiş, düşünüyor.', [200], 'character-not-yet'],
  think: ['think', 'looks up and thinks.', 'yukarı bakıp düşünüyor.', [0], 'character-think'],
  found: ['cheer', 'jumps: found it.', 'buldu, zıplıyor.', [140], 'character-found'],
  stamp: ['cheer', 'jumps to press a stamp.', 'damga basmak için zıplıyor.', [680], 'stamp'],
  'high-five': ['cheer', 'holds both arms up.', 'iki kolunu kaldırmış.', [420], 'character-high-five'],
  jump: ['cheer', 'jumps with both arms up.', 'iki kolu havada zıplıyor.', [140], 'character-jump'],
  walk: ['breathe', 'is on the way.', 'yolda.'],
  'pass-by': ['breathe', 'goes past.', 'yanınızdan geçiyor.'],
  rest: ['breathe', 'rests.', 'dinleniyor.', [0], 'character-rest'],
};

async function drawAll(): Promise<void> {
  const { clips, figure } = drawings();
  const { chromium } = createRequire(join(root, 'packages/brand/package.json'))('playwright') as typeof import('playwright');
  const browser: Browser = await chromium.launch({ args: ['--no-sandbox'], ...(process.env['DS_CHROMIUM'] && { executablePath: process.env['DS_CHROMIUM'] }) });
  const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE } });
  const picture = async (svg: string, width: number, height: number, type: 'png' | 'webp'): Promise<Uint8Array> => {
    const data = await page.evaluate(async ([source, w, h, kind]) => {
      const image = new Image();
      image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`;
      await image.decode();
      const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
      canvas.getContext('2d')!.drawImage(image, 0, 0, w, h);
      return canvas.toDataURL(`image/${kind}`, 0.92);
    }, [svg, width, height, type] as const);
    return Buffer.from(data.slice(data.indexOf(',') + 1), 'base64');
  };

  for (const clip of clips) {
    const title = `Fırıl ${uses[Object.keys(uses).find((name) => uses[name]![0] === clip.name)!]![1]}`;
    const still = toStill(figure, clip, title);
    write(`character/lottie/${clip.name}.json`, toLottie(figure, clip, 'Pirpir'));
    write(`character/svg/${clip.name}.svg`, toLive(figure, clip, title));
    write(`character/still/${clip.name}.svg`, still);
    write(`character/still/${clip.name}.png`, await picture(still, SIZE, SIZE, 'png'));
  }
  const standing = toStill(figure, clips[0]!, 'Fırıl stands and smiles.');
  write('character/pose/standing.svg', standing);
  write('character/pose/standing.webp', await picture(standing, 768, 768, 'webp'));
  const motions = Object.fromEntries(
    Object.entries(uses).map(([name, [file, en, tr, cues = [], sound]]) => {
      const { duration, loop, still } = clips.find((clip) => clip.name === file)!;
      return [name, { file, duration, loop, fps: 60, frames: (duration * 60) / 1000, stillFrame: Math.round((still * 60) / 1000), cues, alt: { en: `Fırıl ${en}`, tr: `Fırıl ${tr}` }, ...(sound && { sound }), use: `Klip: ${file}.`, avoid: 'Cevap verilmeden önce soru ve şıkların yanında.' }];
    }),
  );
  const pose = (alt: string, altTr: string) => ({ alt, altTr, aspectRatio: 1, file: 'standing' });
  write('character/character.json', json({ name: 'Fırıl', motions, poses: { suitcase: pose('Fırıl is getting ready.', 'Fırıl hazırlanıyor.'), waiting: pose('Fırıl is waiting.', 'Fırıl bekliyor.'), passport: pose('Fırıl stands and smiles.', 'Fırıl ayakta, gülümsüyor.') } }));

  const paints = [tone('brand.500'), tone('green.500'), tone('accent.400'), tone('soft.400')];
  const blades = quarter.map((angle, i) => turn(blade, angle, centre, paints[i]));
  const inner = { cx: 304, cy: 111, rx: 48, ry: 66, rotate: -24 };
  const segments = quarter.map((angle, i) => {
    const { start } = turn({ start: [inner.cx, inner.cy], curves: [], fill: '' }, angle, centre);
    return { cx: Number(start[0].toFixed(1)), cy: Number(start[1].toFixed(1)), rx: inner.rx, ry: inner.ry, rotate: ((inner.rotate + angle + 180) % 360) - 180, d: toPath(blades[i]!) };
  });
  const pin = ellipse(...centre, 9, 9, '#000000');
  write('emblem/emblem.json', json({ name: { en: 'pinwheel', tr: 'fırıldak' }, viewBox: '0 0 480 384', box: { x: 64, y: 16, width: 352, height: 352 }, base: toPath(pin), segments, view: { width: 1600, height: 1880 } }));
  write('emblem/emblem.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 384">${blades.map((shape) => `<path fill="${shape.fill}" d="${toPath(shape)}"/>`).join('')}<path fill="${tone('ink.700')}" d="${toPath(pin)}"/></svg>\n`);
  await browser.close();
}

/** Sinüs notaları: [başlangıç sn, Hz, sönüm, yükseklik, bitiş Hz]. */
type Note = [at: number, hz: number, decay: number, level: number, to?: number];
const [C5, E5, G5, C6, E6, G6] = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568];
const tunes: Record<string, { seconds: number; notes: Note[]; noise?: number }> = {
  tik: { seconds: 0.09, notes: [[0, 1700, 70, 0.4]] },
  pop: { seconds: 0.16, notes: [[0, 420, 26, 0.7, 760]] },
  esinti: { seconds: 0.26, notes: [], noise: 0.22 },
  yukari: { seconds: 0.3, notes: [[0, E5, 20, 0.5], [0.09, G5, 16, 0.5]] },
  asagi: { seconds: 0.3, notes: [[0, G5, 20, 0.5], [0.09, E5, 16, 0.5]] },
  'dogru-1': { seconds: 0.7, notes: [[0, C5, 9, 0.6], [0.09, E5, 9, 0.6], [0.18, G5, 6, 0.7]] },
  'dogru-2': { seconds: 0.7, notes: [[0, E5, 9, 0.6], [0.09, G5, 9, 0.6], [0.18, C6, 6, 0.7]] },
  henuz: { seconds: 0.45, notes: [[0, 392, 9, 0.5], [0.12, 440, 8, 0.4]] },
  ipucu: { seconds: 0.7, notes: [[0, G5, 9, 0.4], [0.14, C6, 7, 0.4], [0.28, G6, 6, 0.3]] },
  damga: { seconds: 0.4, notes: [[0, 140, 14, 1, 70], [0.02, C5, 18, 0.3]] },
  'gorev-bitti': { seconds: 1.4, notes: [[0, C5, 8, 0.6], [0.12, E5, 8, 0.6], [0.24, G5, 8, 0.6], [0.36, C6, 4, 0.8], [0.36, E6, 4, 0.4]] },
  'yer-bitti': { seconds: 2.4, notes: [[0, C5, 7, 0.6], [0.14, E5, 7, 0.6], [0.28, G5, 7, 0.6], [0.42, C6, 5, 0.7], [0.7, G5, 6, 0.5], [0.84, C6, 5, 0.6], [0.98, E6, 5, 0.7], [1.12, G6, 2.4, 0.8], [1.12, C6, 2.4, 0.6]] },
  'firil-selam': { seconds: 0.6, notes: [[0, 900, 9, 0.4, 1500], [0.2, 1200, 7, 0.4, 1900]] },
  'firil-evet': { seconds: 0.4, notes: [[0, 1100, 9, 0.4, 1900]] },
  'firil-hmm': { seconds: 0.6, notes: [[0, 700, 6, 0.35, 560], [0.26, 600, 6, 0.3, 760]] },
  imza: { seconds: 1.6, notes: [[0, G5, 7, 0.6], [0.16, C6, 7, 0.6], [0.32, E6, 6, 0.6], [0.48, C6, 3, 0.7], [0.48, G5, 3, 0.4]] },
};
const plays: Record<string, [file: string | string[], when: string]> = {
  tap: ['tik', 'Her dokunuş'], button: ['pop', 'Ana buton'], select: ['pop', 'Bir şey seçildi'], back: ['esinti', 'Geri dönüldü'], 'screen-change': ['esinti', 'Ekran değişti'],
  'switch-on': ['yukari', 'Ayar açıldı'], 'switch-off': ['asagi', 'Ayar kapandı'], 'mic-on': ['yukari', 'Kayıt başlıyor'], 'mic-off': ['asagi', 'Kayıt bitti'],
  correct: [['dogru-1', 'dogru-2'], 'Doğru cevap'], 'not-yet': ['henuz', 'Henüz değil'], hint: ['ipucu', 'İpucu açıldı'],
  'skill-reading': ['dogru-1', 'Okuma bitti'], 'skill-listening': ['dogru-2', 'Dinleme bitti'], 'skill-speaking': ['dogru-1', 'Konuşma bitti'], 'skill-writing': ['dogru-2', 'Yazma bitti'],
  ink: ['ipucu', 'Kazanç arttı'], stamp: ['damga', 'Damga basıldı'], 'task-done': ['gorev-bitti', 'Görev bitti'], 'city-done': ['yer-bitti', 'Bölüm bitti'],
  'passport-open': ['esinti', 'Defter açıldı'], 'card-flip': ['esinti', 'Kart döndü'], match: ['dogru-1', 'Çift eşleşti'], letter: ['tik', 'Harf yerleşti'], 'object-found': ['dogru-2', 'Nesne bulundu'],
  'character-hello': ['firil-selam', 'Fırıl selam veriyor'], 'character-correct': ['firil-evet', 'Fırıl seviniyor'], 'character-not-yet': ['firil-hmm', 'Fırıl düşünüyor'], 'character-found': ['firil-evet', 'Fırıl buldu'],
  'character-think': ['firil-hmm', 'Fırıl düşünüyor'], 'character-jump': ['firil-evet', 'Fırıl zıplıyor'], 'character-high-five': ['damga', 'Fırıl ellerini kaldırdı'],
  signature: ['imza', 'Tanıtım sonu'], 'signature-short': ['imza', 'Açılış'], 'app-open': ['imza', 'Uygulama açıldı'], notification: ['ipucu', 'Bildirim geldi'],
};

function soundAll(): void {
  const measured: Record<string, { level: number; duration: number; audible: number }> = {};
  for (const [name, { seconds, notes, noise }] of Object.entries(tunes)) {
    // Frekans kayarsa evre, anlık frekansın toplamıdır.
    const voices = notes.map(([at, hz, decay, level, to = hz]) => {
      const u = `(t-${at})`;
      const phase = to === hz ? `2*PI*${hz}*${u}` : `2*PI*(${hz}*${u}+${(to - hz) / 0.24}*${u}*${u})`;
      return `gte(t,${at})*${level}*exp(-${decay}*${u})*min(1,${u}*400)*(sin(${phase})+0.22*sin(2*(${phase})))`;
    });
    if (noise) voices.push(`${noise}*(random(0)*2-1)*sin(PI*min(1,t/${seconds}))`);
    const file = join(brand, 'sounds', `${name}.m4a`);
    mkdirSync(dirname(file), { recursive: true });
    const fade = `afade=t=out:st=${Math.max(0, seconds - 0.05)}:d=0.05`;
    const run = (...args: string[]) => {
      const { status, stderr } = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', ...args], { encoding: 'utf8' });
      if (status !== 0) throw new Error(stderr.slice(-800));
      return stderr;
    };
    run('-y', '-f', 'lavfi', '-i', `aevalsrc='${voices.join('+')}':s=44100:d=${seconds}`, '-af', `${noise ? 'highpass=f=900,lowpass=f=5000,' : ''}volume=0.5,${fade}`, '-ac', '1', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', file);
    const level = Number(/mean_volume: (-?[\d.]+) dB/.exec(run('-i', file, '-af', 'volumedetect', '-f', 'null', '-'))?.[1] ?? -30);
    const silence = [...run('-i', file, '-af', 'silencedetect=n=-45dB:d=0.02', '-f', 'null', '-').matchAll(/silence_start: ([\d.]+)/g)].map(([, at]) => Number(at)).filter((at) => at > 0.01).at(-1);
    measured[name] = { level, duration: Math.round(seconds * 1000), audible: Math.round((silence ?? seconds) * 1000) };
  }
  write('sounds/sounds.json', json(Object.fromEntries(Object.entries(plays).map(([name, [file, when]]) => {
    const files = [file].flat();
    return [name, { files, kind: 'synth', ...measured[files[0]!]!, gain: 1, when }];
  }))));
  console.log(`${Object.keys(tunes).length} ses, ${Object.keys(tunes).reduce((sum, name) => sum + statSync(join(brand, 'sounds', `${name}.m4a`)).size, 0)} bayt`);
}

if (wants('cizim')) await drawAll();
if (wants('ses')) soundAll();
