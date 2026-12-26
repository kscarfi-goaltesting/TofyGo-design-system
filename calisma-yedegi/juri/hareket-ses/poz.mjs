import { open, DIR } from './ortak.mjs'
import fs from 'node:fs'
const B = '/home/user/tofygo-design-system/brands/tofygo/'
const l = [...fs.readdirSync(B + 'character/pose').map((f) => 'character/pose/' + f), 'pictures/word/key.svg', 'pictures/word/map.svg', 'pictures/word/ticket.svg', 'pictures/word/bench.svg', 'pictures/scene/night-train.svg', 'pictures/scene/world-map.svg', 'pictures/word/lamp.svg']
const { browser, context } = await open({ viewport: { width: 1260, height: 460 } }); const page = await context.newPage()
await page.setContent('<style>body{margin:0;background:#E3DBFB;display:grid;grid-template-columns:repeat(9,140px);font:12px sans-serif}div{text-align:center}img{width:130px;height:150px;object-fit:contain}</style>' + l.map((f) => `<div><img src="data:image/svg+xml;base64,${fs.readFileSync(B + f).toString('base64')}"><br>${f.split('/').slice(-2).join('/')}</div>`).join(''))
await page.waitForTimeout(400); await page.screenshot({ path: `${DIR}/pozlar.png` }); await browser.close()
