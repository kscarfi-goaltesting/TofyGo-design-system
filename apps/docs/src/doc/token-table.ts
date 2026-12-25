import { use } from 'react';
import { loadTokens } from './data.ts';
import type { Links, Mode as Turn, Reading, TokenMeta } from './links-types.ts';
import type { DocGlobals } from './scope.tsx';

export type Mode = Pick<DocGlobals, 'theme' | 'contrast' | 'audience'>;
/** Token'dan parçalara giden bir yol: üzerinden geçilen token ve onu doğrudan okuyanlar. */
export interface Route { token: TokenMeta; readings: Reading[] }

/** Token'lar, birbirine bağları ve okuyanları. */
export class TokenTable {
  readonly tokens: readonly TokenMeta[];
  readonly links: Links;
  readonly byId: ReadonlyMap<string, TokenMeta>;
  private readonly byCss: ReadonlyMap<string, TokenMeta>;
  /** Token → onu gösteren token'lar, bütün modlarda. */
  private readonly above = new Map<string, Set<string>>();

  constructor(tokens: readonly TokenMeta[], links: Links) {
    this.tokens = tokens;
    this.links = links;
    this.byId = new Map(tokens.map((token) => [token.id, token]));
    this.byCss = new Map(tokens.flatMap((token) => (token.css ? [[token.css, token] as const] : [])));
    for (const { id, chain } of tokens) for (const next of [chain[0], ...Object.values(links.turns[id] ?? {}), ...(links.parts[id] ?? [])]) if (next) this.above.set(next, (this.above.get(next) ?? new Set()).add(id));
  }

  css(variable: string): TokenMeta | undefined {
    return this.byCss.get(variable);
  }

  /** Token'dan ham değere giden yol, o moddaki hâliyle. İlk sıra token'ın kendisidir. */
  chain(token: TokenMeta, { theme, contrast, audience }: Mode): TokenMeta[] {
    const color = (contrast === 'high' ? `${theme}-high` : theme) as Turn;
    const path = [token];
    for (let at: TokenMeta | undefined = token; at && path.length < 9; ) {
      const turns: Partial<Record<Turn, string>> = this.links.turns[at.id] ?? {};
      at = this.byId.get(turns[color] ?? (audience === 'adult' ? turns.adult : undefined) ?? at.chain[0] ?? '');
      if (at) path.push(at);
    }
    return path;
  }

  /** Birkaç değerden kurulan token'ın içindekiler: `type.label` yazı tipi, boy, kalınlık ve satır yüksekliğidir. */
  parts(token: TokenMeta): TokenMeta[] {
    return (this.links.parts[token.id] ?? []).flatMap((id) => this.byId.get(id) ?? []);
  }

  /** O modda geçerli değer: `48 px`, `#8350da`. */
  value({ value }: TokenMeta, { theme, contrast, audience }: Mode): string {
    if (typeof value === 'string') return value;
    return value[contrast === 'high' ? `${theme}-high` : theme] ?? value[audience] ?? Object.values(value)[0]!;
  }

  /** Token'ın konuşulan adı: yolundaki anlamsal token. Bileşenin kendi ölçüsüyse kendi adı. */
  spoken(token: TokenMeta, mode: Mode): TokenMeta {
    const path = this.chain(token, mode);
    return path.find(({ layer }) => layer === 'semantic') ?? path.filter(({ layer }) => layer === 'component').at(-1) ?? token;
  }

  /** Token'ı kullanan her yer: önce doğrudan okuyanlar, sonra onu gösteren token'ların okuyanları. */
  routes(id: string): Route[] {
    const seen = new Set([id]);
    for (const at of seen) for (const next of this.above.get(at) ?? []) seen.add(next);
    return [...seen].flatMap((via) => {
      const readings = this.links.reads[via];
      return readings?.length ? [{ token: this.byId.get(via)!, readings }] : [];
    });
  }
}

let links: Promise<Links> | undefined;
const loadLinks = () => (links ??= import('virtual:ds/links').then((m) => m.default));
let table: Promise<TokenTable> | undefined;
export const useLinks = (): Links => use(loadLinks());
export const useTokenTable = (): TokenTable => use((table ??= Promise.all([loadTokens(), loadLinks()]).then(([tokens, all]) => new TokenTable(tokens, all))));

/** Öğenin bulunduğu mod: en yakın tema, kontrast ve kitle. */
export function modeOf(element: Element): Mode {
  const read = <K extends 'theme' | 'contrast' | 'audience'>(name: K) => element.closest<HTMLElement>(`[data-${name}]`)?.dataset[name] as Mode[K] | undefined;
  return { theme: read('theme') ?? 'light', contrast: read('contrast') ?? 'normal', audience: read('audience') ?? 'child' };
}
