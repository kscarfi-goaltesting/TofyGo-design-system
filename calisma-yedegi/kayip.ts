import { drawingsOf } from '/home/user/tofygo-design-system/packages/art/test/drawings.ts';
import { webpSize } from '/home/user/tofygo-design-system/packages/brand/build/art.ts';
import { readBrand } from '/home/user/tofygo-design-system/packages/brand/build/read.ts';
import { compareDrawings, each, fileUri, openBrowser, svgUri } from '/home/user/tofygo-design-system/packages/brand/build/canvas.ts';
const { browser, pages } = await openBrowser(3);
for (const id of ['kerte', 'pirpir']) {
  const rows: string[] = [];
  await each(pages, drawingsOf(readBrand(id)), async (page, { family, name, svg, webp }) => {
    if (!webp || family === 'printed-stamp') return;
    const { width, height } = webpSize(webp); const [, , w = 1, h = 1] = /viewBox="([^"]+)"/.exec(svg)![1]!.split(' ').map(Number);
    const sized = svg.replace('<svg ', `<svg width="${width}" height="${height}" `);
    const a = await compareDrawings(page, svgUri(svg), fileUri(webp, 'image/webp'), width, height), b = await compareDrawings(page, svgUri(sized), fileUri(webp, 'image/webp'), width, height);
    if (a.lost > 0.0005 || b.lost > 0.0005) rows.push(`${name} ${width}x${height} oran ${(width / height).toFixed(4)} / ${(w / h).toFixed(4)} kayıp ${(a.lost * 100).toFixed(3)} boyu verilince ${(b.lost * 100).toFixed(3)}`);
  });
  console.log(id, rows.length); rows.sort().forEach((r) => console.log(' ', r));
}
await browser.close();
