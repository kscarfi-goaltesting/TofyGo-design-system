// Ölçümü denetleyen ikinci bir ajanın bulduğu açıklar, dört kümede yeniden koşar. Sonuç: sonuc-denetim.json
import { writeFileSync } from "node:fs";
import path from "node:path";
import { BILESENLER, KOK, YEREL, boyut, derle, disaAktar, kb } from "./ortak-derleme.mjs";
import { chromium, davranisGirisi, devices, sunucuAc } from "./ortak-tarayici.mjs";
import { agacta, basisSayisi, bekle, bekleKi, dokun, orta, parmak, sonDeger, yaz } from "./testler/araclar.mjs";

const KUMELER = ["radix", "aria", "karma-radix", "karma-aria"];
const s = await sunucuAc([...KUMELER, "karisik"], { giris: (k) => (k === "karisik" ? 'import "./src/demo/karisik.jsx";' : davranisGirisi(k)) });
const t = await chromium.launch();
const sonuc = { tarih: new Date().toISOString().slice(0, 10), disinaDokunma: {}, yenidenEnter: {}, kapanistanSonraKaymaMs: {}, icIce: {}, esitIs: {} };
const gorunur = (p, q = ".katman") => p.locator(q).last().isVisible().catch(() => false);
async function sayfa(kume, sorgu, dokunmatik = false) {
  const c = await t.newContext(dokunmatik ? { ...devices["Pixel 7"], locale: "tr-TR" } : { viewport: { width: 1000, height: 900 }, locale: "tr-TR" });
  const p = await c.newPage(); p.setDefaultTimeout(3000);
  await p.goto(`${s.adres}/${kume}?${sorgu}`); await p.locator("main *").first().waitFor({ state: "attached" }); await bekle(120);
  return { p, c, cdp: await c.newCDPSession(p) };
}
const tetik = (p, o) => (["Combobox", "DatePicker"].includes(o) ? p.locator("#ornek .sira .dugme").last() : p.locator("#ornek .dugme").first());

// 1. Açık katmanın dışına dokunmak: katman kapanmalı, alttaki düğme basılmamalı.
for (const o of ["Popover", "Select", "DropdownMenu", "Combobox", "DatePicker"]) for (const k of KUMELER) {
  const { p, c, cdp } = await sayfa(k, `ornek=${o}`, true);
  await p.addStyleTag({ content: "#arka{position:fixed;bottom:20px;right:20px}" });
  await dokun(cdp, tetik(p, o)); await bekleKi(() => gorunur(p)); await bekle(900);
  await parmak(cdp, [await orta(p.locator("#arka"))]); await bekle(400);
  (sonuc.disinaDokunma[o] ??= {})[k] = { kapandi: !(await gorunur(p)), alttakiBasildi: await basisSayisi(p, "arka") };
  await c.close();
}

// 2. Combobox: "ş" yazıp Şişli seçilir, liste ok tuşuyla yeniden açılıp Enter'a basılır. Değer değişmemeli.
for (const k of KUMELER) {
  const { p, c, cdp } = await sayfa(k, "ornek=Combobox");
  const g = p.locator("#ornek .giris"); await g.focus(); await yaz(cdp, "ş"); await bekle(250);
  const vurgulu = () => p.evaluate(() => document.getElementById(document.querySelector("#ornek .giris").getAttribute("aria-activedescendant"))?.textContent ?? null);
  for (let i = 0; i < 8 && (await vurgulu()) !== "Şişli"; i++) { await p.keyboard.press("ArrowDown"); await bekle(40); }
  await p.keyboard.press("Enter"); await bekle(200);
  const once = await g.inputValue();
  await p.keyboard.press("ArrowDown"); await bekle(200); await p.keyboard.press("Enter"); await bekle(200);
  sonuc.yenidenEnter[k] = { once, sonra: await g.inputValue(), degismedi: once === "Şişli" && (await g.inputValue()) === once };
  await c.close();
}

// 3. 280 ms'lik gerçek çıkış süresiyle, Escape'ten sonra sayfanın ilk kaydığı an.
for (const o of ["Dialog", "Select", "DropdownMenu"]) for (const k of ["karma-radix", "karma-aria"]) {
  const l = [];
  for (let i = 0; i < 5; i++) {
    const { p, c } = await sayfa(k, `ornek=${o}&uzun&sure=280`);
    await p.mouse.click(...(await orta(p.locator("#ornek .dugme").first()))); await bekle(450);
    await p.evaluate(() => {
      const y0 = scrollY; let bas = null; window.__kaydi = null;
      addEventListener("keydown", (e) => { if (e.key === "Escape") bas = performance.now(); }, true);
      const bak = () => { if (bas && window.__kaydi === null && scrollY !== y0) window.__kaydi = performance.now() - bas; requestAnimationFrame(bak); }; bak();
    });
    await p.mouse.move(980, 700); await p.keyboard.press("Escape");
    for (let j = 0; j < 45; j++) { await p.mouse.wheel(0, 30); await bekle(12); }
    l.push(Math.round((await p.evaluate(() => window.__kaydi)) ?? -1)); await c.close();
  }
  (sonuc.kapanistanSonraKaymaMs[o] ??= {})[k] = l;
}

// 4. İki kütüphane iç içe: pencere birinden, içindeki katman ötekinden.
for (const [dis, ic] of [["radix", "radix"], ["aria", "aria"], ["radix", "aria"], ["aria", "radix"]]) {
  const r = {};
  const dene = async (ad, f) => {
    const { p, c, cdp } = await sayfa("karisik", `dis=${dis}&ic=${ic}`);
    try { await p.getByRole("button", { name: "Aç", exact: true }).click(); await bekleKi(() => gorunur(p, ".pencere")); await bekle(120); r[ad] = Boolean(await f(p, cdp)) && (await gorunur(p, ".pencere")); } catch { r[ad] = false; }
    await c.close();
  };
  const okunan = async (cdp, rol) => (await agacta(cdp)).filter((n) => n.rol === rol).length;
  await dene("Select fareyle", async (p, cdp) => { await p.locator(".pencere .dugme").first().click(); await bekleKi(() => gorunur(p, ".liste")); await bekle(120); const n = await okunan(cdp, "option"); await p.locator(".liste [role=option]").filter({ hasText: "İzmir" }).click(); await bekle(150); return n > 0 && (await sonDeger(p, "select")); });
  await dene("Select klavyeyle", async (p) => { await p.locator(".pencere .dugme").first().focus(); await p.keyboard.press("Enter"); await bekle(200); for (const x of ["ArrowDown", "ArrowDown", "Enter"]) { await p.keyboard.press(x); await bekle(40); } await bekle(150); return sonDeger(p, "select"); });
  await dene("Popover içindeki alana yazma", async (p) => { await p.locator(".pencere").getByRole("button", { name: "Seçenekler" }).click(); await bekleKi(() => gorunur(p)); await bekle(150); await p.locator(".katman input").click(); await p.keyboard.type("abc"); return (await p.locator(".katman input").inputValue()) === "abc"; });
  await dene("DatePicker takvimi", async (p) => { await p.locator(".pencere .alan").filter({ hasText: "Tarih" }).locator(".dugme").last().click(); await bekleKi(() => gorunur(p, ".katman .takvim")); await bekle(200); await p.keyboard.press("ArrowRight"); await p.keyboard.press("Enter"); await bekle(200); return sonDeger(p, "tarih"); });
  await dene("Combobox", async (p, cdp) => { const g = p.locator(".pencere [role=combobox]").last(); await g.click(); await yaz(cdp, "ş"); await bekle(250); const n = await okunan(cdp, "option"); await p.keyboard.press("ArrowDown"); await p.keyboard.press("Enter"); await bekle(150); return n > 0 && (await sonDeger(p, "combobox")); });
  await dene("Escape yalnızca üsttekini kapatır", async (p) => { await p.locator(".pencere .dugme").first().click(); await bekleKi(() => gorunur(p, ".liste")); await bekle(120); await p.keyboard.press("Escape"); await bekle(200); return !(await gorunur(p, ".liste")); });
  sonuc.icIce[`pencere ${dis}, içindeki ${ic}`] = { gecen: Object.values(r).filter(Boolean).length, toplam: Object.keys(r).length, ayrinti: r };
}
await t.close(); await s.kapat();

// 5. Eşit iş: Radix'te karşılığı olmayan beş bileşen iki taraftan da çıkarılınca kalan 25.
const BES = ["Calendar", "Combobox", "DatePicker", "TagInput", "TimePicker"], BIZIM = ["NumberInput", "PinInput", "FileUpload"];
const EK = { radix: ["radix-duzeltme", ["ContextMenu", "Dialog", "DropdownMenu", "Popover", "RangeSlider", "Select", "Sheet", "Slider", "Tooltip"]], aria: ["karma-aria", ["RangeSlider", "Select", "Sheet", "Slider", "Toast", "Toolbar", "Tooltip"]] };
const yol = (kut) => (b) => (YEREL.includes(b) || b === "Table" ? "yerel" : BIZIM.includes(b) ? "el-yazimi" : EK[kut][1].includes(b) ? EK[kut][0] : kut);
for (const kut of ["radix", "aria"]) {
  const b = boyut((await derle(BILESENLER.filter((x) => !BES.includes(x)).map(disaAktar(yol(kut))).join("\n"))).kod);
  sonuc.esitIs[kut] = { bilesen: BILESENLER.length - BES.length, gzipKB: kb(b.gzip), brotliKB: kb(b.brotli) };
}

writeFileSync(path.join(KOK, "sonuc-denetim.json"), JSON.stringify(sonuc, null, 2));
console.log("Dışına dokununca alttaki düğme kaç kez basıldı"); for (const [o, v] of Object.entries(sonuc.disinaDokunma)) console.log(" ", o.padEnd(14), KUMELER.map((k) => `${k} ${v[k].alttakiBasildi}${v[k].kapandi ? "" : " (açık kaldı)"}`).join(" | "));
console.log("Combobox, yeniden açıp Enter"); for (const [k, v] of Object.entries(sonuc.yenidenEnter)) console.log(" ", k.padEnd(14), `${v.once} → ${v.sonra}`);
console.log("Kapanıştan sonra ilk kayma (ms)"); for (const [o, v] of Object.entries(sonuc.kapanistanSonraKaymaMs)) for (const [k, l] of Object.entries(v)) console.log(" ", o.padEnd(14), k.padEnd(12), l.join(", "));
console.log("İç içe"); for (const [ad, v] of Object.entries(sonuc.icIce)) console.log(" ", ad.padEnd(34), `${v.gecen}/${v.toplam}`, Object.entries(v.ayrinti).filter(([, x]) => !x).map(([x]) => x).join(", "));
console.log("Eşit iş, 25 bileşen", JSON.stringify(sonuc.esitIs));
