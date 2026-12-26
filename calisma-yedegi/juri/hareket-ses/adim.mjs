import { open, TABAN, DIR } from './ortak.mjs'
import fs from 'node:fs'
const B = '/home/user/tofygo-design-system/brands/tofygo/sounds/'
const names = ['tofy-adim-1', 'tofy-adim-2', 'tofy-adim-3', 'tofy-adim-4', 'dogru-1', 'dogru-2', 'dogru-3', 'dogru-4', 'damga', 'buton']
const { browser, context } = await open(); const page = await context.newPage(); await page.goto('about:blank')
for (const n of names) {
  const b64 = fs.readFileSync(B + n + '.m4a').toString('base64')
  const r = await page.evaluate(async (b64) => {
    const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); const ctx = new OfflineAudioContext(1, 48000, 48000); const buf = await ctx.decodeAudioData(bin.buffer)
    const d = buf.getChannelData(0), sr = buf.sampleRate; let max = 0, at = 0; for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > max) { max = Math.abs(d[i]); at = i }
    const first = (f) => { for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > max * f) return +(i / sr * 1000).toFixed(1); return null }
    return { ms: Math.round(buf.duration * 1000), tepe: +(at / sr * 1000).toFixed(1), yuzde5: first(0.05), yuzde10: first(0.1), yuzde25: first(0.25), yuzde50: first(0.5), max: +max.toFixed(3) }
  }, b64).catch((e) => String(e).slice(0, 120))
  console.log(n, JSON.stringify(r))
}
await browser.close()
