// Davranış, konsol uyarısı, sunucuda çizim, hydration ve axe. Bütün kümelerde aynı testler koşar.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { BILESENLER, KOK, derle, surum } from "./ortak-derleme.mjs";
import { chromium, davranisGirisi, devices, sunucuAc } from "./ortak-tarayici.mjs";
import { bekle, bekleKi } from "./testler/araclar.mjs";
import testler from "./testler/davranis.mjs";

const require = createRequire(import.meta.url);
const bas = performance.now();
// radix, aria: kütüphanenin kendi hâli. karma-*: matristeki dağılım (basit denetimler yerel) + bizim küçük düzeltmelerimiz.
// karma-aria-el: karma-aria, ama Radix yolunda elle yazılan beş bileşen burada da elle.
const KUMELER = ["radix", "aria", "karma-radix", "karma-aria", "karma-aria-el"];
const yalniz = process.argv[2]; // örnek: node olc-davranis.mjs Dialog
const ESZAMANLI = 8;

// Sunucuda çizim: her küme node için derlenir, react dışarıda kalır.
const gecici = path.join(KOK, ".gecici"); mkdirSync(gecici, { recursive: true });
const onYuz = {};
await Promise.all(KUMELER.map(async (k) => {
  const { kod } = await derle(`import * as K from "./src/demo/kume-${k}.jsx"; import { ciz as c } from "./src/demo/sunucu.jsx"; export const ciz = c(K);`, { uretim: false, kucult: false, platform: "node", bicim: "cjs" });
  const d = path.join(gecici, `${k}.cjs`); writeFileSync(d, kod); onYuz[k] = require(d).ciz;
}));
const sunucuda = {};
for (const k of KUMELER) for (const dil of ["tr", "en"]) for (const b of BILESENLER) {
  try { const h = onYuz[k](`?ornek=${b}&dil=${dil}`); if (!h.includes("ornek")) throw new Error("boş çıktı"); } catch (e) { (sunucuda[k] ??= []).push(`${b} (${dil}): ${String(e.message).slice(0, 160)}`); }
}

const s = await sunucuAc(KUMELER, { giris: davranisGirisi, onYuz });
// Klasik kaydırma çubuğu görünsün: yer kayması ancak öyle ölçülür.
const t = await chromium.launch({ ignoreDefaultArgs: ["--hide-scrollbars"] });
const konsol = Object.fromEntries(KUMELER.map((k) => [k, {}]));
const axeKodu = readFileSync(path.join(KOK, "node_modules/axe-core/axe.min.js"), "utf8");

async function sayfa(kume, ornek, sorgu, ortam, ekran) {
  const c = await t.newContext(ortam === "dokunma" ? { ...devices["Pixel 7"], ...(ekran && { viewport: ekran }), locale: "tr-TR" } : { viewport: ekran ?? { width: 1000, height: 760 }, locale: "tr-TR" });
  const p = await c.newPage(); p.setDefaultTimeout(6000); p.__kume = kume.includes("radix") ? "radix" : "aria";
  let simdiki = ornek;
  const yaz = (m) => { (konsol[kume][simdiki] ??= new Set()).add(m.replace(/\s+/g, " ").slice(0, 220)); };
  p.on("console", (m) => ["error", "warning"].includes(m.type()) && yaz(m.text())); p.on("pageerror", (e) => yaz(`HATA ${e.message}`));
  const git = async (o, ek = sorgu) => { simdiki = o; await p.goto(`${s.adres}/${kume}?ornek=${o}${ek ? `&${ek}` : ""}`); await p.locator("#ornek *").first().waitFor({ state: "attached" }); await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); };
  await git(ornek);
  return { p, c, git, cdp: await c.newCDPSession(p) };
}
async function havuz(isler) { const k = [...isler]; await Promise.all(Array.from({ length: ESZAMANLI }, async () => { while (k.length) await k.shift()(); })); }

const davranis = {};
await havuz(testler.filter((x) => !yalniz || x.ad.includes(yalniz) || x.ornek === yalniz).flatMap((x) => x.kumeler.map((kume) => async () => {
  let sonuc, o;
  // Kararsız sonuç gizlenmez: kalan test bir kez daha koşar ve bu yazılır.
  for (let deneme = 1; deneme <= 2; deneme++) {
    try { o = await sayfa(kume, x.ornek, x.sorgu, x.ortam, x.ekran); sonuc = await x.kos({ ...o, kume }); } catch (e) { sonuc = { gecti: false, not: `test koşmadı: ${String(e.message).split("\n")[0].slice(0, 160)}` }; } finally { await o?.c.close(); }
    sonuc.deneme = deneme; if (sonuc.gecti !== false) break;
  }
  (davranis[x.ad] ??= {})[kume] = sonuc;
})));

// Açık ve kapalı hâl için axe, ayrıca hydration
const acici = {
  Accordion: (p) => p.locator("#ornek .dugme").first().click(), Dialog: (p) => p.locator("#ornek .dugme").first().click(), Sheet: (p) => p.locator("#ornek .dugme").first().click(),
  Popover: (p) => p.locator("#ornek .dugme").first().click(), DropdownMenu: (p) => p.locator("#ornek .dugme").first().click(), Select: (p) => p.locator("#ornek .dugme").first().click(),
  Combobox: (p) => p.locator("#ornek .sira .dugme").last().click(), DatePicker: (p) => p.locator("#ornek .sira .dugme").last().click(), ContextMenu: (p) => p.locator(".hedef").click({ button: "right" }),
  Tooltip: (p) => p.keyboard.press("Tab"), Toast: (p) => p.locator("#ornek .dugme").first().click(),
};
const axe = {}, hydration = {};
if (!yalniz) await havuz(KUMELER.flatMap((kume) => BILESENLER.map((b) => async () => {
  const o = await sayfa(kume, b, "", "masa");
  try {
    const calistir = async (hal) => {
      await o.p.evaluate(axeKodu);
      const r = await o.p.evaluate(async () => { const r = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"], resultTypes: ["violations", "incomplete"] }); const kisa = (l) => l.map((v) => ({ kural: v.id, wcag: v.tags.some((t) => /^wcag\d/.test(t)), etki: v.impact, ornek: v.nodes[0].html.slice(0, 160), sayi: v.nodes.length })); return { ihlal: kisa(r.violations), belirsiz: kisa(r.incomplete) }; });
      ((axe[b] ??= {})[kume] ??= {})[hal] = r;
    };
    await calistir("kapali");
    if (acici[b]) { await acici[b](o.p); await bekleKi(() => o.p.locator(".katman, .pencere, .cekmece, .ipucu, .bildirim, .acilan").last().isVisible().catch(() => false)); await bekle(80); await calistir("acik"); }
    const once = konsol[kume][b]?.size ?? 0; await o.git(b, "sunucu"); await bekle(60);
    const yeni = [...(konsol[kume][b] ?? [])].slice(once); if (yeni.length) (hydration[kume] ??= {})[b] = yeni;
  } finally { await o.c.close(); }
})));
await t.close(); await s.kapat(); rmSync(gecici, { recursive: true, force: true });

const sonuc = {
  tarih: new Date().toISOString().slice(0, 10), surumler: { "radix-ui": surum("radix-ui"), "react-aria-components": surum("react-aria-components"), react: surum("react"), "axe-core": surum("axe-core") },
  ortam: "Chromium (Playwright), geliştirme derlemesi, StrictMode. Dokunma: Pixel 7 öykünmesi, CDP dokunuş olayları. Gerçek cihaz değildir.",
  davranis: Object.fromEntries(testler.filter((x) => davranis[x.ad]).map((x) => [x.ad, davranis[x.ad]])),
  konsol: Object.fromEntries(Object.entries(konsol).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([b, m]) => [b, [...m]]))])),
  sunucuda: { denenen: `${KUMELER.length} küme × ${BILESENLER.length} bileşen × 2 dil`, hata: sunucuda }, hydration, axe, sureSaniye: Math.round((performance.now() - bas) / 100) / 10,
};
if (!yalniz) writeFileSync(path.join(KOK, "sonuc-davranis.json"), JSON.stringify(sonuc, null, 2));
const im = (x) => (x ? (x.gecti === null ? "bilgi" : x.gecti ? "geçti" : "KALDI") : "-");
for (const [ad, v] of Object.entries(sonuc.davranis)) { console.log(`\n${ad}`); for (const k of KUMELER) if (v[k]) console.log(`  ${k.padEnd(14)} ${im(v[k]).padEnd(6)} ${v[k].not}${v[k].deneme > 1 ? " (2. deneme)" : ""}`); }
if (!yalniz) {
  console.log("\nKonsol"); console.log(JSON.stringify(sonuc.konsol, null, 1)); console.log("Sunucuda", JSON.stringify(sunucuda), "hydration", JSON.stringify(hydration));
  console.log("\naxe (ihlal)"); for (const b of BILESENLER) for (const k of KUMELER) for (const [hal, r] of Object.entries(axe[b]?.[k] ?? {})) if (r.ihlal.length) console.log(`  ${b} ${k} ${hal}: ${r.ihlal.map((v) => `${v.kural}${v.wcag ? " (WCAG)" : ""}`).join(", ")}`);
}
console.log(`\n${sonuc.sureSaniye} sn`);
