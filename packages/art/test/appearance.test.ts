import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import type { Browser, Page } from 'playwright'
import { brandAvailable, drawings, packageRoot, readKit } from '../build/brand.ts'
import { compareDrawings, fileUri, openBrowser, sizeOf, svgUri } from '../build/browser.ts'
import { appearanceLimits } from '../build/limits.ts'
import { referenceSvg } from '../build/svg.ts'
import { cities, cityNames, cityViewBox, loadCityView, pawShape, pawWindow, svgToUrl } from '../src/index.ts'
import { sources, type SourceEntry } from './sources.ts'

const read = (path: string): Buffer => readFileSync(join(packageRoot, path))
const entryOf = (file: string): SourceEntry => {
  const entry = sources.files.find((item) => item.file === file)
  assert.ok(entry, file)
  return entry
}

let browser: Browser
let pages: Page[] = []
before(async () => {
  const opened = await openBrowser()
  browser = opened.browser
  const more = await Promise.all([opened.another(), opened.another()])
  pages = [opened.page, ...more]
})
after(() => browser.close())

/** İşleri açık sayfalara dağıtır. */
async function each<T>(items: readonly T[], work: (page: Page, item: T) => Promise<void>): Promise<void> {
  const queue = [...items]
  await Promise.all(
    pages.map(async (page) => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift()) await work(page, item)
    }),
  )
}

test('her SVG geçerlidir', async () => {
  const [page] = pages as [Page]
  const texts = drawings.map(({ family, name }) => read(`assets/${family}/${name}.svg`).toString('utf8'))
  const errors = await page.evaluate(
    (all) =>
      all.map((text) => new DOMParser().parseFromString(text, 'image/svg+xml').querySelector('parsererror')?.textContent ?? null),
    texts,
  )
  errors.forEach((error, i) => assert.equal(error, null, `${drawings[i]?.family}/${drawings[i]?.name}`))
})

test('küçültme sırasında ölçülen fark sınırın altında', () => {
  for (const { family, name } of drawings) {
    const { difference } = entryOf(`assets/${family}/${name}.svg`)
    assert.ok(difference, `${family}/${name} ölçülmemiş`)
    assert.ok(difference.lost <= appearanceLimits[family].lost, `${family}/${name} kayıp ${difference.lost}`)
    assert.ok(difference.mean <= appearanceLimits[family].mean, `${family}/${name} ortalama ${difference.mean}`)
  }
})

test(
  'küçültülmüş çizim özgünüyle aynı görünüyor',
  { skip: brandAvailable() ? false : 'Marka deposu bu makinede yok; yalnızca kayıtlı ölçüm denetlendi.' },
  async () => {
    await each(drawings, async (page, drawing) => {
      const name = `${drawing.family}/${drawing.name}`
      const file = `assets/${name}.svg`
      const { difference: recorded } = entryOf(file)
      assert.ok(recorded, name)
      const original = referenceSvg(readKit(drawing.source).toString('utf8'), drawing)
      const found = await compareDrawings(page, svgUri(original), svgUri(read(file).toString('utf8')), recorded.width, recorded.height)
      const limit = appearanceLimits[drawing.family]
      assert.ok(found.lost <= limit.lost, `${name}: piksellerin %${(found.lost * 100).toFixed(3)} kadarı kaymış`)
      assert.ok(found.mean <= limit.mean, `${name}: ortalama fark ${found.mean.toFixed(2)}`)
    })
  },
)

test('native görsel, web çizimiyle aynı görünüyor', async () => {
  const withNative = drawings.filter((drawing) => drawing.nativeSize !== undefined)
  await each(withNative, async (page, { family, name }) => {
    const webp = fileUri(read(`assets/native/${family}/${name}.webp`), 'image/webp')
    const { width, height } = await sizeOf(page, webp)
    assert.ok(width % 3 === 0 && height % 3 === 0, `${family}/${name}: ${width} × ${height} üçe bölünmüyor`)
    const svg = svgUri(read(`assets/${family}/${name}.svg`).toString('utf8'))
    const found = await compareDrawings(page, svg, webp, width, height)
    // Baskı dokusunun taneleri boya göre yeniden çizilir; küçük bir kayma beklenir.
    const [lost, mean] = family === 'printed-stamp' ? [0.02, 3] : [0.002, 2]
    assert.ok(found.lost <= lost, `${family}/${name}: kayıp %${(found.lost * 100).toFixed(3)}`)
    assert.ok(found.mean <= mean, `${family}/${name}: ortalama fark ${found.mean.toFixed(2)}`)
  })
})

test('parçalardan kurulan pati penceresi, kitteki onaylı pencereyle aynı', async () => {
  const [page] = pages as [Page]
  const cities = ['istanbul', 'london', 'new-york', 'tokyo'] as const
  const toes = await Promise.all(
    cities.map(async (city, i) => {
      const toe = pawShape.toes[i] as (typeof pawShape.toes)[number]
      const { x, y, width, height } = cityViewBox(toe)
      const ellipse = (more: number, rest: string): string =>
        `<ellipse cx="${toe.cx}" cy="${toe.cy}" rx="${toe.rx * pawWindow.toeScale + more}" ry="${toe.ry * pawWindow.toeScale + more}" transform="rotate(${toe.rotate} ${toe.cx} ${toe.cy})" ${rest}/>`
      return `<clipPath id="t${i}">${ellipse(0, '')}</clipPath>${ellipse(pawWindow.frame, 'fill="#3A2462"')}
<g clip-path="url(#t${i})"><image href="${svgToUrl(await loadCityView(city)).replaceAll('&', '&amp;')}" x="${x}" y="${y}" width="${width}" height="${height}"/></g>`
    }),
  )
  // Kitteki görselin kutusu: pati genişliği kadar, üstte 16 birim pay.
  const built = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -16 480 404"><path d="${pawShape.pad}" fill="#8350DA"/>${toes.join('')}</svg>`
  const approved = fileUri(read('assets/paw-window/empty.webp'), 'image/webp')
  const found = await compareDrawings(page, svgUri(built), approved, 960, 808, '#FFF4E0')
  assert.ok(found.lost <= 0.005, `piksellerin %${(found.lost * 100).toFixed(3)} kadarı başka yerde`)
  assert.ok(found.mean <= 2.5, `ortalama fark ${found.mean.toFixed(2)}`)
})

test('haritadaki şehir noktaları karaya düşüyor', async () => {
  const [page] = pages as [Page]
  const width = 2000
  const height = Math.round((width * 2823) / 5016)
  const seaAround = await page.evaluate(
    async ([url, w, h, points]) => {
      const image = new Image()
      image.src = url
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const context = canvas.getContext('2d')
      if (!context) throw new Error('canvas')
      context.drawImage(image, 0, 0, w, h)
      // Noktanın çevresinde 9 × 9 pikselde deniz (Passport #8350DA) sayılır.
      return points.map(([x, y]) => {
        const { data } = context.getImageData(Math.round(x * w) - 4, Math.round(y * h) - 4, 9, 9)
        let sea = 0
        for (let i = 0; i < data.length; i += 4) {
          if (Math.abs((data[i] ?? 0) - 0x83) + Math.abs((data[i + 1] ?? 0) - 0x50) + Math.abs((data[i + 2] ?? 0) - 0xda) < 30) sea++
        }
        return sea
      })
    },
    [
      svgUri(read('assets/scene/world-map.svg').toString('utf8')),
      width,
      height,
      cityNames.map((name) => [cities[name].map.x, cities[name].map.y] as [number, number]),
    ] as const,
  )
  assert.deepEqual(
    cityNames.filter((_, i) => seaAround[i] !== 0),
    [],
  )
})
