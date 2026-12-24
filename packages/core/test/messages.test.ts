import { describe, expect, it } from 'vitest';
import matrix from '../../../docs/bilesen-matrisi.json';
import { feedbackKinds, feedbackWords } from '../src/components/FeedbackBar.ts';
import { messageTones } from '../src/components/shared.ts';
import { speakPhases } from '../src/components/SpeakButton.ts';
import { localeTag, pawSkills, type Locale, type PawSkill } from '../src/logic/index.ts';
import * as messageExports from '../src/messages/index.ts';
import { commonTexts, defaultLocale, enMessages, nestLocale, textsFor, ToastTexts, trMessages, type Messages } from '../src/messages/index.ts';
import { tofyMotionNames } from '../src/names/index.ts';

const builtInMessages: Readonly<Record<Locale, Messages>> = { en: enMessages, tr: trMessages };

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
const everyPaw = Array.from({ length: 16 }, (_, bits) => pawSkills.filter((_skill, index) => bits & (1 << index)));

const samples: Samples = {
  common: { position: [[2, 5]] },
  AvatarGroup: { more: counts },
  SplitView: { back: [['Lessons']] },
  Chip: { remove: [['Lisbon']] },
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
    stopped: [['report.pdf']],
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
  SpeakButton: { start: [['I like cats.']] },
  MemoryTile: { position: [[3, 8]], hidden: [['Card 3 of 8']], flipped: [['ice cream', 'Card 3 of 8']], matched: [['ice cream']] },
  MatchPair: { selected: [['ice cream']], matched: [['ice cream']] },
  LetterTile: { letter: [['q']], position: [[2, 5]] },
  SpellRow: { takeBackLetter: [['q']], time: [['1:05']] },
  HiddenObject: { find: [['umbrella']], found: [['umbrella']], hint: [['umbrella']], remaining: [[1], [3]] },
  PawProgress: { summary: everyPaw.flatMap((done): [PawSkill[], string?][] => [[done], [done, 'Rio de Janeiro']]) },
  TaskStars: { stars: [[1], [4]] },
  Stamp: { stamped: city, empty: city, pressed: city },
  PassportPage: { count: counts },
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
function linesOf(locale: Locale): Line[] {
  return Object.entries(builtInMessages[locale]).flatMap(([group, texts]) =>
    Object.entries(texts as Record<string, unknown>).flatMap(([key, text]): Line[] => {
      const id = `${locale}.${group}.${key}`;
      if (typeof text === 'string') return [{ id, group, text, values: [] }];
      const tries = (samples as Record<string, Record<string, unknown[][]> | undefined>)[group]?.[key] ?? [];
      expect(tries.length, `${id} için örnek değer yok`).toBeGreaterThan(0);
      return tries.map((values) => ({ id, group, text: (text as (...given: unknown[]) => string)(...values), values }));
    }),
  );
}

const lines = [...linesOf('en'), ...linesOf('tr')];
/** Yalnızca yetişkinin gördüğü bileşenler. Kalanların hepsine çocuk sınırı uygulanır. */
const adultOnly = new Set(matrix.components.filter((item) => !item.audience.includes('child')).map((item) => item.name));
const sentences = (text: string) => text.split(/(?<=[.!?…])\s+/);
const words = (text: string) => text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
const failing = (test: (line: Line) => boolean) => lines.filter(test).map((line) => `${line.id}: ${line.text}`);

describe('iki dil', () => {
  it('aynı anahtarları aynı türde taşır', () => {
    const shape = (messages: Messages) => Object.entries(messages).flatMap(([group, texts]) => Object.entries(texts).map(([key, text]) => `${group}.${key}:${typeof text}`));
    expect(shape(trMessages).sort()).toEqual(shape(enMessages).sort());
  });

  it('Türkçede İngilizce söz kalmaz', () => {
    // Ad, işaret ya da yalnızca verilen değerlerden kurulan metinler.
    const shared = new Set(['Logo.alt', 'Pagination.short', 'ProgressBar.short', 'Carousel.short', 'LessonProgress.short', 'AudioPlayer.rate', 'MemoryTile.flipped']);
    const english = new Map(linesOf('en').map((line) => [`${line.id.slice(3)}|${JSON.stringify(line.values)}`, line.text]));
    const same = linesOf('tr').filter((line) => !shared.has(line.id.slice(3)) && english.get(`${line.id.slice(3)}|${JSON.stringify(line.values)}`) === line.text);
    expect(same.map((line) => line.id)).toEqual([]);
  });

  it('Türkçede değişen ada ek getirilmez', () => {
    const suffixed = linesOf('tr').filter((line) => line.values.some((value) => typeof value === 'string' && /\p{L}$/u.test(value) && new RegExp(`(?<!\\p{L})${value}['’\\p{L}]`, 'u').test(line.text)));
    expect(suffixed.map((line) => line.text)).toEqual([]);
  });

  it('öbek adları bileşen adlarıdır', () => {
    const extra = ['common', 'Logo', 'NumberPad', 'TaskStars'];
    const known = new Set([...matrix.components.map((item) => item.name), ...extra]);
    expect(Object.keys(enMessages).filter((group) => !known.has(group))).toEqual([]);
  });
});

describe('metin kuralları', () => {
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
      ...['streak', 'lives', 'hearts', 'score', 'rank', 'free', 'toefl'],
      ...['yanlış', 'hata', 'hatalı', 'kaybettin', 'kaybettiniz', 'başarısız', 'geçersiz', 'acele', 'eksik', 'emin misin', 'bir tane daha', 'son şans', 'kilitli'],
      ...['mükemmel', 'dahi', 'dahisin', 'şampiyon', 'en iyi', 'garanti', 'üzgünüz', 'maalesef', 'seri', 'sıralaman', 'puan'],
    ];
    const pattern = new RegExp(`(?<![\\p{L}])(?:${banned.join('|')})(?![\\p{L}])|#1`, 'iu');
    expect(failing((line) => pattern.test(line.text))).toEqual([]);
  });

  it('yalnızca TofyGo ve Tofy diye yazılır', () => {
    expect(failing((line) => (line.text.match(/tofy\s?go|tofy/giu) ?? []).some((name) => name !== 'TofyGo' && name !== 'Tofy'))).toEqual([]);
  });

  it('kesme ve tırnak tipografiktir, emoji yoktur', () => {
    expect(failing((line) => /['"]|\.\.\.|\p{Extended_Pictographic}/u.test(line.text))).toEqual([]);
  });

  it('çocuğa yüzde söylenmez', () => {
    expect(failing((line) => !adultOnly.has(line.group) && line.text.includes('%'))).toEqual([]);
  });
});

describe('duruma bağlı metinler', () => {
  it.each(Object.entries(builtInMessages))('%s: her durumun bir sözü vardır', (_locale, messages) => {
    for (const kind of feedbackKinds) {
      expect(messages.FeedbackBar[kind]).toBeTruthy();
      expect(messages.FeedbackBar[`${kind}-action` as const]).toBeTruthy();
    }
    for (const phase of speakPhases) expect(messages.SpeakButton[phase]).toBeTruthy();
    for (const tone of messageTones) expect(messages.Alert[tone]).toBeTruthy();
    for (const motion of tofyMotionNames) expect(messages.TofyStage[motion]).toContain('Tofy');
    for (const skill of pawSkills) expect(messages.PawProgress[skill]).toBeTruthy();
  });

  it('cevap anının sözleri markanındır', () => {
    expect(enMessages.FeedbackBar).toMatchObject({ correct: 'Yes! That’s the one.', 'not-yet': 'Not yet. Listen once more.', hint: 'Let’s look at it together.' });
  });

  it('çubuk sesi olmayan soruda dinletmez, yazdığı ipucunu ikinci kez önermez', () => {
    const say = (words: Parameters<typeof feedbackWords>[1]) => Object.values(feedbackWords(enMessages.FeedbackBar, words));
    expect(say({ kind: 'not-yet' })).toEqual(['Not yet. Listen once more.', 'Listen']);
    expect(say({ kind: 'not-yet', hasAudio: false })).toEqual(['Not yet. Look once more.', 'Try again']);
    expect(say({ kind: 'hint' })).toEqual(['Let’s look at it together.', 'Show a hint']);
    expect(say({ kind: 'hint', message: 'It says woof.' })).toEqual(['Let’s look at it together.', 'Try again']);
    expect(say({ kind: 'correct', hasAudio: false })).toEqual(['Yes! That’s the one.', 'Next']);
    expect(say({ kind: 'hint', message: 'It says woof.', title: 'Look here.', actionLabel: 'OK' })).toEqual(['Look here.', 'OK']);
  });

  it('pati dört beceriyi tek cümlede okur', () => {
    const { summary } = enMessages.PawProgress;
    expect(summary(['reading', 'listening'])).toBe('Reading and listening done, speaking and writing next.');
    expect(summary([])).toBe('Reading, listening, speaking and writing next.');
    expect(summary([...pawSkills], 'London')).toBe('London. Reading, listening, speaking and writing done.');
    expect(trMessages.PawProgress.summary(['listening'], 'Londra')).toBe('Londra. Dinleme tamam, sırada okuma, konuşma ve yazma.');
    expect(trMessages.PawProgress.summary([])).toBe('Sırada okuma, dinleme, konuşma ve yazma.');
  });

  it('gelinmeyen gün sayılmaz, tekil ve çoğul doğrudur', () => {
    expect([0, 1, 23].map(enMessages.VisitedDays.total)).toEqual(['Ready for day one.', '1 day on the road', '23 days on the road']);
    expect([0, 1, 23].map(trMessages.VisitedDays.total)).toEqual(['İlk güne hazırız.', 'Yolda 1 gün', 'Yolda 23 gün']);
    expect(enMessages.InkCounter.gained(10, 1200)).toBe('10 more ink drops. 1,200 in all.');
    expect(trMessages.InkCounter.gained(10, 1200)).toBe('10 damla daha. Toplam 1.200.');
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
    expect(textsFor(commonTexts, page)).toMatchObject({ close: 'Bitti', back: 'Geri' });
    const child = nestLocale(page, 'en');
    expect(textsFor(commonTexts, child)).toBe(enMessages.common);
    expect(textsFor(commonTexts, nestLocale(child, 'tr'))).toBe(trMessages.common);
  });

  it('aynı dilde en yakın değişiklik kazanır, dıştaki kalanlar sürer', () => {
    const outer = nestLocale(defaultLocale, 'en', { common: { close: 'Done', back: 'Go back' } });
    const inner = nestLocale(outer, undefined, { common: { close: 'Bye' } });
    expect(textsFor(commonTexts, inner)).toMatchObject({ close: 'Bye', back: 'Go back', next: 'Next' });
    expect(nestLocale(outer)).toBe(outer);
  });

  it('boş bırakılan anahtar hazır metni silmez, hazır metin değişmez', () => {
    const page = nestLocale(defaultLocale, 'en', { common: { close: undefined, next: 'Go on' }, Toast: undefined });
    expect(textsFor(commonTexts, page)).toMatchObject({ close: 'Close', next: 'Go on' });
    expect(textsFor(ToastTexts, page)).toBe(enMessages.Toast);
    expect(enMessages.common.next).toBe('Next');
  });

  it('değişiklik aynı kaldıkça metin de aynı nesnedir', () => {
    const page = nestLocale(defaultLocale, 'tr', { common: { close: 'Bitti' } });
    expect(textsFor(commonTexts, page)).toBe(textsFor(commonTexts, page));
    expect(textsFor(commonTexts, nestLocale(page, 'tr'))).toBe(textsFor(commonTexts, page));
  });

  it('her öbek kendi adıyla ayrıca dışa verilir', () => {
    for (const group of Object.keys(enMessages) as (keyof Messages)[]) {
      expect((messageExports as Record<string, unknown>)[`${group}Texts`], group).toEqual({ group, en: enMessages[group], tr: trMessages[group] });
    }
  });
});
