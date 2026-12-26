import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const hb = await import('/home/user/tofygo-design-system/node_modules/.pnpm/harfbuzzjs@1.6.4/node_modules/harfbuzzjs/dist/index.mjs');
console.log(Object.keys(hb));
const bytes = readFileSync('/home/user/tofygo-design-system/brands/tofygo/fonts/Baloo2-Bold.ttf');
const font = new hb.Font(new hb.Face(new hb.Blob(bytes)));
const buffer = new hb.Buffer(); buffer.addText('Go'); buffer.guessSegmentProperties(); hb.shape(font, buffer);
console.log(buffer.getGlyphInfos(), buffer.getGlyphPositions());
for (const g of buffer.getGlyphInfos()) console.log(font.glyphToPath(g.codepoint).slice(0,160), font.glyphExtents(g.codepoint));
