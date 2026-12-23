// Üretim derlemesinde 100 örneğin ilk çizimi ve güncellenmesi. Kümeler sırayla dönüşümlü ölçülür.
import { writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { KOK, surum } from "./ortak-derleme.mjs";
import { chromium, sunucuAc } from "./ortak-tarayici.mjs";

const bas = performance.now();
const KUMELER = ["radix", "aria", "karma-radix"]; // karma-radix: Checkbox ve RadioGroup yerel ögedir
const TUR = 15, ISINMA = 2, N = 100, AZ = 25; // AZ: yavaş işlemcide bir ekrana sığabilecek sayı
const s = await sunucuAc(KUMELER, { uretim: true, giris: (k) => `import * as K from "./src/demo/kume-${k}.jsx"; import { hizBaslat } from "./src/demo/hiz.jsx"; hizBaslat(K);` });
const t = await chromium.launch({ args: ["--js-flags=--expose-gc"] });
const sayfalar = {};
for (const k of KUMELER) { const p = await t.newPage({ viewport: { width: 412, height: 900 } }); await p.goto(`${s.adres}/${k}`); await p.waitForFunction(() => window.__olc); sayfalar[k] = { p, cdp: await p.context().newCDPSession(p) }; }

const ceyrek = (l, q) => { const d = [...l].sort((a, b) => a - b), i = (d.length - 1) * q, a = Math.floor(i); return d[a] + (d[Math.ceil(i)] - d[a]) * (i - a); };
const y = (n) => Math.round(n * 10) / 10;
const ozet = (l) => ({ ortanca: y(ceyrek(l, 0.5)), ceyrek1: y(ceyrek(l, 0.25)), ceyrek3: y(ceyrek(l, 0.75)), enAz: y(Math.min(...l)), enCok: y(Math.max(...l)), tur: l.length });
const sonuc = {};
async function kosu(ad, yavas, tur, f, alanlar, n = N, kumeler = KUMELER) {
  const h = {};
  for (const k of KUMELER) await sayfalar[k].cdp.send("Emulation.setCPUThrottlingRate", { rate: yavas });
  for (let i = -ISINMA; i < tur; i++) for (const k of i % 2 ? kumeler : [...kumeler].reverse()) {
    const r = await f(sayfalar[k].p);
    if (r.dogru !== undefined && r.dogru !== n) throw new Error(`${ad} ${k}: güncelleme ekrana yansımadı (${r.dogru}/${n})`);
    if (i >= 0) for (const a of alanlar) ((h[a] ??= {})[k] ??= []).push(r[a]);
  }
  for (const a of alanlar) sonuc[`${ad}, ${a === "ilk" ? (ad.endsWith("açma") ? "dokunuştan görünmesine" : "ilk çizim") : "güncelleme"}${yavas > 1 ? `, işlemci ${yavas} kat yavaş` : ""}`] = Object.fromEntries(kumeler.map((k) => [k, ozet(h[a][k])]));
}
// Select iki Radix kümesinde de aynı kütüphanedir; yerel sütunu orada ölçülmez.
const ikili = (b) => (b === "Select" ? ["radix", "aria"] : KUMELER);
for (const [yavas, n] of [[1, N], [4, AZ]]) for (const b of ["Checkbox", "RadioGroup", "Select"]) await kosu(`${n} ${b}`, yavas, TUR, (p) => p.evaluate(([b, n]) => window.__olc(b, n), [b, n]), ["ilk", "guncel"], n, ikili(b));
for (const [b, ad] of [["Select", "100 seçenekli Select açma"], ["Dialog", "Dialog açma"]]) await kosu(ad, 4, TUR, (p) => p.evaluate((b) => window.__ac(b), b), ["ilk"], N, ["radix", "aria"]);
await t.close(); await s.kapat();
// Aradaki fark çeyrekler arası yayılımın içindeyse berabere sayılır.
const berabere = (a, b) => a.ceyrek1 <= b.ceyrek3 && b.ceyrek1 <= a.ceyrek3;
const cikti = { tarih: new Date().toISOString().slice(0, 10), surumler: Object.fromEntries(["radix-ui", "react-aria-components", "react"].map((p) => [p, surum(p)])), makine: `${os.cpus().length} çekirdek, yük ortalaması ${os.loadavg().map((x) => x.toFixed(1)).join(" / ")}; başka işler de çalışıyordu`, not: "ms. Üretim derlemesi, Chromium. karma-radix sütunu Checkbox ve RadioGroup için yerel ögedir. 4 kat yavaş satırlar 25 örnekle ölçüldü.", sonuc: Object.fromEntries(Object.entries(sonuc).map(([k, v]) => [k, { ...v, radixAriaBerabere: berabere(v.radix, v.aria) }])), sureSaniye: Math.round((performance.now() - bas) / 100) / 10 };
writeFileSync(path.join(KOK, "sonuc-hiz.json"), JSON.stringify(cikti, null, 2));
const g = (x) => !x ? "-".padEnd(24) : `${String(x.ortanca).padStart(6)} (${x.ceyrek1}–${x.ceyrek3})`.padEnd(24);
console.log("ortanca ms (çeyrekler)".padEnd(52), ...KUMELER.map((k) => k.padEnd(24)));
for (const [k, v] of Object.entries(cikti.sonuc)) console.log(k.padEnd(52), ...KUMELER.map((x) => g(v[x])), v.radixAriaBerabere ? "berabere" : "");
console.log(cikti.makine, `\n${cikti.sureSaniye} sn, sonuc-hiz.json yazıldı`);
