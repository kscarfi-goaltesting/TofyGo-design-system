import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs'
export const TABAN = 'http://127.0.0.1:6052/TofyGo-design-system'
export const DIR = '/tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses'
export const story = (id, g = 'theme:light', kit = 'storybook') => `${TABAN}/${kit}/iframe.html?id=${id}&viewMode=story&globals=${g}`
export const doc = (id, g = 'theme:light', kit = 'storybook') => `${TABAN}/${kit}/iframe.html?id=${id}&viewMode=docs&globals=${g}`
const t0 = Date.now()
export const spent = () => (Date.now() - t0) / 1000
export const LIMIT = Number(process.env.LIMIT || 50)
export const over = () => spent() > LIMIT
export async function open(opts = {}, launch = {}) {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'], ...launch })
  const kill = async () => { try { await browser.close() } catch {} ; process.exit(1) }
  process.on('SIGTERM', kill); process.on('SIGINT', kill)
  process.on('unhandledRejection', async (e) => { console.log('HATA', String(e).slice(0, 300)); await kill() })
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: false, ...opts })
  context.setDefaultTimeout(8000)
  return { browser, context }
}
export async function ready(page, url, ms = 20000) {
  await page.goto(url, { waitUntil: 'load', timeout: ms })
  await page.waitForFunction(() => { const r = document.querySelector('#storybook-root'); return r && r.children.length > 0 }, null, { timeout: ms }).catch(() => {})
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)
}
