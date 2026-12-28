import type { PageFace } from '../components/PagePreview.ts';

/** A4, milimetre. Kâğıttaki her ölçü bununla yazılır: küçük resim de büyüğü de aynı kâğıttır. `edge` basılmayan kenar. */
export const sheet = { width: 210, height: 297, edge: 10 } as const;
const { width, height, edge } = sheet;
const inner = { width: width - 2 * edge, height: height - 2 * edge } as const;

type Face<Kind extends PageFace['kind']> = Extract<PageFace, { kind: Kind }>;

/** Bir kâğıttan çıkan kart. Kâğıt iki sütuna ve üç sıraya kesilir. */
const cut = { columns: 2, rows: 3 } as const;
export const cardsOnSheet = cut.columns * cut.rows;

/** İlk yüzde görünen kartlar. Az kelimede boş yer kart olarak kalır: kâğıt yine altıya kesilir. */
export const firstCards = (face: Face<'cards'>) => Array.from({ length: cardsOnSheet }, (_, index) => face.cards[index]);

/** Bu kadar kart kaç kâğıt tutar? */
export const sheetsFor = (cards: number): number => Math.max(1, Math.ceil(cards / cardsOnSheet));

/** Harfin eni, boyunun bu kadarı. Kalın yazıya göre, biraz payla. */
const LETTER = 0.68;
/** Kâğıttaki kelimenin boyu, milimetre. Resmin altında küçük, resimsiz kartta büyüktür. Uzun kelime yerine sığacak kadar küçülür, bölünmez. */
export const wordOnSheet = (text: string, most: number, room: number): number => Math.min(most, room / (Math.max(1, ...text.split(/\s+/).map((word) => word.length)) * LETTER));
export const cardWord = (text: string, hasPicture: boolean): number => wordOnSheet(text, hasPicture ? 16 : 20, inner.width / cut.columns - 2 * 8);

/** Harf yazma satırı. `tall`: iki çizginin arası, büyük harf onu doldurur. `size`: yazının boyu. */
export const writingLine = { count: 5, tall: 30, size: 42 } as const;
const pitch = inner.height / writingLine.count;
export const lineTop = (index: number): number => edge + pitch * index + (pitch - writingLine.tall) / 2;
export const firstLines = (face: Face<'lines'>) => face.letters.slice(0, writingLine.count);

/** Boş damga yerleri: ikişerden iki sıra. Her birinin altında, şehrin adının yazılacağı çizgi. */
const round = { radius: 36, top: 46, pitch: 122, line: 20 } as const;
const rounds = [0, 1, 2, 3].map((place) => ({ x: edge + (inner.width / 4) * (1 + 2 * (place % 2)), y: round.top + round.radius + round.pitch * Math.floor(place / 2) }));

const across = (y: number, from: number = edge, to: number = width - edge) => `M${from} ${y}H${to}`;
const down = (x: number) => `M${x} ${edge}V${height - edge}`;
const each = <Item>(count: number, draw: (index: number) => Item) => Array.from({ length: count }, (_, index) => draw(index));

/** Kâğıdın çizgileri, milimetreyle. `cut`: kesik çizgi, makasın ya da kalemin izi. `line`: üstüne yazılacak çizgi. */
export function sheetRules(kind: PageFace['kind']): { cut: string; line: string } {
  if (kind === 'cards')
    return {
      cut: [...each(cut.rows + 1, (row) => across(edge + (inner.height / cut.rows) * row)), ...each(cut.columns + 1, (column) => down(edge + (inner.width / cut.columns) * column))].join(''),
      line: '',
    };
  if (kind === 'lines')
    return {
      cut: each(writingLine.count, (index) => across(lineTop(index) + writingLine.tall / 2)).join(''),
      line: each(writingLine.count, (index) => across(lineTop(index)) + across(lineTop(index) + writingLine.tall)).join(''),
    };
  const { radius } = round;
  return {
    cut: rounds.map(({ x, y }) => `M${x - radius} ${y}a${radius} ${radius} 0 1 1 ${2 * radius} 0a${radius} ${radius} 0 1 1 ${-2 * radius} 0`).join(''),
    line: rounds.map(({ x, y }) => across(y + radius + round.line, x - radius, x + radius)).join(''),
  };
}
