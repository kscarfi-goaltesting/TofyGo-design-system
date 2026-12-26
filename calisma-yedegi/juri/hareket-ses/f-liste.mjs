import { open, ready, story, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const kit = process.argv[2] || 'storybook'
const { browser, context } = await open({ viewport: { width: 390, height: 844 } })
const { page, speed } = await slowPage(context)
const btn = (re) => page.getByRole('button', { name: re }).first()
const at = [0, 40, 80, 130, 180, 240, 320, 450]
const run = async (name, clip, action, extra) => { const r = await film(page, speed, { k: 9, name: `${name}-${kit}`, cols: 8, w: 154, clip, at, action, extra }); console.log(name, JSON.stringify(r)) }
await ready(page, story('table--default', 'theme:light', kit))
await run('liste-sirala', { x: 0, y: 0, width: 390, height: 800 }, () => btn(/ascending/).click())
await ready(page, story('tag-input--filled', 'theme:light', kit))
{ const i = page.locator('#storybook-root input').last(); await i.click(); for (const w of ['Colours', 'Weather']) { await i.fill(w); await page.keyboard.press('Enter'); await page.waitForTimeout(300) } }
await run('liste-etiket', { x: 0, y: 0, width: 390, height: 240 }, () => btn(/Remove Animals/).click())
await ready(page, story('file-upload--with-files', 'theme:light', kit))
await run('liste-dosya', { x: 0, y: 200, width: 390, height: 440 }, () => btn(/Remove grade-3/).click())
await ready(page, story('process-frames--ordering', 'theme:light', kit))
await run('liste-kare', { x: 0, y: 0, width: 390, height: 640 }, () => btn(/Move later/).click())
await browser.close()
