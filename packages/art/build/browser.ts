/**
 * Tarayıcıda çizme, WebP'ye çevirme ve iki çizimi karşılaştırma.
 * Görselleri paket bağımlılığı eklemeden, zaten kurulu olan Chromium üretir.
 */
import { existsSync } from 'node:fs'
import { chromium, type Browser, type Page } from 'playwright'

const preinstalled = '/opt/pw-browsers/chromium'

export interface OpenedBrowser {
  readonly browser: Browser
  readonly page: Page
  /** Ayrı süreçte çalışan ikinci bir sayfa: işler aynı anda yürüsün diye. */
  another(): Promise<Page>
}

export async function openBrowser(): Promise<OpenedBrowser> {
  const browser = await chromium.launch({
    args: ['--no-sandbox', '--force-color-profile=srgb'],
    ...(existsSync(preinstalled) ? { executablePath: preinstalled } : {}),
  })
  const another = async (): Promise<Page> => {
    const context = await browser.newContext({ deviceScaleFactor: 1 })
    const page = await context.newPage()
    await page.setContent('<!doctype html><title>art</title>')
    await page.evaluate(helpers)
    return page
  }
  return { browser, page: await another(), another }
}

export interface Difference {
  /** Rengi belirgin değişen piksellerin payı (0-1). Kenar yumuşatması da buraya girer. */
  readonly changed: number
  /** Rengi, karşı görselde bir piksel çevresindeki renklerin dışında kalan piksellerin payı (0-1): bir pikselden çok kayan ya da yok olan ayrıntı. */
  readonly lost: number
  /** Kanal başına ortalama fark (0-255). */
  readonly mean: number
}

interface PageHelpers {
  draw(source: string, width: number, height: number, background?: string): Promise<CanvasRenderingContext2D>
  webp(source: string, width: number, height: number, quality: number, background?: string): Promise<string>
  flat(source: string, width: number, height: number, background?: string): Promise<string>
  png(source: string, width: number, height: number, background?: string): Promise<string>
  compare(a: string, b: string, width: number, height: number, background: string): Promise<Difference>
  size(source: string): Promise<{ width: number; height: number }>
}

/** Sayfanın içinde çalışır; dışarıdaki hiçbir değişkeni kullanamaz. */
function helpers(): void {
  const load = async (source: string): Promise<HTMLImageElement> => {
    const image = new Image()
    image.src = source
    await image.decode()
    return image
  }
  const tools: PageHelpers = {
    async draw(source, width, height, background) {
      const image = await load(source)
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext('2d', { willReadFrequently: true })
      if (context === null) throw new Error('Tuval açılamadı.')
      if (background !== undefined) {
        context.fillStyle = background
        context.fillRect(0, 0, width, height)
      }
      context.imageSmoothingQuality = 'high'
      context.drawImage(image, 0, 0, width, height)
      return context
    },
    async webp(source, width, height, quality, background) {
      const context = await tools.draw(source, width, height, background)
      return context.canvas.toDataURL('image/webp', quality)
    },
    /**
     * Düz renkli çizimi en çok 256 renkle, kayıpsız WebP olarak yazar. Ana renkler birebir kalır;
     * yalnızca kenar yumuşatmasının ara tonları on altılık basamaklara iner.
     */
    async flat(source, width, height, background) {
      const context = await tools.draw(source, width, height, background)
      const image = context.getImageData(0, 0, width, height)
      const { data } = image
      const key = (r: number, g: number, b: number, a: number): number => ((r << 24) | (g << 16) | (b << 8) | a) >>> 0
      const parts = (k: number): [number, number, number, number] => [k >>> 24, (k >>> 16) & 255, (k >>> 8) & 255, k & 255]
      const counts = new Map<number, number>()
      for (let i = 0; i < data.length; i += 4) {
        const k = key(data[i] as number, data[i + 1] as number, data[i + 2] as number, data[i + 3] as number)
        counts.set(k, (counts.get(k) ?? 0) + 1)
      }
      const enough = width * height * 0.0008
      const main = [...counts].filter(([k, n]) => (k & 255) === 255 && n >= enough).map(([k]) => parts(k))
      const near = (r: number, g: number, b: number, list: readonly (readonly number[])[]): { color: readonly number[]; far: number } => {
        let color = list[0] as readonly number[]
        let far = Number.POSITIVE_INFINITY
        for (const c of list) {
          const d = ((c[0] as number) - r) ** 2 + ((c[1] as number) - g) ** 2 + ((c[2] as number) - b) ** 2
          if (d < far) {
            far = d
            color = c
          }
        }
        return { color, far }
      }
      const step = (v: number): number => Math.min(255, Math.round(v / 17) * 17)
      const reduced = new Map<number, number>()
      const totals = new Map<number, number>()
      for (const [k, n] of counts) {
        const [r, g, b, a] = parts(k)
        let target: number
        if (a === 0) target = 0
        else if (main.length === 0) target = key(step(r), step(g), step(b), step(a))
        else {
          const { color, far } = near(r, g, b, main)
          const [cr, cg, cb] = color as [number, number, number]
          if (a < 255) target = step(a) === 0 ? 0 : key(cr, cg, cb, step(a))
          else target = far <= 150 ? key(cr, cg, cb, 255) : key(step(r), step(g), step(b), 255)
        }
        reduced.set(k, target)
        totals.set(target, (totals.get(target) ?? 0) + n)
      }
      if (totals.size > 256) {
        const ordered = [...totals].sort((a, b) => b[1] - a[1]).map(([k]) => k)
        const kept = ordered.slice(0, 256)
        const palette = kept.filter((k) => (k & 255) === 255).map(parts)
        const merged = new Map<number, number>()
        for (const k of ordered.slice(256)) {
          const [r, g, b] = parts(k)
          const [cr, cg, cb] = near(r, g, b, palette).color as [number, number, number]
          merged.set(k, key(cr, cg, cb, 255))
        }
        for (const [k, target] of reduced) reduced.set(k, merged.get(target) ?? target)
      }
      for (let i = 0; i < data.length; i += 4) {
        const k = key(data[i] as number, data[i + 1] as number, data[i + 2] as number, data[i + 3] as number)
        const [r, g, b, a] = parts(reduced.get(k) as number)
        data[i] = r
        data[i + 1] = g
        data[i + 2] = b
        data[i + 3] = a
      }
      context.putImageData(image, 0, 0)
      return context.canvas.toDataURL('image/webp', 1)
    },
    async png(source, width, height, background) {
      const context = await tools.draw(source, width, height, background)
      return context.canvas.toDataURL('image/png')
    },
    async size(source) {
      const image = await load(source)
      return { width: image.naturalWidth, height: image.naturalHeight }
    },
    async compare(a, b, width, height, background) {
      const first = (await tools.draw(a, width, height, background)).getImageData(0, 0, width, height).data
      const second = (await tools.draw(b, width, height, background)).getImageData(0, 0, width, height).data
      const visible = 32
      const distance = (one: Uint8ClampedArray, i: number, two: Uint8ClampedArray, j: number): number =>
        Math.max(
          Math.abs((one[i] as number) - (two[j] as number)),
          Math.abs((one[i + 1] as number) - (two[j + 1] as number)),
          Math.abs((one[i + 2] as number) - (two[j + 2] as number)),
        )
      // Kenar yumuşatması iki rengin arasında bir ton verir; bu yüzden tek tek renk değil,
      // karşı görselde o noktanın bir piksel çevresindeki en koyu ve en açık değer aranır.
      const missing = (one: Uint8ClampedArray, two: Uint8ClampedArray, x: number, y: number): boolean => {
        const i = (y * width + x) * 4
        for (let k = 0; k < 3; k += 1) {
          let low = 255
          let high = 0
          for (let dy = -1; dy <= 1; dy += 1) {
            for (let dx = -1; dx <= 1; dx += 1) {
              const nx = Math.min(width - 1, Math.max(0, x + dx))
              const ny = Math.min(height - 1, Math.max(0, y + dy))
              const value = two[(ny * width + nx) * 4 + k] as number
              if (value < low) low = value
              if (value > high) high = value
            }
          }
          const value = one[i + k] as number
          if (value < low - visible || value > high + visible) return true
        }
        return false
      }
      let changed = 0
      let lost = 0
      let sum = 0
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const i = (y * width + x) * 4
          for (let k = 0; k < 3; k += 1) sum += Math.abs((first[i + k] as number) - (second[i + k] as number))
          if (distance(first, i, second, i) <= visible) continue
          changed += 1
          if (missing(first, second, x, y) || missing(second, first, x, y)) lost += 1
        }
      }
      const total = width * height
      return { changed: changed / total, lost: lost / total, mean: sum / (total * 3) }
    },
  }
  ;(globalThis as unknown as { art: PageHelpers }).art = tools
}

interface Global {
  art: PageHelpers
}

export const svgUri = (svg: string): string => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`

export const fileUri = (bytes: Buffer, type: string): string => `data:${type};base64,${bytes.toString('base64')}`

const bytesOf = (uri: string): Buffer => Buffer.from(uri.slice(uri.indexOf(',') + 1), 'base64')

/** WebP üretir. Kalite 1 kayıpsızdır. */
export async function toWebp(
  page: Page,
  source: string,
  width: number,
  height: number,
  quality = 1,
  background?: string,
): Promise<Buffer> {
  const uri = await page.evaluate(
    ([s, w, h, q, b]) => (globalThis as unknown as Global).art.webp(s, w, h, q, b),
    [source, width, height, quality, background] as const,
  )
  if (!uri.startsWith('data:image/webp')) throw new Error('Tarayıcı WebP yazamadı.')
  return bytesOf(uri)
}

/** Düz renkli çizimi en çok 256 renkle, kayıpsız WebP olarak üretir. */
export async function toFlatWebp(
  page: Page,
  source: string,
  width: number,
  height: number,
  background?: string,
): Promise<Buffer> {
  const uri = await page.evaluate(
    ([s, w, h, b]) => (globalThis as unknown as Global).art.flat(s, w, h, b),
    [source, width, height, background] as const,
  )
  if (!uri.startsWith('data:image/webp')) throw new Error('Tarayıcı WebP yazamadı.')
  return bytesOf(uri)
}

export async function toPng(
  page: Page,
  source: string,
  width: number,
  height: number,
  background?: string,
): Promise<Buffer> {
  const uri = await page.evaluate(
    ([s, w, h, b]) => (globalThis as unknown as Global).art.png(s, w, h, b),
    [source, width, height, background] as const,
  )
  return bytesOf(uri)
}

export async function compareDrawings(
  page: Page,
  a: string,
  b: string,
  width: number,
  height: number,
  background = '#B596E9',
): Promise<Difference> {
  return page.evaluate(
    ([one, two, w, h, g]) => (globalThis as unknown as Global).art.compare(one, two, w, h, g),
    [a, b, width, height, background] as const,
  )
}

export async function sizeOf(page: Page, source: string): Promise<{ width: number; height: number }> {
  return page.evaluate((s) => (globalThis as unknown as Global).art.size(s), source)
}
