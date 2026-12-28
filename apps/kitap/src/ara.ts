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

// ─── Token ─────────────────────────────────────────────────────────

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
function tokenHits(tokens: TokenRow[], query: string): Scored[] {
  const [key, color, typed] = [keyOf(query), colorOf(query), flat(query).trim()];
  if (key.length < 2) return [];
  const isCode = /[#.]|--/.test(query);
  /** `24` arayan 24 px'i ister, içinde 24 geçen renk kodunu değil. */
  const aloud = (text: string) => typed.split(/\s+/).every((word) => (/^\d/.test(word) ? placeOf(word, text) === 'whole' : text.includes(word)));
  const found = tokens.flatMap(([name, value, use], order): Scored[] => {
    const own = keyOf(name);
    const at = own.indexOf(key);
    const shade = color ? value.indexOf(color) : -1;
    // Açık temadaki renk koyudakinden, ana rengin kendisi onu ödünç alan yüzeyden, `fill.primary` da `text.on-primary`den önce gelir.
    const score = shade >= 0 ? (shade < 8 ? 70 : 60) + Number(name.startsWith('fill.primary.')) : own === key ? 95 : at === 0 ? (isCode ? 60 : 18) : at > 0 ? (isCode ? 40 : 11) + Number(name.split('.').some((part) => keyOf(part) === key)) : aloud(flat(`${value} ${use}`)) ? 5 : 0;
    const mark = name.indexOf(typed);
    return score ? [{ title: mark < 0 ? [name] : [name.slice(0, mark), typed, name.slice(mark + typed.length)], slug: `${tokenPage}#${name}`, line: `${value}. ${use}`, tone: 'calm', score: score - order / 1000 }] : [];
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

export function search({ rows, tokens, icons }: Index, query: string, limit = 12): Hit[] {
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
  const found: Scored[] = [...tokenHits(tokens, query), ...iconHits(icons, query)];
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
const channels = (hex: string) => [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
const apart = (a: string, b: string) => Math.hypot(...channels(a).map((value, at) => value - channels(b)[at]!));

/** Arama boş dönünce en yakın adlar: yazım yanlışında benzeyen söz, renk kodunda en yakın renk. */
export function nearest({ rows, tokens }: Index, query: string, limit = 3): Hit[] {
  const color = colorOf(query);
  const [key, words] = [keyOf(query), wordsIn(query)];
  const named = tokens.map(([name, value, use]): Scored => ({ title: [name], slug: `${tokenPage}#${name}`, line: `${value}. ${use}`, tone: 'calm', score: color ? -Math.min(...(value.match(/#[0-9a-f]{6}/g) ?? []).map((shade) => apart(color, shade))) : likeness(key, keyOf(name)) }));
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
