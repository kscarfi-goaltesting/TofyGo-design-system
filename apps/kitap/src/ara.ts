// Arama: sayfa, bölüm, eş ad, anlamsal token, renk kodu ve ikon içinde. Türkçe harflere ve büyük küçük harfe bakmaz.

/** görsel, ölçek, yana kayma, dikey kayma, zeminin tonu: `kesimler.ts` içindeki kesim */
export type CropRow = [picture: string, scale: number, x: number, y: number, ground?: string];
/** ad, yol, açıklama, grup, ton, bölümler [çapa, ad], virgülle ayrılmış eş ad listeleri, sayfanın ikonu, bileşenin kesimi */
export type Row = [string, string, string, string, string, [string, string][], string, string, CropRow?];
/** ad, değer, ne için. Adı, Token listesi sayfasındaki satırının da kimliğidir. */
export type TokenRow = [string, string, string];
/** ad, listedeki bölümü, Türkçe sözleri, İngilizce sözleri */
export type IconRow = [string, string, string, string];
export interface Index {
  /** Token'ın CSS'teki ön eki. */
  prefix: string;
  /** Markanın renklerine verdiği adlar: `{ '#ffd966': 'Street Light' }`. Ad vermeyen markada boştur. */
  colors: Record<string, string>;
  rows: Row[];
  tokens: TokenRow[];
  icons: IconRow[];
}
export interface Hit {
  /** Tek sıradaki parçalar eşleşendir. */
  title: string[];
  slug: string;
  line: string;
  tone: string;
}
type Scored = Hit & { score: number };
/** Token'ların satır satır durduğu sayfa. */
export const tokenPage = 'temeller/token-listesi/';
export const iconPage = 'temeller/ikon-listesi/';
const colorPage = 'temeller/renk/';

/** `İlke` ve `ilke`, `Işık` ve `isik` aynıdır. Harf sayısı değişmez: eşleşen yer işaretlenebilir. */
export const flat = (text: string) => text.replace(/[İIı]/g, 'i').toLowerCase().replace(/[çğöşüâîû]/g, (letter) => 'cgosuaiu'['çğöşüâîû'.indexOf(letter)]!);

/** Çift harf teke iner: `buton` yazan da Button'ı bulur. */
const thin = (text: string) => text.replace(/(.)\1/g, '$1');
const wordsIn = (text: string) => [...flat(text).matchAll(/[a-z0-9#-]+/g)].map((match) => match[0]);

/** Söz metnin neresinde: `whole` başlı başına bir kelime, `start` bir kelimenin başı, `middle` ortası. `şık` arayan önce "şık"ı görür, sonra "birleşik"i. */
function placeOf(word: string, text: string): 'whole' | 'start' | 'middle' | undefined {
  const words = text.split(/[^a-z0-9#-]+/);
  if (words.includes(word)) return 'whole';
  if (words.some((other) => other.startsWith(word))) return 'start';
  return text.includes(word) ? 'middle' : undefined;
}
const keywordScore = { whole: 26, start: 20, middle: 12 } as const;
const sectionScore = { whole: 20, start: 20, middle: 12 } as const;

// ─── Renk adı ──────────────────────────────────────────────────────

const channels = (hex: string) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
const apart = (a: string, b: string) => Math.hypot(...channels(a).map((value, at) => value - channels(b)[at]!));
/** Renk çemberi: derecesi bu sayının altında kalan rengin adları. Canlı renk sınıra 6 derece yakınsa iki adla da bulunur, solgun renk tek adla. */
const wheel: [below: number, names: string][] = [[8, 'kirmizi red'], [20, 'mercan coral'], [38, 'turuncu orange'], [66, 'sari yellow'], [165, 'yesil green'], [195, 'turkuaz teal'], [250, 'mavi blue'], [300, 'mor purple'], [345, 'pembe pink'], [360, 'kirmizi red']];
/** Rengin Türkçe ve İngilizce adları, düzleştirilmiş. Değerinden okunur: hangi marka kurulursa kurulsun doğrudur. */
export function namesOf(hex: string): string[] {
  const [red, green, blue] = channels(hex) as [number, number, number];
  const [low, high] = [Math.min(red, green, blue), Math.max(red, green, blue)];
  const [light, strength] = [(low + high) / 510, high - low];
  const shade = light > 0.8 ? 'acik light' : light < 0.4 ? 'koyu dark' : '';
  const turn = high === red ? (green - blue) / strength : high === green ? (blue - red) / strength + 2 : (red - green) / strength + 4;
  const hues = strength < 14 ? [light > 0.96 ? 'beyaz white' : light < 0.08 ? 'siyah black' : 'gri gray grey'] : (strength < 48 ? [0] : [-6, 0, 6]).map((step) => wheel.find(([below]) => (turn * 60 + step + 360) % 360 < below)![1]).map((name) => (light > 0.85 && name === 'turuncu orange' ? 'krem cream' : name));
  const pale = light > 0.7 && hues.includes('mor purple') ? 'lila lilac' : light > 0.9 && hues.includes('sari yellow') ? 'krem cream' : '';
  return [...new Set([...hues, pale, shade].join(' ').split(' ').filter(Boolean))];
}
/** Yanında renk adı yoksa renk sormayan sözler: `koyu` arayan Koyu mod'u ister. */
const plain = /^(renk|rengi|colou?r)$/;
const shades = /^(acik|light|koyu|dark)$/;
/** Adıyla sorulan renk: `sarı`, `açık mor`, `street light`. Önce rengin kendisi, sonra yakınlığına göre öbür tonları. */
function paints({ tokens, colors }: Index, query: string): Scored[] {
  const words = wordsIn(query).filter((word) => !plain.test(word));
  if (words.every((word) => shades.test(word))) return [];
  const isAsked = (hex: string) => {
    const names = [...namesOf(hex), ...wordsIn(colors[hex] ?? '')];
    return words.every((word) => names.some((name) => name === word || (word.length > 3 && name.startsWith(word))));
  };
  // Açık temadaki renge bakılır. Saydam değer ekranda başka renktir, sayılmaz.
  const found = tokens.flatMap((token, order) => {
    const hex = /#[0-9a-f]{6}(?![0-9a-f])/.exec(token[1])?.[0];
    return hex && isAsked(hex) ? [{ token, order, hex }] : [];
  });
  const own = found.find(({ token }) => token[0] === 'fill.primary.default') ?? found.find(({ token }) => /^fill\.[\w-]+\.default$/.test(token[0])) ?? found[0];
  const seen = new Map<string, number>();
  return found
    .map(({ token, order, hex }) => ({ hex, ...tokenHit(token, colors), score: (hex === own!.hex ? 27 : 25 - apart(hex, own!.hex) / 1000) + Number(token === own!.token) / 2 - order / 1e6 }))
    .sort((a, b) => b.score - a.score)
    // Aynı rengi okuyan yirmi token listeyi doldurmasın.
    .filter(({ hex }) => seen.set(hex, (seen.get(hex) ?? 0) + 1).get(hex)! <= 2)
    .slice(0, fewTokens);
}

// ─── Token ─────────────────────────────────────────────────────────

/** Token'ın satırı. Renk kodunun yanında markanın verdiği ad da yazar. */
const tokenHit = ([name, value, use]: TokenRow, colors: Index['colors']): Hit => ({ title: [name], slug: `${tokenPage}#${name}`, line: `${value.replace(/#[0-9a-f]{6}(?![0-9a-f])/g, (hex) => (colors[hex] ? `${hex} ${colors[hex]}` : hex))}. ${use}`, tone: 'calm' });
/** Kodda nasıl yazılırsa yazılsın aynı ad: `var(--tg-motion-press-in)`, `t.motion.pressIn`, `motion.press-in`. */
const keyOf = (text: string) => flat(text).trim().replace(/^var\(/, '').replace(/^(?:--[a-z]+-|t\.)/, '').replace(/[^a-z0-9]/g, '');
/** Yazılan renk kodu altı haneye tamamlanır: `#fff`, `8350DA`, `#8350da80`. */
function colorOf(text: string): string | undefined {
  const code = /^#?([0-9a-f]{6})(?:[0-9a-f]{2})?$|^#([0-9a-f]{3})$/.exec(text.trim().toLowerCase());
  return code ? `#${code[1] ?? code[2]!.replace(/./g, '$&$&')}` : undefined;
}
/** Token, adının bir parçasıyla ya da satırında geçen sözlerle bulunur. Arama ve sayfadaki süzgeç aynı kuralı okur; `text` düzleştirilmiş satırdır. */
export function fits(name: string, text: string, query: string): boolean {
  const key = keyOf(query);
  return (key !== '' && keyOf(name).includes(key)) || flat(query).split(/\s+/).every((word) => text.includes(word));
}

/** Kod gibi yazılmayan sözde token'lar sayfaların arasını doldurmasın. */
const fewTokens = 6;
function tokenHits({ tokens, colors }: Index, query: string): Scored[] {
  const [key, color, typed] = [keyOf(query), colorOf(query), flat(query).trim()];
  if (key.length < 2) return [];
  const isCode = /[#.]|--/.test(query);
  /** `24` arayan 24 px'i ister, içinde 24 geçen renk kodunu değil. */
  const aloud = (text: string) => typed.split(/\s+/).every((word) => (/^\d/.test(word) ? placeOf(word, text) === 'whole' : text.includes(word)));
  const found = tokens.flatMap((token, order): Scored[] => {
    const [name, value, use] = token;
    const own = keyOf(name);
    const at = own.indexOf(key);
    const shade = color ? value.indexOf(color) : -1;
    // Açık temadaki renk koyudakinden, ana rengin kendisi onu ödünç alan yüzeyden, `fill.primary` da `text.on-primary`den önce gelir.
    const score = shade >= 0 ? (shade < 8 ? 70 : 60) + Number(name.startsWith('fill.primary.')) : own === key ? 95 : at === 0 ? (isCode ? 60 : 18) : at > 0 ? (isCode ? 40 : 11) + Number(name.split('.').some((part) => keyOf(part) === key)) : aloud(flat(`${value} ${use}`)) ? 5 : 0;
    const mark = name.indexOf(typed);
    return score ? [{ ...tokenHit(token, colors), title: mark < 0 ? [name] : [name.slice(0, mark), typed, name.slice(mark + typed.length)], score: score - order / 1000 }] : [];
  });
  return isCode || color ? found : found.sort((a, b) => b.score - a.score).slice(0, fewTokens);
}

// ─── İkon ──────────────────────────────────────────────────────────

/** Sayfaların arasını doldurmasın diye en çok bu kadar ikon görünür; `ListenIcon` gibi yazan hepsini görür. */
const fewIcons = 3;
function iconHits(icons: IconRow[], query: string): Scored[] {
  const isCode = /icon$|ikon$/i.test(query.trim());
  const words = wordsIn(query.trim().replace(/(?<=\S)\s*(icon|ikonu?)$/i, ''));
  const key = words.join('');
  if (key.length < 2) return [];
  const found = icons.flatMap(([name, section, turkish, english], order): Scored[] => {
    const own = keyOf(name);
    const known = flat(`${turkish},${english}`);
    const places = words.map((word) => placeOf(word, known));
    const score = own === key ? 40 : own.startsWith(key) ? 19 : places.every((place) => place === 'whole') ? 18 : places.every((place) => place === 'whole' || place === 'start') ? 9 : 0;
    return score ? [{ title: [name], slug: `${iconPage}#${section}`, line: turkish, tone: 'calm', score: score + (isCode ? 60 : 0) - order / 1000 }] : [];
  });
  return isCode ? found : found.sort((a, b) => b.score - a.score).slice(0, fewIcons);
}

// ─── Arama ─────────────────────────────────────────────────────────

/** Boş aramada okumaya başlanacak yerler. */
const starters = ['baslangic/kurulum/', 'baslangic/ilk-ekran/', 'temeller/ilkeler/', 'temeller/renk/', 'bilesenler/', 'metin/yasak-sozler/'];

export function search(index: Index, query: string, limit = 12): Hit[] {
  const { rows, icons } = index;
  const asked = flat(query);
  const small = (text: string) => text.toLocaleLowerCase('tr').replaceAll('ı', 'i');
  const typed = small(query);
  const words = wordsIn(query);
  /** Türkçe harfle yazılan söz başlıkta da öyle durmalı: `şık` arayan `Sık sorulanlar`ı istemez. */
  const exact = (word: string, found: string) => {
    const raw = typed.slice(asked.indexOf(word), asked.indexOf(word) + word.length);
    return raw === word || small(found) === raw;
  };
  if (words.length === 0) return starters.flatMap((slug) => rows.filter((row) => row[1] === slug)).map(([title, slug, line, , tone]) => ({ title: [title], slug, line, tone }));
  const tints = paints(index, query);
  // Adıyla sorulan renkte, sözü ortasında ya da açıklamasında taşıyan token (`delay.memory`, “sarı zeminin yazısı”) cevap değildir.
  const found: Scored[] = [...tints, ...tokenHits(index, query).filter(({ slug, score }) => !tints.length || (score > 17 && tints.every((tint) => tint.slug !== slug))), ...iconHits(icons, query)];
  for (const [title, slug, description, group, tone, sections, keywords] of rows) {
    const name = flat(title);
    const joined = name.replaceAll(' ', '');
    const about = flat(description);
    const known = flat(keywords);
    let score = 0;
    let missed = false;
    for (const word of words) {
      const place = name.indexOf(word);
      const at = place >= 0 && exact(word, title.slice(place, place + word.length)) ? place : -1;
      // Harfi tutmayan başlık (`Sık`) kısaltılmış hâliyle de aranmaz.
      const near = place < 0;
      if (at === 0 && name === word || at !== -1 && joined === word) score += 100;
      else if (at === 0) score += 60;
      else if (at > 0) score += /[^a-z0-9]/.test(name[at - 1]!) || /[A-Z]/.test(title[at]!) ? 45 : 25;
      else if (near && joined.includes(word)) score += 30;
      else if (near && thin(joined) === thin(word)) score += 90;
      else if (near && thin(joined).includes(thin(word))) score += 28;
      // Eş adlar önemine göre dizilidir: kendi listesinde önce yazılan bir parça öndedir.
      else if (known.includes(word)) score += keywordScore[placeOf(word, known)!] - (known.indexOf(word) - known.lastIndexOf(',', known.indexOf(word))) / 30;
      else if (flat(group).includes(word)) score += 8;
      else if (about.includes(word)) score += 10;
      else missed = true;
    }
    // Renk sayfası, adı sorulan rengin hemen altındadır.
    if (tints.length && slug === colorPage) [score, missed] = [Math.max(score, 26.4), false];
    const at = name.indexOf(words[0]!);
    const marked = at < 0 ? [title] : [title.slice(0, at), title.slice(at, at + words[0]!.length), title.slice(at + words[0]!.length)];
    if (!missed) found.push({ title: marked, slug, line: description, tone, score: score - title.length / 10 });
    for (const [id, section] of sections) {
      const head = flat(section);
      const places = words.map((word) => placeOf(word, head));
      if (places.every((place) => place !== undefined)) found.push({ title: [section], slug: `${slug}#${id}`, line: title, tone, score: Math.min(...places.map((place) => sectionScore[place])) - section.length / 10 });
    }
  }
  return found.sort((a, b) => b.score - a.score).slice(0, limit);
}

/** Bileşen duvarında kalacaklar: adı, eş adı ya da cümlesi tutanlar. Tutan yoksa `near` en yakın adları söyler. */
export function componentsFor(index: Index, query: string): { ids: string[]; near: boolean } {
  const idOf = ({ slug }: Hit) => /^bilesenler\/(?!grup-)([\w-]+)\/$/.exec(slug)?.[1] ?? [];
  const found = search(index, query, Infinity).flatMap(idOf);
  return { ids: found.length ? found : nearest(index, query, Infinity).flatMap(idOf).slice(0, 4), near: found.length === 0 };
}

// ─── Boş sonuç ─────────────────────────────────────────────────────

/** Eksik, fazla, yanlış ya da yer değiştirmiş her harf bir adımdır. */
function steps(a: string, b: string): number {
  const table = [Array.from({ length: b.length + 1 }, (_, at) => at)];
  for (let i = 1; i <= a.length; i++) {
    const row = (table[i] = [i]);
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(table[i - 1]![j]! + 1, row[j - 1]! + 1, table[i - 1]![j - 1]! + Number(a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j]!, table[i - 2]![j - 2]! + 1);
    }
  }
  return table[a.length]![b.length]!;
}
/** 1 aynı söz, 0 hiç benzemeyen. */
const likeness = (a: string, b: string) => 1 - steps(a, b) / Math.max(a.length, b.length);
/** Bundan az benzeyen söz önerilmez: ilgisiz öneri boş sonuçtan iyi değildir. */
const alike = 0.6;

/** Arama boş dönünce en yakın adlar: yazım yanlışında benzeyen söz, renk kodunda en yakın renk. */
export function nearest({ rows, tokens, colors }: Index, query: string, limit = 3): Hit[] {
  const color = colorOf(query);
  const [key, words] = [keyOf(query), wordsIn(query)];
  // Markada olmayan renk yazım yanlışı değildir: `turuncu` arayana harfi benzeyen sözler değil, markanın renkleri gösterilir.
  if (words.some((word) => wheel.some(([, names]) => names.split(' ').includes(word)))) return rows.filter(([, slug]) => slug === colorPage).map(([title, slug, line, , tone]) => ({ title: [title], slug, line, tone }));
  const named = tokens.map((token): Scored => ({ ...tokenHit(token, colors), score: color ? -Math.min(...(token[1].match(/#[0-9a-f]{6}/g) ?? []).map((shade) => apart(color, shade))) : likeness(key, keyOf(token[0])) }));
  const found = color
    ? named.filter(({ score }) => Number.isFinite(score))
    : [
        ...rows.map(([title, slug, line, , tone, , keywords]): Scored => {
          const own = [flat(title).replaceAll(' ', ''), ...wordsIn(title)];
          const known = wordsIn(keywords);
          // Kendi adına benzeyen, eş adına benzeyenden öndedir.
          const best = words.map((word) => Math.max(...own.map((name) => likeness(word, name)), ...known.map((name) => likeness(word, name) - 0.02)));
          return { title: [title], slug, line, tone, score: best.reduce((sum, score) => sum + score, 0) / best.length };
        }),
        ...named,
      ].filter(({ score }) => score >= alike);
  return found.sort((a, b) => b.score - a.score).slice(0, limit);
}
