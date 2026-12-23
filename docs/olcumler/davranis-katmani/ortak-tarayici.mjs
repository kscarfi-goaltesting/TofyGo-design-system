// Bellekte derler, kendi rastgele portunda sunar. Eski derlemeyi sunan port kalmaz.
import { readFileSync } from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import { KOK, derle } from "./ortak-derleme.mjs";

const require = createRequire(import.meta.url);
export const { chromium, devices } = require("playwright");

// onYuz: { kume: (sorgu) => html } verilirse ve adreste "sunucu" varsa sayfa sunucuda çizilmiş gelir.
export async function sunucuAc(kumeler, { giris, uretim = false, onYuz = {} } = {}) {
  const js = Object.fromEntries(await Promise.all(kumeler.map(async (k) => [k, (await derle(giris(k), { disarida: [], uretim, kucult: uretim })).kod])));
  const css = readFileSync(path.join(KOK, "src/demo/stil.css"));
  const s = http.createServer((i, y) => {
    const u = new URL(i.url, "http://x");
    if (u.pathname === "/stil.css") return y.setHeader("content-type", "text/css"), y.end(css);
    if (u.pathname.endsWith(".js")) return y.setHeader("content-type", "text/javascript"), y.end(js[u.pathname.slice(1, -3)]);
    if (u.pathname === "/favicon.ico") return y.end();
    y.setHeader("content-type", "text/html; charset=utf-8");
    y.end(`<!doctype html><html lang="tr"><head><title>Ölçüm</title><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/stil.css"></head><body><div id="kok">${u.searchParams.has("sunucu") ? onYuz[u.pathname.slice(1)](u.search) : ""}</div><script type="module" src="/${u.pathname.slice(1)}.js"></script></body></html>`);
  });
  await new Promise((c) => s.listen(0, "127.0.0.1", c));
  return { adres: `http://127.0.0.1:${s.address().port}`, kapat: () => new Promise((c) => { s.closeAllConnections(); s.close(c); }) };
}
export const davranisGirisi = (k) => `import * as K from "./src/demo/kume-${k}.jsx"; import { baslat } from "./src/demo/baslat.jsx"; baslat(K);`;
