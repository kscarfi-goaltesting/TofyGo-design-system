/** `subset-font` kendi türleriyle gelmez; kullandığımız kadarı burada. */
declare module 'subset-font' {
  export interface SubsetOptions {
    readonly targetFormat?: 'sfnt' | 'woff' | 'woff2' | 'truetype'
    /** Korunacak OpenType özellikleri. Verilmezse kitaplığın varsayılanları kalır. */
    readonly keepFeatures?: readonly string[]
    /** Dosyada kalacak ad kayıtları: telif, lisans. */
    readonly preserveNameIds?: readonly number[]
    readonly noHinting?: boolean
  }
  export default function subsetFont(font: Uint8Array, text: string, options?: SubsetOptions): Promise<Buffer>
}
