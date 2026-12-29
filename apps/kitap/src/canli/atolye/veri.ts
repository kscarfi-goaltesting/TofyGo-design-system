// Kartların verisi: renk zinciri, bileşenlerin bağları, ikonlar ve markalar. Hepsi koddan ve üretilen dosyalardan okunur.
import { existsSync, readFileSync } from 'node:fs';
import { brandIds, defaultBrand, readBrand } from '../../../../../packages/brand/build/read.ts';
import { outputOf } from '../../../../../packages/brand/build/write.ts';
import { root } from '../../../../../scripts/lib/components.ts';
import type { Links } from '../../../../docs/src/doc/links-types.ts';

export interface Chain {
  /** `fill.primary.default` */
  token: string;
  /** Token'ı okuyan bileşenlerden kartta çizileni. */
  shown: 'Button' | 'Badge';
  /** Token'ı okuyan bileşen sayısı. */
  count: number;
}
/** Bir bileşenin karttaki komşuları: kurulduğu parçalar ve onu kullananlar, en çok ikişer. */
export interface Neighbours {
  parts: string[];
  users: string[];
  /** Onu kullanan bileşenlerin tamamı. */
  count: number;
}
export interface BrandCard {
  id: string;
  name: string;
  /** Token'ları ve fontu. Bu kitabın markasında boştur: sayfa onları zaten taşır. */
  style?: string;
}
export interface WorkshopData {
  chains: Chain[];
  map: Record<string, Neighbours>;
  iconCount: number;
  brands: BrandCard[];
}

const isComponent = ({ layer }: Links['pieces'][number]) => layer !== 'screen' && layer !== 'part';

/** Token'ı doğrudan ya da kendi token'ı üstünden okuyan bileşenler. */
function readersOf(token: string, links: Links): Set<string> {
  const meta = JSON.parse(readFileSync(`${root}packages/tokens/dist/meta.json`, 'utf8')) as { id: string; layer: string; chain: string[] }[];
  const known = new Set(links.pieces.filter(isComponent).map(({ id }) => id));
  const through = [token, ...meta.filter(({ layer, chain }) => layer === 'component' && chain.includes(token)).map(({ id }) => id)];
  return new Set(through.flatMap((id) => (links.reads[id] ?? []).map(([piece]) => piece)).filter((piece) => known.has(piece)));
}
export function chainsFrom(links: Links): Chain[] {
  const shown = { 'fill.primary.default': 'Button', 'fill.correct.subtle': 'Badge', 'fill.not-yet.subtle': 'Badge' } as const;
  return Object.entries(shown).map(([token, component]) => {
    const readers = readersOf(token, links);
    if (!readers.has(component)) throw new Error(`Token kartı: ${component} "${token}" rengini okumuyor`);
    return { token, shown: component, count: readers.size };
  });
}

/** Adı karta sığan, birbirine bağlı bileşenler. Bağları koddan gelir; Button'dan gidilemeyen ad haritaya girmez. */
const onMap = ['Button', 'Icon', 'Spinner', 'Heading', 'Text', 'FeedbackBar', 'Toast', 'Stamp', 'Celebration', 'IconButton', 'Calendar', 'Table', 'Tooltip', 'JourneyMap', 'Tabs', 'Badge', 'DatePicker', 'Toolbar'];
export function mapFrom({ pieces }: Links): Record<string, Neighbours> {
  const usersOf = (id: string) => pieces.filter((piece) => isComponent(piece) && piece.uses.includes(id)).map((piece) => piece.id);
  const near = (ids: string[]) => onMap.filter((id) => ids.includes(id)).slice(0, 2);
  const map: Record<string, Neighbours> = {};
  const queue = ['Button'];
  for (const id of queue) {
    if (map[id]) continue;
    const piece = pieces.find((one) => one.id === id);
    if (!piece) throw new Error(`Harita kartı: ${id} diye bir bileşen yok`);
    const users = usersOf(id);
    map[id] = { parts: near(piece.uses), users: near(users), count: users.length };
    if (map[id].parts.length + map[id].users.length === 0) throw new Error(`Harita kartı: ${id} çıkmaz sokak`);
    queue.push(...map[id].parts, ...map[id].users);
  }
  return map;
}

/** On iki ikon. Markanın çizmediği ad atlanır. */
const wanted = ['SuitcaseIcon', 'ListenIcon', 'FlashcardsIcon', 'StarIcon', 'SpellSprintIcon', 'AirplaneIcon', 'MicrophoneIcon', 'BookIcon', 'GlobeIcon', 'CameraIcon', 'CalendarIcon', 'ClockIcon'];
export const iconNames = (all: readonly string[]) => wanted.filter((name) => all.includes(name));

export interface BrandFacts {
  /** Markanın sesi var mı? Yoksa Ses kartı çıkmaz. */
  sounds: boolean;
  /** Paketi derlenmiş markalar; ilki bu kitabınki. */
  brands: { id: string; name: string }[];
}
export function brandFacts(own: string = defaultBrand, ids: string[] = brandIds()): BrandFacts {
  const others = ids.filter((id) => id !== own && existsSync(`${outputOf(id, 'tokens')}/tokens.css`));
  return { sounds: Object.keys(readBrand(own).sounds ?? {}).length > 0, brands: [own, ...others].map((id) => ({ id, name: readBrand(id).json.name })) };
}
