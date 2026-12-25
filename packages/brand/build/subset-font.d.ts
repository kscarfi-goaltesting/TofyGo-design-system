/** `subset-font` kendi türleriyle gelmez; kullandığımız kadarı burada. */
declare module 'subset-font' {
  export interface SubsetOptions {
    readonly targetFormat?: 'sfnt' | 'woff' | 'woff2' | 'truetype';
    /** Korunacak OpenType özellikleri. Verilmezse kitaplığın varsayılanları kalır. */
    readonly keepFeatures?: readonly string[];
    /** Dosyada kalacak ad kayıtları: telif, lisans. */
    readonly preserveNameIds?: readonly number[];
    /** Harf ayıklamadan yalnızca biçim değiştirir; metin boş verilir. */
    readonly keepAllGlyphs?: boolean;
    /** Değişken fontun eksenleri: `{ wght: 700 }` o ağırlığı sabitler. */
    readonly variationAxes?: Readonly<Record<string, number>>;
  }
  export default function subsetFont(font: Uint8Array, text: string, options?: SubsetOptions): Promise<Buffer>;
}
