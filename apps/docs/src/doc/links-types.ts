/** `virtual:ds/links` modülünün biçimi. Derlemede `links.ts` üretir, sayfalar okur. */
export type Layer = 'part' | 'base' | 'composite' | 'product' | 'screen';
export type Mode = 'light' | 'dark' | 'light-high' | 'dark-high' | 'adult';

export interface Piece {
  /** Bileşende adı, temel parçada `internal/field`, ekranda `screen/Answer`. */
  id: string;
  name: string;
  layer: Layer;
  /** Doğrudan kurulduğu parçalar. */
  uses: string[];
  /** Ekranın hikâyeleri, sırasıyla: `ekranlar-karsilama--default`. Bileşeninki adından bulunur. */
  stories?: string[];
  /** Yalnızca telefon önizlemesinde çizilen hikâyeleri. */
  native?: string[];
}

/** Token'ı okuyan parça ve kullandığı CSS özellikleri. Özellik yoksa token kodda okunur. `*`: bütün bileşenlerin ortak stili. */
export type Reading = [piece: string, properties: string[]];

/** Bileşenin istediği ses ve titreşim anı. */
export interface Ask {
  name: string;
  /** Anı bileşen değil bu kanca ister: `useSpeech`. */
  by?: string;
  /** Yalnızca bu platformda istenir. */
  only?: 'web' | 'native';
}

export interface Links {
  pieces: Piece[];
  /** Bileşen → istediği anlar. */
  moments: Record<string, Ask[]>;
  /** Token → onu doğrudan okuyanlar. */
  reads: Record<string, Reading[]>;
  /** Başka bir modda başka bir token'ı gösterenler: `{ 'fill.primary.default': { dark: 'ref.soft.400' } }`. */
  turns: Record<string, Partial<Record<Mode, string>>>;
  /** Birkaç değerden kurulan token ve içindekiler: `{ 'type.helper': ['ref.font-family.text', 'ref.font-size.15'] }`. */
  parts: Record<string, string[]>;
}

/** `packages/tokens/dist/meta.json` içindeki bir satır. */
export interface TokenMeta {
  id: string;
  type: string;
  layer: 'ref' | 'semantic' | 'component';
  file: string;
  description?: string;
  /** Ham katman ve kırılımlar CSS'e yazılmaz. */
  css?: string;
  js: string;
  dependsOn: string;
  value: string | Record<string, string>;
  chain: string[];
}
