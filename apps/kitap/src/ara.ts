// Arama: başlık, bölüm ve açıklama içinde. Türkçe harflere ve büyük küçük harfe bakmaz.

/** ad, yol, açıklama, grup, ton, bölümler [çapa, ad], anahtar kelimeler */
export type Row = [string, string, string, string, string, [string, string][], string];
export interface Hit {
  /** Tek sıradaki parçalar eşleşendir. */
  title: string[];
  slug: string;
  line: string;
  tone: string;
}

/** `İlke` ve `ilke`, `Işık` ve `isik` aynıdır. Harf sayısı değişmez: eşleşen yer işaretlenebilir. */
export const flat = (text: string) => text.replace(/[İIı]/g, 'i').toLowerCase().replace(/[çğöşüâîû]/g, (letter) => 'cgosuaiu'['çğöşüâîû'.indexOf(letter)]!);

/** Çift harf teke iner: `buton` yazan da Button'ı bulur. */
const thin = (text: string) => text.replace(/(.)\1/g, '$1');

/** Söz metnin neresinde: `whole` başlı başına bir kelime, `start` bir kelimenin başı, `middle` ortası. `şık` arayan önce "şık"ı görür, sonra "birleşik"i. */
function placeOf(word: string, text: string): 'whole' | 'start' | 'middle' | undefined {
  const words = text.split(/[^a-z0-9#-]+/);
  if (words.includes(word)) return 'whole';
  if (words.some((other) => other.startsWith(word))) return 'start';
  return text.includes(word) ? 'middle' : undefined;
}
const keywordScore = { whole: 26, start: 20, middle: 12 } as const;
const sectionScore = { whole: 20, start: 20, middle: 12 } as const;

/** Boş aramada okumaya başlanacak yerler. */
const starters = ['baslangic/kurulum/', 'baslangic/ilk-ekran/', 'temeller/ilkeler/', 'temeller/renk/', 'bilesenler/', 'metin/yasak-sozler/'];

export function search(rows: Row[], query: string, limit = 12): Hit[] {
  const asked = flat(query);
  const small = (text: string) => text.toLocaleLowerCase('tr').replaceAll('ı', 'i');
  const typed = small(query);
  const words = [...asked.matchAll(/[a-z0-9#-]+/g)].map((match) => match[0]);
  /** Türkçe harfle yazılan söz başlıkta da öyle durmalı: `şık` arayan `Sık sorulanlar`ı istemez. */
  const exact = (word: string, found: string) => {
    const raw = typed.slice(asked.indexOf(word), asked.indexOf(word) + word.length);
    return raw === word || small(found) === raw;
  };
  if (words.length === 0) return starters.flatMap((slug) => rows.filter((row) => row[1] === slug)).map(([title, slug, line, , tone]) => ({ title: [title], slug, line, tone }));
  const found: (Hit & { score: number })[] = [];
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
      else if (known.includes(word)) score += keywordScore[placeOf(word, known)!];
      else if (flat(group).includes(word)) score += 8;
      else if (about.includes(word)) score += 10;
      else missed = true;
    }
    const at = name.indexOf(words[0]!);
    const marked = at < 0 ? [title] : [title.slice(0, at), title.slice(at, at + words[0]!.length), title.slice(at + words[0]!.length)];
    if (!missed) found.push({ title: marked, slug, line: description, tone, score: score - title.length / 10 });
    // Bölüm başlıkları bütün bileşenlerde aynıdır; yalnızca yazılan sayfalarda aranır.
    if (!slug.startsWith('bilesenler/'))
      for (const [id, section] of sections) {
        const head = flat(section);
        const places = words.map((word) => placeOf(word, head));
        if (places.every((place) => place !== undefined)) found.push({ title: [section], slug: `${slug}#${id}`, line: title, tone, score: Math.min(...places.map((place) => sectionScore[place])) - section.length / 10 });
      }
  }
  return found.sort((a, b) => b.score - a.score).slice(0, limit);
}
