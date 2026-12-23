/**
 * TrueType dosyasından gereken birkaç tabloyu okur: hangi harfler var, harfler ne kadar geniş,
 * satır ne kadar yüksek. Font alt kümesi, yedek font ölçüleri ve testler bunu kullanır.
 */
export interface FontMetrics {
  readonly unitsPerEm: number
  readonly ascent: number
  readonly descent: number
  readonly lineGap: number
  readonly capHeight: number
  readonly xHeight: number
}

export interface SfntFont {
  readonly metrics: FontMetrics
  readonly codepoints: ReadonlySet<number>
  /** Karakterin ilerleme genişliği, em cinsinden (1 = font boyu). Karakter yoksa `null`. */
  advance(codepoint: number): number | null
}

export function readFont(bytes: Uint8Array): SfntFont {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const tables = new Map<string, number>()
  const count = view.getUint16(4)
  for (let i = 0; i < count; i += 1) {
    const at = 12 + i * 16
    const tag = String.fromCharCode(...bytes.subarray(at, at + 4))
    tables.set(tag, view.getUint32(at + 8))
  }
  const table = (tag: string): number => {
    const offset = tables.get(tag)
    if (offset === undefined) throw new Error(`Fontta "${tag}" tablosu yok.`)
    return offset
  }

  const head = table('head')
  const hhea = table('hhea')
  const os2 = table('OS/2')
  const unitsPerEm = view.getUint16(head + 18)
  const os2Version = view.getUint16(os2)
  const metrics: FontMetrics = {
    unitsPerEm,
    ascent: view.getInt16(hhea + 4),
    descent: view.getInt16(hhea + 6),
    lineGap: view.getInt16(hhea + 8),
    xHeight: os2Version >= 2 ? view.getInt16(os2 + 86) : 0,
    capHeight: os2Version >= 2 ? view.getInt16(os2 + 88) : 0,
  }

  const glyphs = readCmap(view, table('cmap'))
  const hmtx = table('hmtx')
  const longMetrics = view.getUint16(hhea + 34)
  return {
    metrics,
    codepoints: new Set(glyphs.keys()),
    advance(codepoint) {
      const glyph = glyphs.get(codepoint)
      if (glyph === undefined) return null
      return view.getUint16(hmtx + Math.min(glyph, longMetrics - 1) * 4) / unitsPerEm
    },
  }
}

function readCmap(view: DataView, cmap: number): Map<number, number> {
  const glyphs = new Map<number, number>()
  const subtables = view.getUint16(cmap + 2)
  let chosen: { offset: number; format: number } | null = null
  for (let i = 0; i < subtables; i += 1) {
    const platform = view.getUint16(cmap + 4 + i * 8)
    const offset = cmap + view.getUint32(cmap + 8 + i * 8)
    const format = view.getUint16(offset)
    if (platform !== 0 && platform !== 3) continue
    if (format !== 4 && format !== 12) continue
    if (chosen === null || format > chosen.format) chosen = { offset, format }
  }
  if (chosen === null) throw new Error('Fontta okunabilen bir karakter tablosu yok.')
  const { offset, format } = chosen
  if (format === 12) {
    const groups = view.getUint32(offset + 12)
    for (let i = 0; i < groups; i += 1) {
      const at = offset + 16 + i * 12
      const first = view.getUint32(at)
      const last = view.getUint32(at + 4)
      const glyph = view.getUint32(at + 8)
      for (let code = first; code <= last; code += 1) glyphs.set(code, glyph + code - first)
    }
    return glyphs
  }
  const segments = view.getUint16(offset + 6) / 2
  const ends = offset + 14
  const starts = ends + segments * 2 + 2
  const deltas = starts + segments * 2
  const ranges = deltas + segments * 2
  for (let i = 0; i < segments; i += 1) {
    const start = view.getUint16(starts + i * 2)
    const end = view.getUint16(ends + i * 2)
    const delta = view.getUint16(deltas + i * 2)
    const range = view.getUint16(ranges + i * 2)
    for (let code = start; code <= end && code !== 0xffff; code += 1) {
      let glyph: number
      if (range === 0) glyph = (code + delta) & 0xffff
      else {
        const at = ranges + i * 2 + range + (code - start) * 2
        const raw = view.getUint16(at)
        glyph = raw === 0 ? 0 : (raw + delta) & 0xffff
      }
      if (glyph !== 0) glyphs.set(code, glyph)
    }
  }
  return glyphs
}
