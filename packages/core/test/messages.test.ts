import * as defaultOwn from '@ds/brand/messages';
import { describe, expect, it } from 'vitest';
import matrix from '../../../docs/bilesen-matrisi.json';
import { brandIds, readBrand } from '../../brand/build/read.ts';
import { runtimeFiles } from '../../brand/build/runtime.ts';
import { feedbackKinds, feedbackWords } from '../src/components/FeedbackBar.ts';
import { messageTones } from '../src/components/shared.ts';
import { speakPhases } from '../src/components/SpeakButton.ts';
import { localeTag, type Locale } from '../src/logic/index.ts';
import { skillNames, type Skill } from '../src/names/index.ts';
import { english } from '../src/messages/en.ts';
import * as messageExports from '../src/messages/index.ts';
import { brandTexts, commonTexts, defaultLocale, enMessages, nestLocale, textsFor, ToastTexts, trMessages, type Messages, type Texts } from '../src/messages/index.ts';
import { turkish } from '../src/messages/tr.ts';
import { characterMotionNames } from '../src/names/index.ts';

const groups = Object.keys(english) as (keyof Messages)[];

/** Markanın uygulamada görünen metinleri. Ortak metin her marka için kopyalanır: `brandTexts` sonucu o nesneye bağlı saklar. */
async function textsOfBrand(id: string) {
  const brand = readBrand(id);
  const own = (await import(`data:text/javascript,${encodeURIComponent(String(runtimeFiles(brand).get('messages.js')))}`)) as Record<string, Texts['own']>;
  const all = (locale: Locale) =>
    Object.fromEntries(groups.map((group) => [group, brandTexts({ group, en: { ...english[group] }, tr: { ...turkish[group] }, own: own[group] } as Texts, locale)])) as Messages;
  return { id, brand, own, messages: { en: all('en'), tr: all('tr') } satisfies Record<Locale, Messages> };
}
const brands = await Promise.all(brandIds().map(textsOfBrand));

type FunctionKeys<Group> = { [Key in keyof Group]: Group[Key] extends string ? never : Key }[keyof Group];
/** Değişkenli her metin için denenecek değerler. Yeni metin eklenip buraya yazılmazsa derlenmez. */
type Samples = {
  [Group in keyof Messages as FunctionKeys<Messages[Group]> extends never ? never : Group]: {
    [Key in FunctionKeys<Messages[Group]>]: Messages[Group][Key] extends (...values: infer Values) => string ? Values[] : never;
  };
};

const counts: [number][] = [[1], [2], [1200]];
/** En kısa ve en uzun şehir adı. */
const city: [string][] = [['Cairo'], ['Rio de Janeiro']];
const everyEmblem = Array.from({ length: 16 }, (_, bits) => skillNames.filter((_skill, index) => bits & (1 << index)));

const samples: Samples = {
  common: { position: [[2, 5]] },
  AvatarGroup: { more: counts },
  SplitView: { back: [['Lessons']] },
  Chip: { remove: [['Lisbon']] },
  FoldCard: { changeLabel: [['Class 4B']] },
  TextField: { charactersLeft: [[0], [1], [12]] },
  SearchField: { results: [[0], ...counts] },
  NumberInput: { decrease: [['Minutes']], increase: [['Minutes']], between: [['5', '60']], atLeast: [['5']], atMost: [['60']] },
  RangeSlider: { value: [['5', '60']] },
  Combobox: { results: counts },
  DatePicker: { tooEarly: [['12/23/2026']], tooLate: [['12/23/2026']] },
  TimePicker: { tooEarly: [['18:30']], tooLate: [['18:30']] },
  FileUpload: {
    types: [[['PDF', 'CSV']]],
    maxSize: [['10 MB']],
    refusedType: [['notes.txt', ['PDF', 'CSV', 'XLSX']]],
    refusedSize: [['report.pdf', '10 MB']],
    refusedEmpty: [['report.pdf']],
    refusedCount: counts,
    loading: [['report.pdf'], ['report.pdf', '60%']],
    done: [['report.pdf']],
    stoppedFile: [['report.pdf']],
    retry: [['report.pdf']],
    remove: [['report.pdf']],
  },
  PinInput: { digits: [[6]], letters: [[6]], filled: [[2, 6]] },
  TagInput: { added: [[['cat', 'dog']]], removed: [[['cat']]], duplicate: [[['cat']]], full: counts, remove: [['cat']] },
  Breadcrumbs: { backTo: [['Reports']] },
  Pagination: { label: [['Reports']], page: [[3]], current: [[3, 12]], short: [[3, 12]] },
  Stepper: { position: [[2, 4]] },
  Carousel: { go: [['Lisbon']], position: [[2, 5]], short: [[2, 9]] },
  ProgressBar: { value: [['6', '10']], short: [['6', '10']] },
  Table: { select: [['Class 4A']], selected: counts, sortBy: [['Date']], ascending: [['Date']], descending: [['Date']] },
  AudioPlayer: { time: [['0:12', '1:05']], backward: [[10]], forward: [[10]], rate: [[0.75], [1]] },
  VideoPlayer: { time: [['0:12', '1:05']], backward: [[10]], forward: [[10]] },
  QuestionHeader: { position: [[3, 10]] },
  ProcessFrames: { step: [[2]], place: [[2, 4]], moved: [['The seed', 2, 4]], earlier: [['The seed']], later: [['The seed']], result: [[2, 4], [4, 4]] },
  LessonProgress: { value: [[6, 10]], short: [[6, 10]] },
  AudioButton: { playText: [['ice cream']], slowText: [['ice cream']] },
  ErrorSummary: { title: counts },
  MultiSelect: { more: [['Reading', 1], ['Reading', 12]], selected: counts, full: counts },
  FilterBar: { open: [[0], ...counts], chosen: [['Skill', 'Reading']], more: [['Reading', 2]] },
  DateRangePicker: { value: [['Dec 1', 'Dec 23, 2026']], days: counts },
  CoachMark: { position: [[2, 3]] },
  Timestamp: { minutes: counts, at: [['Yesterday', '17:40']] },
  SoundSettings: { tryChannel: [['Music']] },
  SpeakButton: { start: [['I like cats.']] },
  MemoryTile: { position: [[3, 8]], hidden: [['Card 3 of 8']], flipped: [['ice cream', 'Card 3 of 8']], matched: [['ice cream']] },
  MatchPair: { selected: [['ice cream']], matched: [['ice cream']] },
  LetterTile: { letter: [['q']], position: [[2, 5]] },
  SpellRow: { takeBackLetter: [['q']], time: [['1:05']] },
  HiddenObject: { find: [['umbrella']], found: [['umbrella']], hint: [['umbrella']], remaining: [[1], [3]] },
  SkillProgress: { summary: everyEmblem.flatMap((done): [Skill[], string?][] => [[done], [done, 'Rio de Janeiro']]) },
  TaskStars: { stars: [[1], [4]] },
  Stamp: { stamped: city, empty: city, pressed: city },
  PassportPage: { count: counts },
  StampPress: { stamp: city, done: city },
  JourneyMap: { done: city, current: city, next: city, ahead: city, arrived: city },
  VisitedDays: { total: [[0], ...counts], visited: [['Wednesday']], today: [['Wednesday']], todayVisited: [['Wednesday']] },
  InkCounter: { value: counts, gained: [[1, 1], [10, 1200]] },
  Celebration: { ink: counts },
  ParentGate: { question: [[14, 6]] },
};

interface Line {
  id: string;
  group: string;
  text: string;
  values: readonly unknown[];
}

/** Bir dilin bütün metinleri; değişkenli olanlar örnek değerlerle yazılır. */
function linesOf(messages: Messages, locale: Locale): Line[] {
  return Object.entries(messages).flatMap(([group, texts]) =>
    Object.entries(texts as Record<string, unknown>).flatMap(([key, text]): Line[] => {
      const id = `${locale}.${group}.${key}`;
      if (typeof text === 'string') return [{ id, group, text, values: [] }];
      const tries = (samples as Record<string, Record<string, unknown[][]> | undefined>)[group]?.[key] ?? [];
      expect(tries.length, `${id} için örnek değer yok`).toBeGreaterThan(0);
      return tries.map((values) => ({ id, group, text: (text as (...given: unknown[]) => string)(...values), values }));
    }),
  );
}

/** Yalnızca yetişkinin gördüğü bileşenler. Kalanların hepsine çocuk sınırı uygulanır. */
const adultOnly = new Set(matrix.components.filter((item) => !item.audience.includes('child')).map((item) => item.name));
const sentences = (text: string) => text.split(/(?<=[.!?…])\s+/);
const words = (text: string) => text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

describe.each(brands)('$id: iki dil', ({ brand, messages }) => {
  const en = linesOf(messages.en, 'en');
  const tr = linesOf(messages.tr, 'tr');

  it('aynı anahtarları aynı türde taşır; marka yalnızca kendi pozlarının cümlesini ekler', () => {
    const shape = (texts: Messages) => Object.entries(texts).flatMap(([group, words]) => Object.entries(words).map(([key, text]) => `${group}.${key}:${typeof text}`)).sort();
    const all = shape({ ...english, CharacterStage: { ...Object.fromEntries(Object.keys(brand.character?.poses ?? {}).map((name) => [name, ''])), ...english.CharacterStage } });
    expect(shape(messages.en)).toEqual(all);
    expect(shape(messages.tr)).toEqual(all);
  });

  it('Türkçede İngilizce söz kalmaz', () => {
    // Ad, işaret ya da yalnızca verilen değerlerden kurulan metinler.
    const alike = new Set(['Logo.alt', 'Pagination.short', 'ProgressBar.short', 'Carousel.short', 'LessonProgress.short', 'AudioPlayer.rate', 'MemoryTile.flipped', 'FilterBar.chosen', 'Timestamp.at']);
    const words = new Map(en.map((line) => [`${line.id.slice(3)}|${JSON.stringify(line.values)}`, line.text]));
    const same = tr.filter((line) => !alike.has(line.id.slice(3)) && words.get(`${line.id.slice(3)}|${JSON.stringify(line.values)}`) === line.text);
    expect(same.map((line) => line.id)).toEqual([]);
  });

  it('Türkçede değişen ada ek getirilmez', () => {
    const suffixed = tr.filter((line) => line.values.some((value) => typeof value === 'string' && /\p{L}$/u.test(value) && new RegExp(`(?<!\\p{L})${value}['’\\p{L}]`, 'u').test(line.text)));
    expect(suffixed.map((line) => line.text)).toEqual([]);
  });
});

it('öbek adları bileşen adlarıdır', () => {
  const extra = ['common', 'Logo', 'NumberPad', 'TaskStars'];
  const known = new Set([...matrix.components.map((item) => item.name), ...extra]);
  expect(groups.filter((group) => !known.has(group))).toEqual([]);
});

describe.each(brands)('$id: metin kuralları', ({ brand, messages }) => {
  const lines = [...linesOf(messages.en, 'en'), ...linesOf(messages.tr, 'tr')];
  const failing = (test: (line: Line) => boolean) => lines.filter(test).map((line) => `${line.id}: ${line.text}`);

  it('hiçbir metin boş değildir', () => {
    expect(failing((line) => line.text.trim() === '' || line.text !== line.text.trim() || /\s{2}|undefined|NaN/.test(line.text))).toEqual([]);
  });

  it('cümle çocukta 8, ebeveynde 18 kelimeyi geçmez', () => {
    expect(failing((line) => sentences(line.text).some((sentence) => words(sentence) > (adultOnly.has(line.group) ? 18 : 8)))).toEqual([]);
  });

  it('çocukta en fazla bir ünlem vardır, yetişkinde hiç yoktur', () => {
    expect(failing((line) => (line.text.match(/!/g)?.length ?? 0) > (adultOnly.has(line.group) ? 0 : 1))).toEqual([]);
  });

  it('yasak kelime geçmez', () => {
    const banned = [
      ...['wrong', 'incorrect', 'mistake', 'lost', 'lose', 'fail', 'failed', 'failure', 'hurry', 'last chance', 'miss you', 'misses you', 'are you sure', 'try harder'],
      ...['genius', 'perfect', 'champion', 'best', 'guarantee', 'beat', 'nothing here', 'no data', 'incomplete', 'missing', 'one more', 'error', 'invalid', 'locked'],
      ...['streak', 'lives', 'hearts', 'score', 'rank', 'free'],
      ...['yanlış', 'hata', 'hatalı', 'kaybettin', 'kaybettiniz', 'başarısız', 'geçersiz', 'acele', 'eksik', 'emin misin', 'bir tane daha', 'son şans', 'kilitli'],
      ...['mükemmel', 'dahi', 'dahisin', 'şampiyon', 'en iyi', 'garanti', 'üzgünüz', 'maalesef', 'seri', 'sıralaman', 'puan'],
      // Yalnızca bu markada çocuğa söylenmeyen sözler
      ...Object.keys(brand.language.child ?? {}),
    ];
    const pattern = new RegExp(`(?<![\\p{L}])(?:${banned.join('|')})(?![\\p{L}])|#1`, 'iu');
    expect(failing((line) => pattern.test(line.text))).toEqual([]);
  });

  it('markanın ve karakterinin adı hep aynı biçimde yazılır', () => {
    const names = [brand.json.name, brand.character?.name ?? ''].filter(Boolean).sort((a, b) => b.length - a.length);
    // Bitişik adın ayrı yazılışı da yakalanır: "AbCd" için "ab cd".
    const spelled = new RegExp(`(?<!\\p{L})(?:${names.map((name) => name.replace(/\s+|(?<=\p{Ll})(?=\p{Lu})/gu, '\\s?')).join('|')})`, 'giu');
    expect(failing((line) => (line.text.match(spelled) ?? []).some((name) => !names.includes(name)))).toEqual([]);
    const { wrong } = brand.language.spelling ?? {};
    if (wrong) expect(failing((line) => new RegExp(wrong).test(line.text))).toEqual([]);
  });

  it('ekranda "karakter" denmez: maskotun adı yazılır, maskotu olmayan marka ondan söz etmez', () => {
    // Duruş cümleleri aşağıda denetlenir. "12 karakter kaldı" harf sayar.
    expect(failing((line) => line.group !== 'CharacterStage' && /\bthe character\b|(?<!\d )\bkarakter/i.test(line.text))).toEqual([]);
  });

  it('kesme ve tırnak tipografiktir, emoji yoktur', () => {
    expect(failing((line) => /['"]|\.\.\.|\p{Extended_Pictographic}/u.test(line.text))).toEqual([]);
  });

  it('çocuğa yüzde söylenmez', () => {
    expect(failing((line) => !adultOnly.has(line.group) && line.text.includes('%'))).toEqual([]);
  });
});

describe.each(brands)('$id: duruma bağlı metinler', ({ brand, own, messages }) => {
  it.each(['en', 'tr'] as const)('%s: her durumun bir sözü vardır', (locale) => {
    const { FeedbackBar, SpeakButton, Alert, SkillProgress } = messages[locale];
    for (const kind of feedbackKinds) {
      expect(FeedbackBar[kind]).toBeTruthy();
      expect(FeedbackBar[`${kind}-action` as const]).toBeTruthy();
    }
    for (const phase of speakPhases) expect(SpeakButton[phase]).toBeTruthy();
    for (const tone of messageTones) expect(Alert[tone]).toBeTruthy();
    for (const skill of skillNames) expect(SkillProgress[skill]).toBeTruthy();
  });

  it.each(['en', 'tr'] as const)('%s: karakterin her hareketi ve pozu onun adıyla anlatılır, karakteri olmayan marka duruş cümlesi yazmaz', (locale) => {
    const { character } = brand;
    const stage: Record<string, string> = messages[locale].CharacterStage;
    if (character) for (const name of [...characterMotionNames, ...Object.keys(character.poses)]) expect(stage[name], name).toContain(character.name);
    else expect(own.CharacterStage).toBeUndefined();
  });
});

describe('ortak metin', () => {
  it('cevap anının sözleri değişmez', () => {
    expect(english.FeedbackBar).toMatchObject({ correct: 'Yes! That’s the one.', 'not-yet': 'Not yet. Listen once more.', hint: 'Let’s look at it together.' });
  });

  it('çubuk sesi olmayan soruda dinletmez, yazdığı ipucunu ikinci kez önermez', () => {
    const say = (words: Parameters<typeof feedbackWords>[1]) => Object.values(feedbackWords(english.FeedbackBar, words));
    expect(say({ kind: 'not-yet' })).toEqual(['Not yet. Listen once more.', 'Listen']);
    expect(say({ kind: 'not-yet', hasAudio: false })).toEqual(['Not yet. Look once more.', 'Try again']);
    expect(say({ kind: 'hint' })).toEqual(['Let’s look at it together.', 'Show a hint']);
    expect(say({ kind: 'hint', message: 'It says woof.' })).toEqual(['Let’s look at it together.', 'Try again']);
    expect(say({ kind: 'correct', hasAudio: false })).toEqual(['Yes! That’s the one.', 'Next']);
    expect(say({ kind: 'hint', message: 'It says woof.', title: 'Look here.', actionLabel: 'OK' })).toEqual(['Look here.', 'OK']);
  });

  it('amblem dört beceriyi tek cümlede okur', () => {
    const { summary } = english.SkillProgress;
    expect(summary(['reading', 'listening'])).toBe('Reading and listening done, speaking and writing next.');
    expect(summary([])).toBe('Reading, listening, speaking and writing next.');
    expect(summary([...skillNames], 'London')).toBe('London. Reading, listening, speaking and writing done.');
    expect(turkish.SkillProgress.summary(['listening'], 'Londra')).toBe('Londra. Dinleme tamam, sırada okuma, konuşma ve yazma.');
    expect(turkish.SkillProgress.summary([])).toBe('Sırada okuma, dinleme, konuşma ve yazma.');
  });

  it('gelinmeyen gün sayılmaz, tekil ve çoğul doğrudur', () => {
    expect([0, 1, 23].map(english.VisitedDays.total)).toEqual(['Ready for day one.', '1 day on the road', '23 days on the road']);
    expect([0, 1, 23].map(turkish.VisitedDays.total)).toEqual(['İlk güne hazırız.', 'Yolda 1 gün', 'Yolda 23 gün']);
    expect(english.InkCounter.gained(10, 1200)).toBe('10 more ink drops. 1,200 in all.');
    expect(turkish.InkCounter.gained(10, 1200)).toBe('10 damla daha. Toplam 1.200.');
  });
});

describe('sağlayıcı', () => {
  it('sağlayıcı yoksa dil İngilizcedir', () => {
    expect(defaultLocale).toEqual({ locale: 'en', tag: 'en-US' });
    expect(textsFor(commonTexts, defaultLocale)).toBe(enMessages.common);
  });

  it('Türkçe ekranın içindeki İngilizce bölüme Türkçe söz karışmaz', () => {
    const page = nestLocale(defaultLocale, 'tr', { common: { close: 'Bitti' } });
    expect(page).toMatchObject({ locale: 'tr', tag: localeTag.tr });
    expect(textsFor(commonTexts, page)).toEqual({ ...trMessages.common, close: 'Bitti' });
    const child = nestLocale(page, 'en');
    expect(textsFor(commonTexts, child)).toBe(enMessages.common);
    expect(textsFor(commonTexts, nestLocale(child, 'tr'))).toBe(trMessages.common);
  });

  it('aynı dilde en yakın değişiklik kazanır, dıştaki kalanlar sürer', () => {
    const outer = nestLocale(defaultLocale, 'en', { common: { close: 'Done', back: 'Go back' } });
    const inner = nestLocale(outer, undefined, { common: { close: 'Bye' } });
    expect(textsFor(commonTexts, inner)).toEqual({ ...enMessages.common, close: 'Bye', back: 'Go back' });
    expect(nestLocale(outer)).toBe(outer);
  });

  it('boş bırakılan anahtar hazır metni silmez, hazır metin değişmez', () => {
    const before = { ...enMessages.common };
    const page = nestLocale(defaultLocale, 'en', { common: { close: undefined, next: 'Go on' }, Toast: undefined });
    expect(textsFor(commonTexts, page)).toEqual({ ...before, next: 'Go on' });
    expect(textsFor(ToastTexts, page)).toBe(enMessages.Toast);
    expect(enMessages.common).toEqual(before);
  });

  it('değişiklik aynı kaldıkça metin de aynı nesnedir', () => {
    const page = nestLocale(defaultLocale, 'tr', { common: { close: 'Bitti' } });
    expect(textsFor(commonTexts, page)).toBe(textsFor(commonTexts, page));
    expect(textsFor(commonTexts, nestLocale(page, 'tr'))).toBe(textsFor(commonTexts, page));
  });

  it('her öbek kendi adıyla ayrıca dışa verilir; ortak metni ve markanın sözünü taşır, bileşen ikisinin birleşimini okur', () => {
    for (const group of groups) {
      const texts = (messageExports as unknown as Record<string, Texts>)[`${group}Texts`]!;
      expect(texts, group).toStrictEqual({ group, en: english[group], tr: turkish[group], own: defaultOwn[group] });
      expect(textsFor(texts, defaultLocale), group).toBe(enMessages[group]);
      expect(textsFor(texts, nestLocale(defaultLocale, 'tr')), group).toBe(trMessages[group]);
    }
  });
});
