import { kebab } from '../kebab.ts';
import type { Layer, Links, TokenMeta } from './links-types.ts';
import { pageUrl, tokenUrl } from './urls.ts';

export type Stratum = Layer | 'token' | 'semantic' | 'ref';

/** Haritanın katmanları, yukarıdan aşağıya. Üstteki alttakinden kurulur. */
export const strata: Record<Stratum, { name: string; about: string }> = {
  screen: { name: 'Ekran', about: 'Kullanıcının gördüğü bütün sayfa.' },
  product: { name: 'Ürün bileşeni', about: 'Yalnızca bu uygulamada anlamı olan parça: soru, damga, yol haritası.' },
  composite: { name: 'Birleşik bileşen', about: 'Birkaç temel bileşenin tek işi: form, sekme, pencere.' },
  base: { name: 'Temel bileşen', about: 'Tek iş yapan en küçük bileşen: buton, yazı, ikon.' },
  part: { name: 'Ortak parça', about: 'Bileşenlerin paylaştığı iç parça. Paketten dışarı verilmez.' },
  token: { name: 'Bileşen token’ı', about: 'Tek bir bileşenin kararı.' },
  semantic: { name: 'Anlamsal token', about: 'Değerin işi: zemin, yazı, boşluk.' },
  ref: { name: 'Ham değer', about: 'Paletin ve ölçeklerin kendisi.' },
};
export const order = Object.keys(strata) as Stratum[];

/** Haritadaki bir ad: ekran, bileşen, iç parça ya da token grubu. */
export interface Node {
  /** `Button`, `internal/field`, `screen/Answer`, `semantic:fill`. */
  id: string;
  name: string;
  layer: Stratum;
  /** Doğrudan kurulduğu parçalar. */
  uses: Set<string>;
  /** Kendi sayfası. Ortak parçanın sayfası yoktur. */
  url: string | undefined;
  /** Token grubundaki token sayısı. */
  count?: number;
}

/** Token'ın grubu: `ref.brand.500` → `brand`, `fill.primary.default` → `fill`. */
export const groupOf = ({ id, layer }: TokenMeta): string => id.split('.')[layer === 'ref' ? 1 : 0]!;
const stratumOf = ({ layer }: TokenMeta): Stratum => (layer === 'component' ? 'token' : layer);
/** Token grubunun haritadaki kimliği: `semantic:fill`. */
export const groupId = (token: TokenMeta) => `${stratumOf(token)}:${groupOf(token)}`;

const page = (id: string) => pageUrl(`${id}--belge`);
const byLayer = (a: Node, b: Node) => order.indexOf(a.layer) - order.indexOf(b.layer) || a.name.localeCompare(b.name, 'en');

/** Neyin neyden kurulduğu. Kodun içe aktarmalarından ve stilin okuduğu token'lardan gelir. */
export class Graph {
  readonly nodes: readonly Node[];
  private readonly byId: ReadonlyMap<string, Node>;

  constructor(nodes: Node[]) {
    this.nodes = nodes.sort(byLayer);
    this.byId = new Map(nodes.map((node) => [node.id, node]));
  }

  /** Bileşenler, ortak parçalar ve ekranlar. */
  static ofPieces({ pieces }: Links): Node[] {
    return pieces.map(({ id, name, layer, uses, stories }) => ({ id, name, layer, uses: new Set(uses), url: layer === 'part' ? undefined : layer === 'screen' ? stories?.[0] && page(stories[0].replace(/--.*$/, '')) : page(kebab(id)) }));
  }

  /** Parçalar ve altlarındaki token grupları. */
  static whole(links: Links, tokens: readonly TokenMeta[]): Graph {
    const pieces = Graph.ofPieces(links);
    const known = new Map(pieces.map((node) => [node.id, node]));
    const byId = new Map(tokens.map((token) => [token.id, token]));
    const groups = new Map<string, Node>();
    for (const token of tokens) {
      const id = groupId(token);
      const group = groups.get(id) ?? { id, name: groupOf(token), layer: stratumOf(token), uses: new Set<string>(), url: tokenUrl(token.id), count: 0 };
      group.count!++;
      for (const next of [token.chain[0], ...Object.values(links.turns[token.id] ?? {}), ...(links.parts[token.id] ?? [])]) {
        const target = next && byId.get(next);
        if (target && groupId(target) !== id) group.uses.add(groupId(target));
      }
      groups.set(id, group);
      for (const [piece] of links.reads[token.id] ?? []) known.get(piece)?.uses.add(id);
    }
    return new Graph([...pieces, ...groups.values()]);
  }

  get(id: string): Node | undefined {
    return this.byId.get(id);
  }

  uses(id: string): Node[] {
    const own = this.byId.get(id)?.uses;
    return this.nodes.filter((node) => own?.has(node.id));
  }

  users(id: string): Node[] {
    return this.nodes.filter((node) => node.uses.has(id));
  }

  /** Doğrudan ya da dolaylı bunun üstüne kurulu olanlar: bu değişirse değişenler. */
  reach(id: string): Node[] {
    const found = new Set<string>();
    const queue = [id];
    for (let at = queue.pop(); at !== undefined; at = queue.pop())
      for (const { id: user } of this.users(at)) {
        if (user === id || found.has(user)) continue;
        found.add(user);
        queue.push(user);
      }
    return this.nodes.filter((node) => found.has(node.id));
  }
}
