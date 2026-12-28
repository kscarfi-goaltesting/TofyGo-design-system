// Kitabın şemaları: palet, ölçek, eğri, zaman çizgisi. Değerler token listesinden okunur, elle yazılmaz.
// Her şema iki genişlikte çizilir: `ad.svg` ve telefon için `ad-dar.svg`.
// Renkler `var(--ds-…, #…)` biçimindedir: dosya tek başına açık temada, sitenin içinde seçili temada görünür.
import { readFileSync } from 'node:fs';
// Paketin girişinde bileşen de var; Node .tsx dosyasını çalıştırmaz.
/* eslint-disable ds/no-deep-import */
import { litTones, type SurfaceTone } from '../../../packages/core/src/components/Surface.ts';
import { answerTimeline } from '../../../packages/core/src/logic/answer-flow.ts';
/* eslint-enable ds/no-deep-import */
import { emblemShape } from '@ds/brand';
import { iconCategories, iconMeta } from '@ds/icons/meta';
import { components, root } from '../../../scripts/lib/components.ts';
import { baseMarkup, emblemMarkup, segmentMarkup } from './amblem.ts';

export interface TokenRow {
  id: string;
  type: string;
  layer: 'ref' | 'semantic' | 'component';
  description?: string;
  css?: string;
  js: string;
  value: string | Record<string, string>;
  chain: string[];
}
export const tokens = JSON.parse(readFileSync(`${root}packages/tokens/dist/meta.json`, 'utf8')) as TokenRow[];
const byId = new Map(tokens.map((token) => [token.id, token]));
const css = readFileSync(`${root}packages/tokens/dist/tokens.css`, 'utf8');
export const manifest = JSON.parse(readFileSync(`${root}packages/motion/generated/manifest.json`, 'utf8')) as {
  motions: { name: string; duration: number; loop: boolean; alt: { tr: string }; use: string; avoid: string; files: { still: string }; size: { lottie: { gzip: number } } }[];
};

/** Markanın sesleri ve titreşimleri. */
const player = JSON.parse(readFileSync(`${root}packages/player/generated/manifest.json`, 'utf8')) as {
  sounds: { name: string; kind: string; when: string; audible: number; level: number; beats?: number[] }[];
  haptics: { feels: Record<string, { web: [at: number, length: number][] }>; moments: Record<string, string> };
};
export const { sounds } = player;

export const tokenOf = (id: string): TokenRow => {
  const token = byId.get(id);
  if (!token) throw new Error(`"${id}" diye bir token yok`);
  return token;
};
/** Token'ın bir moddaki değeri. Mod verilmezse açık tema ya da çocuk ekranı. */
export const valueOf = (id: string, mode = 'light'): string => {
  const { value } = tokenOf(id);
  return typeof value === 'string' ? value : (value[mode] ?? value.child ?? value.light)!;
};
const [nightTrain, white] = [valueOf('ref.ink.700'), valueOf('ref.white')];
/** Zeminin üstündeki metin: koyu mor ya da beyaz, hangisi daha iyi okunuyorsa. */
const readableOn = (back: string) => (contrast(nightTrain, back) >= contrast(white, back) ? nightTrain : white);
const px = (id: string) => Number.parseFloat(valueOf(id));
/** CSS çıktısındaki yazılışı: hareket ve yazı stili için. */
const written = (id: string) => new RegExp(`--ds-${id.replaceAll('.', '-')}:([^;}]*)`).exec(css)![1]!;
const variable = (id: string, value: string) => `var(--ds-${id.replaceAll('.', '-')}, ${value})`;
const color = (id: string) => variable(id, valueOf(id));
/** Çukur kutu. Koyu temada sayfayla aynı ton kalmasın diye site onu bir basamak açar. */
const well = `var(--k-kutu,${valueOf('surface.sunken')})`;
/** Sayfanın zeminiyle aynı renkteki kutu ince çizgiyle ayrılır. */
const hairline = (x: number, y: number, width: number, height: number, radius: number) => rect(x + 1, y + 1, width - 2, height - 2, 'none', radius, ` stroke="${color('border.divider')}" stroke-width="2"`);
const motion = (id: string) => variable(`motion.${id}`, written(`motion.${id}`));
const easing = (id: string) => valueOf(`ease.${id}`).split(', ').map(Number) as [number, number, number, number];

/** WCAG 2.2 kontrast oranı. */
function contrast(a: string, b: string): number {
  const light = (hex: string) => {
    const [r, g, blue] = [1, 3, 5].map((at) => {
      const c = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * blue;
  };
  const [x, y] = [light(a), light(b)].sort((m, n) => n - m) as [number, number];
  return (x + 0.05) / (y + 0.05);
}

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const n = (value: number) => Number(value.toFixed(2));

/** Şemadaki yazı: site yazısıyla aynı aile. En küçüğü telefonda da 15 px kalır. */
interface TextStyle {
  size?: number;
  bold?: boolean;
  title?: boolean;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  extra?: string;
}
const ink = color('text.default');
const soft = color('text.soft');
function text(x: number, y: number, content: string, { size = 17, bold, title, fill = ink, anchor, extra = '' }: TextStyle = {}): string {
  const family = title ? "'Baloo 2', sans-serif" : "'Atkinson Hyperlegible Next', sans-serif";
  return `<text x="${n(x)}" y="${n(y)}" font-family="${family}" font-size="${size}"${bold || title ? ' font-weight="700"' : ''} fill="${fill}"${anchor ? ` text-anchor="${anchor}"` : ''}${extra}>${escape(content)}</text>`;
}
/** Harf genişliği yaklaşık hesaplanır; satır buna göre bölünür. */
const widthOf = (content: string, size: number, bold = false) => content.length * size * (bold ? 0.545 : 0.51);
function lines(content: string, width: number, size = 17, bold = false): string[] {
  const rows: string[] = [];
  for (const word of content.split(' ')) {
    const last = rows.at(-1);
    if (last !== undefined && widthOf(`${last} ${word}`, size, bold) <= width) rows[rows.length - 1] = `${last} ${word}`;
    else rows.push(word);
  }
  return rows;
}
/** Sarı, yeşil, mercan ve kâğıt kart koyu temada da ışıklıdır (karar 0007): zemini, yazısı ve içindekiler açık temanındır. */
export const isLit = (tone: SurfaceTone) => litTones.includes(tone);
const lit = (body: string) => `<g data-lit>${body}</g>`;
const card = (tone: SurfaceTone, body: string) => (isLit(tone) ? lit(body) : body);
/** Bölünmüş metin ve kapladığı yükseklik. */
function block(x: number, y: number, width: number, content: string, style: TextStyle = {}): { body: string; height: number } {
  const size = style.size ?? 17;
  const rows = lines(content, width, size, style.bold ?? style.title);
  const step = Math.round(size * 1.4);
  return { body: rows.map((row, index) => text(x, y + size * 0.85 + index * step, row, style)).join(''), height: rows.length * step };
}
const rect = (x: number, y: number, width: number, height: number, fill: string, radius = 0, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(width)}" height="${n(height)}"${radius ? ` rx="${radius}"` : ''} fill="${fill}"${extra}/>`;

const segment = (index: number, fill: string, extra = '') => segmentMarkup(index, ` fill="${fill}"${extra}`);
/** Pati izi, `width` genişliğinde, ortasından `turn` derece dönük. */
export const emblem = (x: number, y: number, width: number, fill: string, turn = 0) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${n(width / 480)}) rotate(${turn} 240 192) translate(0 8)">${emblemMarkup(` fill="${fill}"`)}</g>`;

/** İkonun çizimi, `size` px'lik kutuda. */
const iconFile = new Map<string, { box: number; body: string }>();
function icon(name: string, x: number, y: number, size: number, fill = ink): string {
  let drawing = iconFile.get(name);
  if (!drawing) {
    const svg = readFileSync(`${root}packages/icons/generated/svg/${name}.svg`, 'utf8');
    drawing = { box: Number(/viewBox="0 0 (\d+)/.exec(svg)![1]), body: svg.replace(/^<svg[^>]*>(<style>.*?<\/style>)?/s, '').replace(/<\/svg>\s*$/, '') };
    iconFile.set(name, drawing);
  }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(size / drawing.box)})" fill="${fill}">${drawing.body}</g>`;
}

export interface Drawing {
  /** Görmeyen okura şemanın söylediği. */
  alt: string;
  draw: (width: number, narrow: boolean) => { height: number; body: string; style?: string };
}
const wide = 660;
const small = 328;

const tones = ['page', 'calm', 'welcome', 'record', 'notice', 'success', 'play', 'brand', 'finale', 'accent'] as const;
const toneUse: Record<(typeof tones)[number], string> = {
  page: 'Sayfa zemini',
  calm: 'Bekleme',
  welcome: 'Karşılama',
  record: 'Pasaport, boş ekran',
  notice: 'Ebeveyn kapısı',
  success: 'Biten iş',
  play: 'Oyun',
  brand: 'Yolculuk',
  finale: 'İlk damga, gün bitti',
  accent: 'Tek vurgu',
};
const families = [
  ['brand', 'Passport', 'Marka, ana buton, seçili olan'],
  ['ink', 'Night Train', 'Bütün yazı ve koyu zemin'],
  ['soft', 'Dusk', 'İkincil yüzey, kenar, boş yol'],
  ['accent', 'Street Light', 'Tek vurgu ve “henüz değil”'],
  ['green', 'City Park', 'Doğru cevap, biten iş'],
  ['play', 'Reef', 'Sıcak dokunuş, hata değil'],
  ['record', 'Paper', 'Damganın ve pasaportun kâğıdı'],
  ['page', 'Morning', 'Her ekranın sessiz zemini'],
] as const;
const roles = [
  ['primary', 'Ana', 'Ekrandaki tek ana iş'],
  ['secondary', 'İkincil', 'Ana işin yanındaki yol'],
  ['neutral', 'Nötr', 'Kapat, geri, sayaç'],
  ['accent', 'Vurgu', 'Koyu yüzeyde tek çağrı'],
  ['correct', 'Doğru', 'Doğru cevap, biten iş'],
  ['not-yet', 'Henüz değil', 'Yanlış cevap, eksik alan'],
  ['info', 'Bilgi', 'Not ve ipucu'],
  ['danger', 'Önemli', 'Silme, yalnızca yetişkin'],
  ['inverse', 'Ters', 'Açık ekranda koyu parça'],
] as const;

/** Kutuları satırlara böler. */
const grid = <T,>(items: readonly T[], columns: number, width: number, gap: number, height: number, cell: (item: T, x: number, y: number, w: number, index: number) => string) => {
  const w = (width - gap * (columns - 1)) / columns;
  return {
    body: items.map((item, index) => cell(item, (index % columns) * (w + gap), Math.floor(index / columns) * (height + gap), w, index)).join(''),
    height: Math.ceil(items.length / columns) * (height + gap) - gap,
  };
};
/** Köşesi yuvarlak kutuya kırpar. */
let clips = 0;
const clipped = (x: number, y: number, width: number, height: number, radius: number, body: string) => {
  const id = `k${++clips}`;
  return `<clipPath id="${id}">${rect(x, y, width, height, 'none', radius)}</clipPath><g clip-path="url(#${id})">${body}</g>`;
};

const curveNames = [
  ['lift', 'Kalkar', 'Ağır başlar. Bir şey yerinden ayrılırken.'],
  ['press', 'Basar', 'Hızlanarak iner. Parmak, damga, buton.'],
  ['settle', 'Oturur', 'Az taşar, yerine döner.'],
  ['flow', 'Akar', 'Yumuşak gider gelir. Panel, sayfa, çubuk.'],
] as const;
const budgets = [
  ['press', 'Basış'],
  ['screen', 'Ekran geçişi'],
  ['icon', 'İkonun turu'],
  ['correct', 'Doğru cevap'],
  ['not-yet', 'Henüz değil'],
  ['task-done', 'Görev bitti'],
  ['city-done', 'Şehir bitti'],
] as const;
const kinds = [
  ['wood', 'Tahta', 'Sonuç. Tok ve kısa.'],
  ['paper', 'Kâğıt', 'Hareket. Sayfa, kart, adım.'],
  ['ink', 'Mürekkep', 'Kazanım. Damla ve seçim.'],
  ['voice', 'Islık', 'Tofy. Kelime söylemez.'],
] as const;

/** Hareketsiz sürüm: azaltılmış harekette son kare durur. */
const still = '@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}';

const bars = (items: readonly { name: string; value: number; label: string; fill?: string }[], width: number, narrow: boolean, most: number) => {
  const step = narrow ? 68 : 48;
  const left = narrow ? 0 : 168;
  const room = width - left - 96;
  return {
    height: items.length * step,
    body: items
      .map(({ name, value, label, fill = color('fill.progress.full') }, index) => {
        const y = index * step;
        const at = narrow ? y + 28 : y + 8;
        const long = Math.max(8, (value / most) * room);
        return `${text(0, narrow ? y + 18 : y + 30, name, { bold: true })}${rect(left, at, long, 32, fill, 16)}${text(left + long + 12, at + 22, label)}`;
      })
      .join(''),
  };
};

/** Pakete giren ağırlık. Sayıları `pnpm size` ölçer, elle yazılmaz. */
export const weights = JSON.parse(readFileSync(`${root}docs/boyutlar.json`, 'utf8')) as { totals: Record<string, { kb: number; limit: number }>; components: Record<string, number> };
export const kb = (value: number) => `${value.toLocaleString('tr', { maximumFractionDigits: 1 })} KB`;
/** Telefon uygulamasının boyu, MB: boş Expo uygulaması, istenen paketlerle, kütüphaneyle. Kurulum denemesi ölçer. */
export const phoneWeights = JSON.parse(readFileSync(`${root}docs/boyut-telefon.json`, 'utf8')) as Record<'empty' | 'modules' | 'library', { code: number; assets: number }>;
export const weightNames = [
  ['question', 'Soru ekranının tamamı', 'Çocuğun en çok gördüğü ekran.'],
  ['button', 'Yalnızca Button', 'Basış, ses ve titreşim dahil.'],
  ['icon', 'Tek ikon', 'Yalnızca kullandığınız ikon gelir.'],
  ['fonts', 'Fontlar', 'İngilizce ve Türkçe için üç dosya.'],
  ['styles', 'Bütün stiller', 'Token’lar içinde. Bir kez iner, önbellekte kalır.'],
  ['player', 'Tofy’nin oynatıcısı', 'Yalnızca Tofy ekrana gelince iner.'],
  ['library', 'Kütüphanenin tamamı', 'Web’de hiçbir uygulama bunu indirmez.'],
] as const;

const moment = (kind: 'correct' | 'not-yet'): Drawing => ({
  alt: `Cevap anının zaman çizgisi, ${kind === 'correct' ? 'doğru cevap' : 'henüz değil'}: ${answerTimeline(kind)
    .steps.map(({ part, start, duration }) => `${partNames[part]} ${start}. milisaniyede başlar, ${duration} sürer`)
    .join('; ')}.`,
  draw: (width, narrow) => {
    const { steps, total } = answerTimeline(kind);
    const left = narrow ? 72 : 120;
    const scale = (width - left) / total;
    const step = 52;
    const fills = kind === 'correct' ? color('fill.correct.default') : color('fill.not-yet.default');
    return {
      height: steps.length * step + 32,
      body:
        steps
          .map(({ part, start, duration }, index) => {
            const x = left + start * scale;
            const long = Math.max(duration * scale, 10);
            const outside = long < 84;
            return `${rect(left, index * step + 6, width - left, 36, well, 18)}${rect(x, index * step + 6, long, 36, part === 'character' ? color('fill.primary.subtle') : fills, 18)}${text(0, index * step + 30, partNames[part], { bold: true })}${text(outside ? x + long + 8 : x + 14, index * step + 30, `${duration} ms`, { fill: outside ? ink : part === 'character' ? color('text.on-primary-subtle') : color(kind === 'correct' ? 'text.on-correct' : 'text.on-not-yet') })}`;
          })
          .join('') + text(width, steps.length * step + 24, `Toplam ${total} ms`, { anchor: 'end', fill: soft }),
    };
  },
});
const partNames = { color: 'Renk', mark: 'İşaret', bar: 'Çubuk', character: 'Tofy' };

/** Bir hareket tarifinin sahnesi: bir kez oynar, durur. Süre ve eğriler token'dandır. */
const scene = (alt: string, style: string, body: (middle: number) => string, height = 220): Drawing => ({
  alt,
  draw: (width) => ({ height, style: `${style}${still}`, body: rect(0, 0, width, height, well, px('radius.card')) + body(width / 2) }),
});
const button = (x: number, y: number, width: number, label: string, extra = '') =>
  `<g${extra}>${rect(x, y, width, 56, color('fill.primary.default'), 20)}${text(x + width / 2, y + 35, label, { bold: true, size: 20, fill: color('text.on-primary'), anchor: 'middle' })}</g>`;

const chapterIcon: Record<string, [tone: (typeof tones)[number], icon: string]> = {
  baslangic: ['calm', 'play'],
  temeller: ['brand', 'emblem'],
  hareket: ['welcome', 'emblem-trail'],
  bilesenler: ['success', 'blocks'],
  ekranlar: ['finale', 'smartphone'],
  metin: ['play', 'chat'],
  'yapay-zeka': ['calm', 'code'],
  // Kart kapakları. Ton, sayfanın kendi tonudur.
  'baslangic-yeni-marka': ['play', 'palette'],
  'temel-ilkeler': ['accent', 'lightbulb'],
  'temel-renk': ['brand', 'palette'],
  'temel-koyu-mod': ['finale', 'moon'],
  'temel-yazi': ['record', 'text'],
  'temel-bosluk': ['calm', 'columns'],
  'temel-hareket': ['welcome', 'emblem-trail'],
  'temel-tofy': ['page', 'smile'],
  'temel-ikonlar': ['success', 'star'],
  'temel-cizimler': ['play', 'paint-brush'],
  'temel-ses': ['notice', 'music'],
  'temel-dil': ['brand', 'translate'],
  'temel-erisilebilirlik': ['success', 'accessibility'],
  'temel-performans': ['success', 'speed'],
  'temel-tokenlar': ['calm', 'tuning'],
};

/** İlk sayfadaki sayıların altında duran küçük örnekler: sayının neyi saydığı görünür. */
const samples: Record<'bileşen' | 'token' | 'ikon' | 'hareket', (x: number, y: number) => string> = {
  bileşen: (x, y) => rect(x, y, 56, 24, color('fill.primary.default'), 9) + icon('play', x + 20, y + 4, 16, color('text.on-primary')) + rect(x + 65, y + 1, 42, 22, color('fill.primary.default'), 11) + `<circle cx="${n(x + 96)}" cy="${n(y + 12)}" r="8" fill="${color('fill.knob')}"/>`,
  token: (x, y) => (['brand', 'welcome', 'success', 'accent', 'play'] as const).map((tone, index) => {
    const dot = (r: number, fill: string) => `<circle cx="${n(x + 12 + index * 20)}" cy="${n(y + 12)}" r="${r}" fill="${fill}"/>`;
    return dot(13.5, color('tone.calm.surface')) + card(tone, dot(10.5, color(`tone.${tone}.surface`)));
  }).join(''),
  ikon: (x, y) => ['listen', 'reading', 'passport', 'star'].map((name, index) => icon(name, x + index * 28, y, 24)).join(''),
  hareket: (x, y) => [0, 1, 2, 3].map((index) => emblem(x + index * 28, y + (index % 2 ? 0 : 5), 22, color('fill.primary.default'), 90)).join(''),
};

export const drawings: Record<string, Drawing> = {
  // İzler koyu temada da açık tondadır: dört kutuyu ayıran onlardır.
  sayilar: {
    alt: `${components.length} bileşen, ${tokens.length} token, ${iconMeta.length} ikon, ${manifest.motions.length} hareket.`,
    draw: (width, narrow) =>
      grid(
        [
          [components.length, 'bileşen', 'success'],
          [tokens.length, 'token', 'calm'],
          [iconMeta.length, 'ikon', 'notice'],
          [manifest.motions.length, 'hareket', 'play'],
        ] as const,
        narrow ? 2 : 4,
        width,
        12,
        152,
        ([count, name, tone], x, y, w) =>
          card(tone, rect(x, y, w, 152, color(`tone.${tone}.surface`), 24) + text(x + 20, y + 68, String(count), { title: true, size: 48 }) + text(x + 20, y + 98, name) + samples[name](x + 20, y + 112)),
      ),
  },
  'performans/butce': {
    alt: `Ölçülen boy ve sınırı. ${weightNames.map(([id, name]) => `${name} ${kb(weights.totals[id]!.kb)}, sınır ${kb(weights.totals[id]!.limit)}`).join('; ')}.`,
    draw: (width) => {
      const step = 72;
      const most = Math.max(...weightNames.map(([id]) => weights.totals[id]!.limit));
      return {
        height: weightNames.length * step - 16,
        body: weightNames
          .map(([id, name], index) => {
            const { kb: size, limit } = weights.totals[id]!;
            const y = index * step;
            const room = Math.max(16, (limit / most) * width);
            return `${text(0, y + 18, name, { bold: true })}${text(width, y + 18, `${kb(size)} / ${kb(limit)}`, { anchor: 'end' })}${rect(0, y + 30, room, 16, color('fill.progress.empty'), 8)}${rect(0, y + 30, Math.max(8, (size / limit) * room), 16, color('fill.progress.full'), 8)}`;
          })
          .join(''),
      };
    },
  },
  'ilkeler/pati': {
    alt: 'Pati izi. Dört parmak soldan sağa: reading, listening, speaking, writing.',
    draw: (width, narrow) => {
      const size = narrow ? 300 : 420;
      const x = (width - size) / 2;
      const k = size / 480;
      const names = ['Reading', 'Listening', 'Speaking', 'Writing'];
      const height = size * 0.78 + 40;
      return {
        height,
        body:
          `<g transform="translate(${x} ${n(28 + 8 * k)}) scale(${k})">${emblemShape.segments.map((_, index) => segment(index, color('fill.primary.default'))).join('')}${baseMarkup(` fill="${color('fill.primary.subtle')}"`)}</g>` +
          emblemShape.segments.map(({ cx, cy }, index) => text(x + cx * k, 28 + (cy + 8) * k + 6, String(index + 1), { title: true, size: 28, fill: color('text.on-primary'), anchor: 'middle' })).join('') +
          names.map((name, index) => text(x + 240 * k + (index % 2 ? 1 : -1) * 62 * k * (narrow ? 1.05 : 1), 28 + (index < 2 ? 262 : 312) * k, `${index + 1} ${name}`, { bold: true, size: narrow ? 15 : 18, fill: color('text.on-primary-subtle'), anchor: 'middle' })).join(''),
      };
    },
  },
  'ilkeler/siralama': {
    alt: 'Kurallar çatışırsa sıra: çocuğun güvenliği ve erişilebilirlik, marka kuralları, iki platformda aynı davranış, performans, görsel gösteriş.',
    draw: (width, narrow) => {
      const items = ['Çocuğun güvenliği ve erişilebilirlik', 'Marka kuralları', 'İki platformda aynı davranış', 'Performans', 'Görsel gösteriş'];
      const fills = ['fill.primary.default', 'fill.primary.strong', 'fill.primary.subtle', 'fill.primary.subtlest', 'surface.sunken'];
      const inks = ['text.on-primary', 'text.on-primary', 'text.on-primary-subtle', 'text.default', 'text.default'];
      const step = narrow ? 76 : 64;
      return {
        height: items.length * step - 8,
        body: items
          .map((item, index) => {
            const w = width - index * (narrow ? 10 : 48);
            const label = block(72, index * step + (step - 8) / 2 - (lines(item, w - 88, 18, true).length * 25) / 2, w - 88, item, { size: 18, bold: true, fill: color(inks[index]!) });
            return rect(0, index * step, w, step - 8, color(fills[index]!), 20) + text(24, index * step + (step - 8) / 2 + 11, String(index + 1), { title: true, size: 32, fill: color(inks[index]!) }) + label.body;
          })
          .join(''),
      };
    },
  },
  'renk/palet': {
    alt: `Marka renkleri. ${families.map(([, name, use]) => `${name}: ${use}`).join('. ')}.`,
    draw: (width, narrow) => {
      let y = 0;
      let body = '';
      for (const [id, name, use] of families) {
        const shades = tokens.filter((token) => token.id.startsWith(`ref.${id}.`));
        body += text(0, y + 22, name, { title: true, size: 24 }) + (narrow ? text(0, y + 48, use, { size: 16, fill: soft }) : text(width, y + 20, use, { fill: soft, anchor: 'end' }));
        const top = y + (narrow ? 60 : 36);
        // Her kutuya adı sığar; sığmayan aile iki sıraya bölünür.
        const perRow = shades.length > (narrow ? 6 : 8) ? Math.ceil(shades.length / 2) : shades.length;
        const rows = Math.ceil(shades.length / perRow);
        // Boya kartı gibi: üstte renk, altında adı. Orta tonların üstünde ne beyaz ne koyu yazı okunur.
        const coded = width / perRow > 90;
        const step = 60 + (coded ? 58 : 34);
        const cells = shades.map((token, index) => {
          const hex = token.value as string;
          const row = Math.floor(index / perRow);
          const w = width / (row === rows - 1 ? shades.length - perRow * row : perRow);
          const x = (index % perRow) * w;
          const at = top + row * step;
          return rect(x, at, w + 1, 60, hex) + text(x + 10, at + 83, token.id.split('.').at(-1)!, { bold: true, size: narrow ? 15 : 17 }) + (coded ? text(x + 10, at + 106, hex, { fill: soft, size: 15 }) : '');
        });
        body += clipped(0, top, width, rows * step, 16, rect(0, top, width, rows * step, color('surface.raised')) + cells.join('')) + hairline(0, top, width, rows * step, 16);
        y = top + rows * step + 28;
      }
      return { height: y - 28, body };
    },
  },
  'renk/roller': {
    alt: `Dokuz rol, solda açık, sağda koyu temada. ${roles.map(([, name, use]) => `${name}: ${use}`).join('. ')}.`,
    draw: (width, narrow) => {
      const step = narrow ? 92 : 68;
      const w = (width - 12) / 2;
      const height = roles.length * step + 20;
      const side = (mode: 'light' | 'dark', x: number) =>
        rect(x, 0, w, height, valueOf('surface.canvas', mode), 24) +
        hairline(x, 0, w, height, 24) +
        roles
          .map(([id, name, use], index) => {
            const front = valueOf(`text.on-${id}`, mode);
            const y = index * step + 12;
            return rect(x + 12, y, w - 24, step - 8, valueOf(`fill.${id}.default`, mode), 16) + text(x + 24, y + 25, name, { bold: true, fill: front }) + block(x + 24, y + 33, w - 40, use, { size: 15, fill: front }).body;
          })
          .join('');
      return { height, body: side('light', 0) + side('dark', w + 12) };
    },
  },
  'renk/kontrast': {
    alt: 'Dört yazı ve zemin çifti, kontrast oranlarıyla. Sarı üstüne koyu mor okunur, sarı üstüne beyaz okunmaz.',
    draw: (width, narrow) =>
      grid(
        [
          ['ref.ink.700', 'ref.accent.400', 'Sarı üstüne koyu mor'],
          ['ref.white', 'ref.accent.400', 'Sarı üstüne beyaz'],
          ['ref.white', 'ref.brand.500', 'Passport üstüne beyaz'],
          ['ref.ink.700', 'ref.page.100', 'Morning üstüne koyu mor'],
        ] as const,
        2,
        width,
        12,
        narrow ? 188 : 160,
        ([front, back, label], x, y, w) => {
          const a = front.startsWith('#') ? front : valueOf(front);
          const b = valueOf(back);
          const ratio = contrast(a, b);
          const passes = ratio >= 4.5;
          const readable = readableOn(b);
          return rect(x, y, w, narrow ? 188 : 160, b, 24) + (back === 'ref.page.100' ? hairline(x, y, w, narrow ? 188 : 160, 24) : '') + text(x + 20, y + 58, 'Aa', { title: true, size: 48, fill: a }) + block(x + 20, y + 74, w - 28, label, { fill: readable, size: narrow ? 16 : 17 }).body + icon(passes ? 'check-circle' : 'close-circle', x + 20, y + (narrow ? 140 : 116), 28, readable) + text(x + 56, y + (narrow ? 160 : 136), `${ratio.toFixed(1).replace('.', ',')} : 1`, { bold: true, fill: readable });
        },
      ),
  },
  'koyu-mod/yuzeyler': {
    alt: `On yüzey tonu, sol yarısı açık, sağ yarısı koyu temada. ${tones.map((tone) => `${tone}: ${toneUse[tone]}`).join('. ')}.`,
    draw: (width, narrow) =>
      grid(tones, narrow ? 1 : 2, width, narrow ? 12 : 16, 112, (tone, x, y, w) => {
        const half = (mode: string, from: number, id: string) => {
          const back = valueOf(`tone.${tone}.surface`, mode);
          return clipped(from, y, w / 2, 72, 0, rect(from, y, w / 2, 72, back) + emblem(from + w / 2 - 72, y + 14, 110, valueOf(`tone.${tone}.emblem`, mode), -16)) + text(from + 16, y + 42, id, { bold: true, fill: readableOn(back) });
        };
        return clipped(x, y, w, 72, 20, half('light', x, 'Açık') + half('dark', x + w / 2, 'Koyu')) + text(x, y + 96, tone, { bold: true }) + text(x + widthOf(tone, 17, true) + 12, y + 96, toneUse[tone], { fill: soft });
      }),
  },
  'koyu-mod/yukselen': {
    alt: 'Yükselen yüzey açılır. Dört yüzey üst üste: sayfa, bölüm, kart, katman. Açık temada beyaza, koyu temada açık mora gider.',
    draw: (width, narrow) => {
      const steps = [
        ['surface.canvas', 'Sayfa'],
        ['surface.default', 'Bölüm'],
        ['surface.raised', 'Kart'],
        ['surface.selected', 'Seçili'],
      ] as const;
      const w = narrow ? width : (width - 16) / 2;
      const one = (mode: 'light' | 'dark', x: number, y: number) =>
        steps
          .map(([id, name], index) => rect(x + index * 28, y + index * 44, w - index * 56, 232 - index * 44 - (index ? index * 8 : 0), valueOf(id, mode), 24 - index * 3) + text(x + index * 28 + 20, y + index * 44 + 30, name, { bold: true, fill: valueOf('text.default', mode) }))
          .join('');
      return { height: narrow ? 480 : 232, body: one('light', 0, 0) + (narrow ? one('dark', 0, 248) : one('dark', w + 16, 0)) };
    },
  },
  'yazi/olcek': {
    alt: 'Dokuz yazı boyu, kendi boyunda. Ekran başlığı 64 px, bölüm başlığı 44 px, kart adı 28 px, öğretilen kelime 36 px. Soru 20 px, etiket ve gövde 18 px, yardımcı metin 15 px.',
    draw: (width, narrow) => {
      const at = narrow ? 'narrow' : 'wide';
      const rows = [
        [`type.display.${at}`, 'We were here!', 'Ekran başlığı'],
        [`type.title.${at}`, 'Istanbul', 'Bölüm başlığı'],
        [`type.card.${at}`, 'Hidden Objects', 'Kart adı'],
        ['type.word', 'umbrella', 'Öğretilen kelime'],
        ['type.question', 'Which one is a dog?', 'Soru cümlesi'],
        ['type.label', 'Class name', 'Form etiketi, satır adı'],
        ['type.body', 'Listen first, then go on.', 'Gövde metni'],
        ['type.helper', 'You can change it later.', 'Yardımcı metin, en küçük yazı'],
      ] as const;
      let y = 0;
      let body = '';
      for (const [id, sample, use] of rows) {
        const [, family, weight, size] = /^(.*) (\d+), (\d+)\//.exec(valueOf(id)) ?? [];
        const px = Number(size);
        body += text(0, y + px * 0.95 + 4, sample, { size: px, title: family!.startsWith('Baloo'), bold: weight === '700' });
        y += px * 1.15 + 4;
        body += text(0, y + 20, `${size} px`, { bold: true, size: 16, fill: soft }) + text(56, y + 20, use, { size: 16, fill: soft });
        y += 32;
        body += rect(0, y, width, 2, color('border.divider'));
        y += 18;
      }
      return { height: y - 18, body };
    },
  },
  'yazi/iki-yazi': {
    alt: 'Baloo 2 yalnızca başlıkta: kalın ve yuvarlak. Atkinson Hyperlegible Next kalan her şeyde: benzeyen harfler karışmaz.',
    draw: (width, narrow) => {
      const w = narrow ? width : (width - 16) / 2;
      const one = (x: number, y: number, tone: 'record' | 'calm', title: boolean, name: string, use: string) =>
        card(tone, clipped(x, y, w, 260, 24, rect(x, y, w, 260, color(`tone.${tone}.surface`)) + text(x + w - 8, y + 244, 'ğ', { size: 260, title, bold: true, fill: color(`tone.${tone}.emblem`), anchor: 'end' })) + text(x + 24, y + 116, 'Aa', { size: 112, title, bold: true }) + text(x + 24, y + 168, name, { size: 24, title, bold: true }) + block(x + 24, y + 182, w - 48, use).body);
      return { height: narrow ? 536 : 260, body: one(0, 0, 'record', true, 'Baloo 2', 'Yalnızca başlıkta. Kalın, yuvarlak, neşeli.') + one(narrow ? 0 : w + 16, narrow ? 276 : 0, 'calm', false, 'Atkinson', 'Kalan her şeyde. Harfler birbirine karışmaz.') };
    },
  },
  'yazi/benzeyenler': {
    alt: 'Karışmayan harfler. Büyük I, küçük l ve 1. Büyük O, sıfır ve küçük o. rn ve m, b, d, p ve q, S ve 5, Z ve 2.',
    draw: (width, narrow) => grid(['I l 1', 'O 0 o', 'rn m', 'b d p q', 'S 5', 'Z 2'], narrow ? 2 : 3, width, 12, 96, (pair, x, y, w) => rect(x, y, w, 96, well, 20) + text(x + w / 2, y + 64, pair, { size: 44, bold: true, anchor: 'middle' })),
  },
  'bosluk/bosluklar': {
    alt: `Altı boşluk: ${['xs', 'sm', 'md', 'lg', 'xl', '2xl'].map((name) => `${name} ${valueOf(`space.${name}`)}`).join(', ')}.`,
    draw: (_width, narrow) => {
      const names = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
      const step = narrow ? 104 : 76;
      return {
        height: names.length * step - 12,
        body: names
          .map((name, index) => {
            const gap = px(`space.${name}`);
            const y = index * step;
            const brick = color('fill.primary.default');
            const note = tokenOf(`space.${name}`).description ?? '';
            const bricks = rect(0, y, 48, 64, brick, 12) + rect(48, y, gap, 64, color('fill.accent.default')) + rect(48 + gap, y, 48, 64, brick, 12);
            const left = narrow ? 180 : 200;
            return bricks + text(left, y + 28, `${gap} px`, { bold: true, size: 20 }) + text(left + 72, y + 28, name, { fill: soft }) + (narrow ? text(0, y + 86, note, { size: 16 }) : text(left, y + 54, note));
          })
          .join(''),
      };
    },
  },
  'bosluk/koseler': {
    alt: `Köşeler: ${['control.sm', 'control.md', 'control.lg', 'card'].map((name) => `${name} ${valueOf(`radius.${name}`)}`).join(', ')}, tam yuvarlak.`,
    draw: (width, narrow) =>
      grid(['control.xs', 'control.sm', 'control.md', 'control.lg', 'card', 'full'], narrow ? 3 : 6, width, 12, 148, (name, x, y, w) => {
        const radius = name === 'full' ? 48 : px(`radius.${name}`);
        const side = Math.min(w, 96);
        return `<path d="M${x} ${y + 96}V${y + radius}a${radius} ${radius} 0 0 1 ${radius} -${radius}H${x + side}V${y + 96}Z" fill="${color('fill.primary.subtle')}"/>` + text(x, y + 122, name === 'full' ? 'Tam' : `${radius} px`, { bold: true }) + text(x, y + 144, name, { size: 15, fill: soft });
      }),
  },
  'bosluk/katmanlar': {
    alt: 'Katman sırası, alttan üste: base, raised, sticky, header, overlay, popover, toast, tooltip, skip-link.',
    draw: (width, narrow) => {
      const all = tokens.filter((token) => token.layer === 'semantic' && token.id.startsWith('layer.')).sort((a, b) => Number(b.value) - Number(a.value));
      const step = 40;
      return {
        height: all.length * step + 24,
        body: all
          .map((token, index) => ({ token, index }))
          .reverse()
          .map(({ token, index }) => {
            const inset = narrow ? index * 6 : index * 26;
            const top = index === 0;
            return rect(inset, index * step, width - (narrow ? 48 : 208), 64, color(top ? 'fill.primary.default' : index % 2 ? 'fill.primary.subtle' : 'fill.primary.subtlest'), 16) + text(inset + 20, index * step + (top ? 38 : 50), token.id.slice(6), { bold: true, fill: color(top ? 'text.on-primary' : 'text.default') }) + text(inset + width - (narrow ? 48 : 208) - 20, index * step + (top ? 38 : 50), String(token.value), { anchor: 'end', fill: color(top ? 'text.on-primary' : 'text.default') });
          })
          .join(''),
      };
    },
  },
  'bosluk/kirilimlar': {
    alt: 'Aynı kart, dört kap genişliğinde: 480, 600, 840 ve 1280 px. Kap genişledikçe sütun sayısı artar.',
    draw: (width, narrow) => {
      const steps = ['sm', 'md', 'lg', 'xl'];
      const most = px('breakpoint.xl');
      const step = 92;
      return {
        height: steps.length * step - 12,
        body: steps
          .map((name, index) => {
            const w = (px(`breakpoint.${name}`) / most) * width;
            const y = index * step;
            const count = index + 1;
            const cell = (w - 16 - (count - 1) * 8) / count;
            return rect(0, y, w, 48, color('fill.primary.subtlest'), 12) + Array.from({ length: count }, (_, at) => rect(8 + at * (cell + 8), y + 8, cell, 32, color('fill.primary.default'), 8)).join('') + text(0, y + 70, `${name}: ${valueOf(`breakpoint.${name}`)}`, { bold: true, size: 16 }) + text(narrow ? 104 : 120, y + 70, (tokenOf(`breakpoint.${name}`).description ?? '').slice(0, narrow ? 28 : 60), { size: 16, fill: soft });
          })
          .join(''),
      };
    },
  },
  'hareket/egriler': {
    alt: `Dört eğri. ${curveNames.map(([id, name, use]) => `${name}, ease.${id}: ${use}`).join(' ')}`,
    draw: (width, narrow) => {
      const height = narrow ? 172 : 304;
      const drawn = grid(curveNames, narrow ? 1 : 4, width, 16, height, ([id, name, use], x, y, w, index) => {
        const [a, b, c, d] = easing(id);
        const side = narrow ? 104 : Math.min(w - 32, 120);
        const left = narrow ? x + 20 : x + 20;
        const top = y + 40;
        const at = (px: number, py: number) => `${n(left + px * side)} ${n(top + (1 - py) * side)}`;
        const where = narrow ? { x: left + side + 24, y: y + 24, w: w - side - 60 } : { x: left, y: top + side + 24, w: w - 28 };
        const label = block(where.x, where.y + 36, where.w, use, { size: 16 });
        return (
          rect(x, y, w, height, well, 24) +
          `<path d="M${at(0, 0)}H${n(left + side)}" stroke="${color('border.divider')}" stroke-width="2"/>` +
          `<path d="M${at(0, 0)}C${at(a, b)} ${at(c, d)} ${at(1, 1)}" fill="none" stroke="${color('fill.primary.default')}" stroke-width="6" stroke-linecap="round" pathLength="1" class="c c${index}"/>` +
          `<circle cx="${n(left + side)}" cy="${n(top)}" r="9" fill="${color('fill.primary.default')}"/>` +
          text(where.x, where.y + 22, name, { title: true, size: 24 }) +
          label.body
        );
      });
      const style = `.c{stroke-dasharray:1;animation:ciz 900ms both}${curveNames.map(([id], index) => `.c${index}{animation-timing-function:cubic-bezier(${easing(id).join()})}`).join('')}@keyframes ciz{from{stroke-dashoffset:1}}${still}`;
      return { ...drawn, style };
    },
  },
  'hareket/butce': {
    alt: `Süre bütçesi: ${budgets.map(([id, name]) => `${name} ${valueOf(`budget.${id}`)}`).join(', ')}.`,
    draw: (width, narrow) =>
      bars(
        budgets.map(([id, name]) => ({ name, value: px(`budget.${id}`), label: valueOf(`budget.${id}`) })),
        width,
        narrow,
        px('budget.city-done'),
      ),
  },
  'hareket/dogru': moment('correct'),
  'hareket/henuz-degil': moment('not-yet'),
  'hareket/basis': scene('Buton basılınca 2 px iner ve koyulaşır, bırakınca yerine döner.', `.b{animation:in ${motion('press-in')} 700ms both,out ${motion('press-out')} 1000ms forwards}.b rect{animation:koyu 60ms 700ms both,acik ${motion('trace')} 1000ms forwards}@keyframes in{to{transform:translateY(6px)}}@keyframes out{from{transform:translateY(6px)}to{transform:none}}@keyframes koyu{to{fill:${color('fill.primary.pressed')}}}@keyframes acik{from{fill:${color('fill.primary.pressed')}}to{fill:${color('fill.primary.default')}}}`, (middle) => button(middle - 90, 82, 180, 'Press me', ' class="b"')),
  'hareket/belirme': scene('Kart 16 px alttan gelir, yazısı hemen okunur.', `.a{animation:kay ${motion('appear')} 400ms both,sol ${motion('fade')} 400ms both}@keyframes kay{from{transform:translateY(16px)}}@keyframes sol{from{opacity:0}}`, (middle) => `<g class="a">${rect(middle - 130, 70, 260, 80, color('surface.raised'), 24)}${text(middle, 117, 'Listen once more.', { bold: true, anchor: 'middle' })}</g>`),
  'hareket/sirayla': scene('Dört parmak 110 ms arayla, sırayla basar.', `.t{transform-box:fill-box;transform-origin:center;animation:bas ${motion('place')} both}${[0, 1, 2, 3].map((index) => `.t${index}{animation-delay:${400 + index * 110}ms}`).join('')}@keyframes bas{from{opacity:0;transform:translateY(-16px) scale(1.12)}}`, (middle) => [0, 1, 2, 3].map((index) => `<g class="t t${index}"><ellipse cx="${middle - 90 + index * 60}" cy="110" rx="21" ry="28" fill="${color('fill.progress.full')}"/></g>`).join('')),
  'hareket/uzun-yol': scene('Dört harf yan yana durur. İlki en sağdan kalkar, ötekilerin üstünden kayar ve yerine oturur.', `.y{animation:git ${motion('slide')} 600ms both}.b{transform-box:fill-box;transform-origin:center;animation:kalk ${motion('slide')} 600ms,otur ${motion('land')} calc(600ms + ${written('delay.land')})}@keyframes git{from{transform:translateX(224px)}}@keyframes kalk{50%,100%{transform:scale(1.08)}}@keyframes otur{from{transform:scale(1.08)}}`, (middle) => [3, 2, 1, 0].map((index) => { const x = middle - 136 + index * 56; const tile = `<g transform="translate(${x} 82)">${rect(0, 0, 48, 56, color('surface.raised'), 14, ` stroke="${color('border.control')}" stroke-width="2"`)}${text(24, 36, 'boat'[index]!, { bold: true, anchor: 'middle' })}</g>`; return index === 0 ? `<g class="y"><g class="b">${tile}</g></g>` : tile; }).join('')),
  'hareket/isaret': scene('Tik eğik ve küçük gelir, düz oturur.', `.i{transform-box:fill-box;transform-origin:center;animation:otur ${motion('check')} 500ms both,sol ${motion('fade')} 500ms both}@keyframes otur{from{transform:rotate(-8deg) scale(.6)}}@keyframes sol{from{opacity:0}}`, (middle) => `<g class="i">${icon('check-circle', middle - 48, 62, 96, color('icon.correct'))}</g>`),
  'hareket/kart': scene('Kart ortasından döner, arkasındaki kelime görünür.', `.o,.r{transform-box:fill-box;transform-origin:center}.o{animation:git ${motion('flip')} 600ms both}.r{animation:gel ${motion('flip')} 600ms both}@keyframes git{0%{transform:none;opacity:1}49%{opacity:1}50%{transform:scaleX(0);opacity:0}100%{transform:scaleX(0);opacity:0}}@keyframes gel{0%{transform:scaleX(0);opacity:0}50%{transform:scaleX(0);opacity:0}51%{opacity:1}100%{transform:none;opacity:1}}`, (middle) => `<g class="o" opacity="0">${rect(middle - 96, 46, 192, 128, color('surface.selected'), 24)}${text(middle, 119, 'cat', { title: true, size: 28, anchor: 'middle' })}</g><g class="r">${rect(middle - 96, 46, 192, 128, color('fill.correct.subtle'), 24)}${text(middle, 119, 'kedi', { title: true, size: 28, anchor: 'middle', fill: color('text.on-correct-subtle') })}</g>`),
  'hareket/cubuk': scene('Çubuk soldan sağa dolar. Genişliği değil yeri değişir.', `.d{animation:dol ${motion('progress')} 500ms both}@keyframes dol{from{transform:translateX(-128px)}}`, (middle) => clipped(middle - 128, 98, 256, 24, 12, rect(middle - 128, 98, 256, 24, color('fill.progress.empty')) + `<g class="d">${rect(middle - 256, 98, 320, 24, color('fill.progress.full'), 12)}</g>`)),
  'hareket/damga': scene('Damga yukarıda bekler, hızlı basar, çevresinde mürekkep halkası açılıp söner.', `.s,.h{transform-box:fill-box;transform-origin:center}.s{animation:bas ${motion('stamp-press')} both,sol ${motion('fade')} both}.h{animation:halka ${motion('stamp-ring')} both}@keyframes bas{from{transform:scale(1.4)}}@keyframes sol{from{opacity:0}}@keyframes halka{0%{opacity:0;transform:scale(.8)}20%{opacity:1}100%{opacity:0;transform:scale(1.4)}}`, (middle) => `<circle class="h" cx="${middle}" cy="110" r="66" fill="none" stroke="${color('tone.record.emblem')}" stroke-width="6" opacity="0"/><g transform="rotate(9 ${middle} 110)"><g class="s"><svg x="${middle - 64}" y="46" width="128" height="128"${readFileSync(`${root}packages/art/generated/assets/stamp/istanbul.svg`, 'utf8').replace(/<\?xml.*?\?>|<title>.*?<\/title>/gs, '').replace(/^\s*<svg[^>]*?(viewBox="[^"]*")[^>]*>/s, ' $1>')}</g></g>`),
  'hareket/panel': scene('Panel ekranın altından akarak gelir.', `.p{animation:ak ${motion('sheet')} 600ms both}@keyframes ak{from{transform:translateY(150px)}}`, (middle) => clipped(middle - 130, 0, 260, 220, 0, rect(middle - 130, 24, 260, 220, color('surface.default'), 24) + text(middle, 66, 'Pick a city', { bold: true, anchor: 'middle' }) + `<g class="p">${rect(middle - 130, 92, 260, 160, color('fill.primary.subtle'), 24)}${button(middle - 100, 132, 200, 'Istanbul')}</g>`)),
  'hareket/azaltilmis': {
    alt: 'Solda tam hareket: kart 16 px alttan kayar. Sağda azaltılmış hareket: kart yerinde belirir.',
    draw: (width, narrow) => {
      const w = narrow ? width : (width - 16) / 2;
      const one = (x: number, y: number, name: string, kind: string) => rect(x, y, w, 180, well, 24) + text(x + 24, y + 38, name, { bold: true }) + `<g class="${kind}">${rect(x + 24, y + 64, w - 48, 80, color('surface.raised'), 20)}${text(x + w / 2, y + 111, 'We were here!', { bold: true, anchor: 'middle' })}</g>`;
      return { height: narrow ? 376 : 180, style: `.u{animation:kay ${motion('appear')} 500ms both,sol ${motion('fade')} 500ms both}.v{animation:sol 150ms 500ms both}@keyframes kay{from{transform:translateY(16px)}}@keyframes sol{from{opacity:0}}${still}`, body: one(0, 0, 'Tam hareket', 'u') + one(narrow ? 0 : w + 16, narrow ? 196 : 0, 'Azaltılmış', 'v') };
    },
  },
  'tokenlar/katman': {
    alt: 'Üç katman. Ham ref.brand.500, anlamsal fill.primary.default, bileşen button.primary.fill. Değer hamdan bileşene akar.',
    draw: (width, narrow) => {
      const steps = [
        ['Ham', 'ref.brand.500', 'Paletin kendisi', valueOf('ref.brand.500'), white],
        ['Anlamsal', 'fill.primary.default', 'İşin adı', color('fill.primary.default'), color('text.on-primary')],
        ['Bileşen', 'button.primary.fill', 'Tek bileşenin kararı', color('fill.primary.default'), color('text.on-primary')],
      ] as const;
      const w = narrow ? width : (width - 80) / 3;
      const h = narrow ? 112 : 208;
      return {
        height: narrow ? 3 * h + 2 * 40 : h,
        body: steps
          .map(([name, id, use, fill, on], index) => {
            const x = narrow ? 0 : index * (w + 40);
            const y = narrow ? index * (h + 40) : 0;
            const chip = index === 2 ? rect(x + 20, y + 20, narrow ? 84 : 120, narrow ? 72 : 56, fill, 20) + text(x + 20 + (narrow ? 42 : 60), y + (narrow ? 62 : 55), narrow ? 'Go' : 'Continue', { bold: true, fill: on, anchor: 'middle' }) : rect(x + 20, y + 20, narrow ? 84 : 72, narrow ? 72 : 56, fill, index ? 20 : 0);
            const tx = narrow ? x + 124 : x + 20;
            const ty = narrow ? y + 10 : y + 96;
            const arrow = index < 2 ? icon(narrow ? 'arrow-down' : 'arrow-right', narrow ? 46 : x + w + 6, narrow ? y + h + 6 : h / 2 - 14, 28) : '';
            return rect(x, y, w, h, well, 24) + chip + text(tx, ty + 24, name, { title: true, size: 24 }) + text(tx, ty + 50, id, { size: 15, fill: soft }) + text(tx, ty + 78, use, { size: 16 }) + arrow;
          })
          .join(''),
      };
    },
  },
  'ses/an': {
    alt: `Şehir kutlaması, tek zaman çizgisinde. Damga ${px('beat.city')}. milisaniyede vurur, ses ve en güçlü titreşim o karededir. Ardından gelen beş notanın her biri kendi titreşimiyle duyulur.`,
    draw: (width, narrow) => {
      const [left, end, lane, first] = [narrow ? 20 : 132, 2000, narrow ? 86 : 72, narrow ? 62 : 58];
      const at = (ms: number) => left + (ms / end) * (width - left - 28);
      const y = (index: number) => first + index * lane;
      const beats = sounds.find(({ name }) => name === 'city-done')!.beats!;
      const feels = player.haptics.feels[player.haptics.moments['city-done']!]!.web;
      const seen = [
        [px('beat.city'), narrow ? 'damga' : 'damga basar', 'end', -14],
        [px('beat.city-rise'), 'zıplar', 'start', 14],
        [px('beat.city-land'), 'iner', 'start', 14],
      ] as const;
      const names = ['Görüntü', 'Ses', 'Titreşim'];
      const height = y(2) + 78;
      return {
        height,
        body:
          rect(0, 0, width, height, well, 24) +
          // Aynı kare: çizgi, vuruşu olan bütün satırları keser.
          beats.map((ms) => ({ ms, top: seen.some(([when]) => when === ms) ? y(0) : y(1) })).map(({ ms, top }) => rect(at(ms) - 1, top, 2, y(2) - top, color('border.divider'))).join('') +
          names.map((name, index) => text(20, narrow ? y(index) - 26 : y(index) + 6, name, { bold: true })).join('') +
          seen.map(([ms, name, anchor, away]) => rect(at(ms) - 9, y(0) - 9, 18, 18, color('fill.primary.default'), 6) + text(at(ms) + away, y(0) + 6, name, { anchor })).join('') +
          beats.map((ms) => `<circle cx="${n(at(ms))}" cy="${y(1)}" r="8" fill="${color('fill.correct.default')}"/>`).join('') +
          feels.map(([ms, length]) => rect(at(ms) - 5, y(2) - (8 + length * 0.4), 10, 2 * (8 + length * 0.4), color('icon.reward'), 5)).join('') +
          [0, 1000, 2000].map((ms) => text(at(ms), height - 14, ms ? `${ms / 1000} sn` : '0', { size: 15, fill: soft, anchor: ms ? 'middle' : 'start' })).join(''),
      };
    },
  },
  'ses/aileler': {
    alt: `Dört ses ailesi: ${kinds.map(([, name, use]) => `${name}: ${use}`).join(' ')}`,
    draw: (width, narrow) =>
      grid(kinds, narrow ? 1 : 2, width, 12, 132, ([kind, name, use], x, y, w, index) => {
        const list = sounds.filter((sound) => sound.kind === kind);
        const tone = (['notice', 'record', 'calm', 'success'] as const)[index]!;
        const level = (value: number) => ((value + 40) / 26) * (w - 40);
        return card(tone, rect(x, y, w, 132, color(`tone.${tone}.surface`), 24) + text(x + 20, y + 42, name, { title: true, size: 28 }) + text(x + w - 20, y + 40, `${list.length} ses`, { anchor: 'end', bold: true }) + text(x + 20, y + 70, use) + rect(x + 20, y + 92, w - 40, 16, color(`tone.${tone}.emblem`), 8) + list.map((sound) => `<circle cx="${n(x + 20 + level(sound.level))}" cy="${y + 100}" r="6" fill="${ink}"/>`).join(''));
      }),
  },
  'dil/cumle': {
    alt: 'Bir cümlede en çok kelime: çocuk 8, ebeveyn 18, öğretmen 22.',
    draw: (width, narrow) => {
      const rows = [
        ['Çocuk', 8, 'fill.accent.default'],
        ['Ebeveyn', 18, 'fill.primary.default'],
        ['Öğretmen', 22, 'fill.inverse.default'],
      ] as const;
      const left = narrow ? 0 : 150;
      const w = (width - left - 48) / 22;
      const step = narrow ? 84 : 60;
      return {
        height: rows.length * step - 12,
        body: rows.map(([name, count, fill], index) => text(0, index * step + (narrow ? 20 : 31), name, { bold: true, size: 18 }) + Array.from({ length: count }, (_, at) => rect(left + at * w, index * step + (narrow ? 32 : 4), w - 4, 40, color(fill), 6)).join('') + text(left + count * w + 8, index * step + (narrow ? 61 : 34), String(count), { title: true, size: 28 })).join(''),
      };
    },
  },
  'erisilebilirlik/dokunma': {
    alt: 'Beş kontrol yüksekliği ve dokunma alanı. 32 ve 40 px yüksekliğindeki kontrolün çevresindeki alan da 48 px.',
    draw: (width, narrow) => {
      const all = ['xs', 'sm', 'md', 'lg', 'xl'];
      const drawn = grid(all, narrow ? 3 : 5, width, 12, 132, (name, x, y, w) => {
        const h = px(`size.control.${name}`);
        const touch = Math.max(48, h);
        const middle = x + w / 2;
        return `<rect x="${middle - touch / 2}" y="${y + 40 - touch / 2}" width="${touch}" height="${touch}" rx="10" fill="${color('fill.primary.subtlest')}" stroke="${color('border.selected')}" stroke-width="2" stroke-dasharray="5 4"/>` + rect(middle - h / 2, y + 40 - h / 2, h, h, color('fill.primary.default'), h / 3) + icon('close', middle - 12, y + 28, 24, color('text.on-primary')) + text(middle, y + 98, `${name}, ${h} px`, { bold: true, size: 16, anchor: 'middle' }) + text(middle, y + 120, `alan ${touch} px`, { size: 15, fill: soft, anchor: 'middle' });
      });
      return drawn;
    },
  },
  'erisilebilirlik/odak': {
    alt: 'Odak halkası 4 px kalın ve kontrolden 3 px uzaktadır.',
    draw: (width) => {
      const middle = width / 2;
      return { height: 180, body: rect(0, 0, width, 180, well, 24) + `<rect x="${middle - 119}" y="35" width="238" height="86" rx="29" fill="none" stroke="${color('border.focus')}" stroke-width="8"/>` + rect(middle - 109, 45, 218, 66, color('fill.primary.default'), 20) + text(middle, 85, 'Continue', { bold: true, size: 22, fill: color('text.on-primary'), anchor: 'middle' }) + text(middle, 156, 'Halka 4 px, boşluk 3 px', { anchor: 'middle' }) };
    },
  },
  'baslangic/paketler': {
    alt: 'Paketler. Tokenlar ortak çekirdeği, çekirdek React ve React Native kütüphanelerini besler. İkon, çizim ve hareket paketleri ikisine de bağlanır.',
    draw: (width, narrow) => {
      const box = (x: number, y: number, w: number, name: string, use: string, fill: string, on = 'text.default') => rect(x, y, w, 72, color(fill), 20) + text(x + w / 2, y + 32, name, { bold: true, size: narrow ? 16 : 18, fill: color(on), anchor: 'middle' }) + text(x + w / 2, y + 56, use, { size: 15, fill: color(on), anchor: 'middle' });
      const half = (width - 12) / 2;
      const third = (width - 24) / 3;
      const down = (x: number, y: number) => icon('arrow-down', x - 14, y, 28);
      return {
        height: 424,
        body: box(0, 0, width, '@ds/tokens', 'renk, yazı, ölçü, hareket', 'fill.primary.subtlest') + down(width / 2, 76) + box(0, 108, width, '@ds/core', 'ortak davranış ve metin', 'fill.primary.subtle', 'text.on-primary-subtle') + down(half / 2, 184) + down(width - half / 2, 184) + box(0, 216, half, narrow ? 'react' : '@ds/react', 'web', 'fill.primary.default', 'text.on-primary') + box(half + 12, 216, half, narrow ? 'react-native' : '@ds/react-native', 'iOS, Android', 'fill.primary.default', 'text.on-primary') + icon('arrow-up', half / 2 - 14, 292, 28) + icon('arrow-up', width - half / 2 - 14, 292, 28) + [['icons', 'ikon'], ['art', 'çizim, font'], ['motion', 'Tofy, ses']].map(([name, use], index) => box(index * (third + 12), 324, third, narrow ? name! : `@ds/${name}`, use!, 'tone.notice.surface')).join('').replaceAll('height="72"', 'height="84"'),
      };
    },
  },
  'yapay-zeka/akis': {
    alt: 'Tek kaynak: belge, token ve tipler. Aynı kaynaktan kitap, AGENTS.md, DESIGN.md, llms.txt ve MCP sunucusu beslenir.',
    draw: (width, narrow) => {
      const targets = [['Kitap', 'insanlar'], ['AGENTS.md', 'depoda çalışan ajan'], ['DESIGN.md', 'tasarım aracı'], ['llms.txt', 'web okuyan araç'], ['MCP sunucusu', 'soru soran ajan']] as const;
      const h = 64;
      if (narrow) return { height: 104 + 40 + targets.length * (h + 8), body: rect(0, 0, width, 96, color('fill.primary.default'), 24) + text(24, 44, 'Tek kaynak', { title: true, size: 28, fill: color('text.on-primary') }) + text(24, 72, 'belge, token, tip', { fill: color('text.on-primary') }) + icon('arrow-down', width / 2 - 14, 104, 28) + targets.map(([name, use], index) => rect(0, 144 + index * (h + 8), width, h, color('fill.primary.subtlest'), 20) + text(20, 144 + index * (h + 8) + 28, name, { bold: true }) + text(20, 144 + index * (h + 8) + 50, use, { size: 15, fill: soft })).join('') };
      const height = targets.length * (h + 8) - 8;
      return { height, body: rect(0, 0, 240, height, color('fill.primary.default'), 24) + emblem(30, height - 160, 240, color('fill.primary.pressed'), -16) + text(28, 60, 'Tek kaynak', { title: true, size: 32, fill: color('text.on-primary') }) + text(28, 92, 'belge, token, tip', { fill: color('text.on-primary') }) + targets.map(([name, use], index) => icon('arrow-right', 256, index * (h + 8) + 18, 28) + rect(300, index * (h + 8), width - 300, h, color('fill.primary.subtlest'), 20) + text(324, index * (h + 8) + 39, name, { bold: true, size: 18 }) + text(width - 24, index * (h + 8) + 39, use, { fill: soft, anchor: 'end' })).join('') };
    },
  },
  'surumler/numara': {
    alt: 'Sürüm numarası üç parçadır. Büyük: kodunuzu değiştirmeniz gerekir. Küçük: yeni bir şey eklenir. Yama: bir hata düzelir.',
    draw: (width, narrow) =>
      grid([['1', 'Büyük', 'Kodunuzu değiştirmeniz gerekir.', 'play'], ['0', 'Küçük', 'Yeni bir şey eklenir, eskisi çalışır.', 'notice'], ['0', 'Yama', 'Bir hata düzelir.', 'success']] as const, narrow ? 1 : 3, width, 12, narrow ? 124 : 236, ([digit, name, use, tone], x, y, w) =>
        card(tone, rect(x, y, w, narrow ? 124 : 236, color(`tone.${tone}.surface`), 24) + (narrow ? text(x + 28, y + 84, digit, { title: true, size: 72 }) + text(x + 96, y + 40, name, { title: true, size: 24 }) + block(x + 96, y + 52, w - 112, use, { size: 16 }).body : text(x + 24, y + 104, digit, { title: true, size: 104 }) + text(x + 24, y + 152, name, { title: true, size: 24 }) + block(x + 24, y + 166, w - 40, use).body)),
      ),
  },
  'metin/basamak': {
    alt: 'Yanlış cevaptan sonra sıra: yeniden dinle, ipucu, cevap. Doğru şık ilk yanlışta açılmaz.',
    draw: (width, narrow) =>
      grid([['listen', 'Yeniden dinle', 'Not yet. Listen once more.'], ['lightbulb', 'İpucu', 'Here is a hint.'], ['check-circle', 'Cevap', 'This one is it.']] as const, narrow ? 1 : 3, width, 12, narrow ? 104 : 168, ([name, title, sample], x, y, w, index) =>
        // İpucunun kutusu sayfanın temasındadır, sonuç kutuları ışıklıdır.
        (index === 1 ? String : lit)(rect(x, y, w, narrow ? 104 : 168, color(['fill.not-yet.subtle', 'fill.info.subtle', 'fill.correct.subtle'][index]!), 24) + icon(name, x + 20, y + (narrow ? 32 : 24), 40) + text(x + (narrow ? 80 : 20), y + (narrow ? 44 : 100), `${index + 1}. ${title}`, { title: true, size: 24 }) + block(x + (narrow ? 80 : 20), y + (narrow ? 58 : 112), w - (narrow ? 90 : 28), sample, { size: 16 }).body),
      ),
  },
  'katki/yol': {
    alt: 'Bir bileşenin yolu: matris, tip, token, web ve native kodu, hikâye ve belge, denetim, gözle bakış.',
    draw: (width, narrow) => {
      const steps = ['Matris', 'Tip', 'Token', 'Kod', 'Belge', 'Denetim', 'Göz'];
      const columns = narrow ? 1 : 7;
      return grid(steps, columns, width, narrow ? 4 : 0, narrow ? 72 : 164, (name, x, y, w, index) => {
        const up = index % 2 === 0;
        const px = narrow ? (up ? 0 : 48) : x + w / 2 - 34;
        const py = narrow ? y : up ? 0 : 44;
        return emblem(px, py, 68, color(index === 6 ? 'fill.correct.default' : 'fill.primary.default'), narrow ? 100 : 82 + (up ? 6 : -6)) + (narrow ? text(136, y + 40, `${index + 1}. ${name}`, { bold: true, size: 20 }) : text(x + w / 2, 148, name, { bold: true, anchor: 'middle' }));
      });
    },
  },
};

/** Bölüm, grup ve kart kapakları: tek renkli yüzey, köşeden taşan pati, tek ikon. */
export const cover = (tone: string, name: string): string => {
  const front = tone === 'brand' || tone === 'finale' ? white : valueOf('text.default');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="640" height="320">${rect(0, 0, 640, 320, valueOf(`tone.${tone}.surface`))}${emblem(330, 60, 440, valueOf(`tone.${tone}.emblem`), -16)}${icon(name, 56, 96, 128, front)}</svg>\n`;
};
export const chapters = chapterIcon;
/** Kapak dosyası → ikonu. Site kapağı dosyadan değil, yüzey renginden çizer. */
export const marks = new Map<string, string>(Object.entries(chapterIcon).map(([name, [, mark]]) => [name, mark]));

/** İkon sayfaları: her kategori tek çizim. */
for (const category of iconCategories) {
  const list = iconMeta.filter((meta) => meta.category === category.id);
  drawings[`ikon/${category.id}`] = {
    alt: `${category.label.tr}: ${list.map(({ name }) => name).join(', ')}.`,
    draw: (width, narrow) =>
      grid(list, narrow ? 2 : 4, width, 12, 104, (meta, x, y, w) => rect(x, y, w, 104, well, 16) + icon(meta.name, x + w / 2 - 20, y + 18, 40) + text(x + w / 2, y + 88, meta.name, { size: 15, anchor: 'middle' })),
  };
}
drawings['ikonlar/izgara'] = {
  alt: 'İkon 24 birimlik ızgarada, kenarda en az 2 birim boşlukla çizilir.',
  draw: (width) => {
    const side = Math.min(width, 320);
    const left = (width - side) / 2;
    const cell = side / 24;
    return { height: side, body: rect(left, 0, side, side, well, 16) + `<path d="${Array.from({ length: 23 }, (_, at) => `M${n(left + (at + 1) * cell)} 0V${side}M${left} ${n((at + 1) * cell)}H${left + side}`).join('')}" stroke="${color('border.divider')}" stroke-width="1"/>` + icon('listen', left, 0, side, color('fill.primary.default')) + `<rect x="${n(left + 2 * cell)}" y="${n(2 * cell)}" width="${n(20 * cell)}" height="${n(20 * cell)}" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="8 6"/>` };
  },
};

/** Her hareketten bir ikon. Hareketi ikonun kendi dosyasından gelir: hareket değişince çizim de değişir. */
const movers = [...new Map(iconMeta.flatMap(({ name, motion }) => (motion ? [[motion, name] as const] : []))).values()];
/** Dosyadaki her tur, hareketin ardından bu kadar dinlenir. */
const rest = 1000;
drawings['ikonlar/hareket'] = {
  alt: `Küçük hareketi olan ikonlardan ${movers.length} örnek, sırayla bir kez oynar: ${movers.join(', ')}.`,
  draw: (width, narrow) => {
    const styles: string[] = [];
    let start = 0;
    const drawn = movers.map((name, index) => {
      const file = readFileSync(`${root}packages/icons/generated/svg/live/${name}.svg`, 'utf8');
      const [, style = '', body = ''] = /<style>(.*?)<\/style>(.*)<\/svg>/s.exec(file)!;
      // Dosyadaki adlar her ikonda aynıdır; yan yana durunca karışmasınlar diye ikonun sırası eklenir. Yol verisindeki `m4` ad değildir.
      const own = (text: string) => text.replace(/(\.|@keyframes |animation:|class=")m(\d+)/g, `$1m$2-${index}`);
      // Aynı anda tek ikon kıpırdar; sırasını bekleyen ilk karesinde değil, bütün hâliyle durur.
      styles.push(own(style).replace(/svg:root\{[^}]*\}|@media[^{]*\{[^{}]*\{[^{}]*\}\}/g, '').replace(/\) \d both/g, `) ${start}ms`));
      start += Number(/ (\d+)ms cubic-bezier/.exec(style)![1]) - rest;
      return { name, body: own(body), box: Number(/viewBox="0 0 (\d+)/.exec(file)![1]) };
    });
    const { body, height } = grid(drawn, narrow ? 3 : 4, width, 12, 104, (one, x, y, w) => rect(x, y, w, 104, well, 16) + `<g transform="translate(${n(x + w / 2 - 20)} ${y + 18}) scale(${n(40 / one.box)})" fill="${ink}">${one.body}</g>` + text(x + w / 2, y + 88, one.name, { size: 15, anchor: 'middle' }));
    return { body, height, style: styles.join('') + still };
  },
};

/** Bütün şema dosyaları: yol → içerik. */
export function drawAll(): Map<string, string> {
  const files = new Map<string, string>();
  for (const [name, { alt, draw }] of Object.entries(drawings))
    for (const narrow of [false, true]) {
      clips = 0;
      const width = narrow ? small : wide;
      const { height, body, style } = draw(width, narrow);
      const h = Math.ceil(height);
      files.set(
        `sema/${name}${narrow ? '-dar' : ''}.svg`,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${h}" width="${width}" height="${h}" role="img"><title>${escape(alt)}</title>${style ? `<style>${style}</style>` : ''}${body}</svg>\n`,
      );
    }
  return files;
}
