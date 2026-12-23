// Üç ana ölçümün dışında kalan küçük denemeler: dokununca açılma süresi, oynayan parmakla basış, React Aria metinlerini değiştirme, yazılan satır sayısı.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { LocalizedStringDictionary } from "@internationalized/string";
import { getLocalizationScript } from "react-aria-components/i18n";
import tr from "./node_modules/react-aria-components/i18n/tr-TR.mjs";
import { BILESENLER, MATRIS_DISI, derle, disaAktar, matris } from "./ortak-derleme.mjs";
import { chromium, davranisGirisi, sunucuAc } from "./ortak-tarayici.mjs";
import { basisSayisi, bekle, cizgi, dokun, parmak, temizle, yaz } from "./testler/araclar.mjs";

const s = await sunucuAc(["radix", "aria", "karma-radix"], { giris: davranisGirisi });
const t = await chromium.launch();
const sonuc = { tarih: new Date().toISOString().slice(0, 10), acilmaMs: {}, oynayanParmak: {}, metin: {}, satir: {}, ekranOkuyucuNotu: {} };

// 1. Telefon görünümünde dokunuştan katmanın görünmesine. Tarayıcıda ekran klavyesi yok; React Aria Combobox klavyeyi 600 ms bekler.
for (const kume of ["radix", "aria"]) for (const ornek of ["Combobox", "Select", "Popover", "DropdownMenu"]) {
  const c = await t.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 640 } });
  const p = await c.newPage(), cdp = await c.newCDPSession(p);
  await p.goto(`${s.adres}/${kume}?ornek=${ornek}`); await bekle(200);
  await p.evaluate(() => document.addEventListener("pointerdown", () => {
    const t0 = performance.now();
    const bak = () => {
      const e = [...document.querySelectorAll(".katman")].at(-1), sure = performance.now() - t0;
      if (e && Number(getComputedStyle(e).opacity) > 0.99) (window.__sureler ??= []).push(Math.round(sure)); else if (sure < 2000) requestAnimationFrame(bak);
    };
    bak();
  }, true));
  for (let i = 0; i < 3; i++) { await dokun(cdp, p.locator("#ornek .dugme").first()); await bekle(1100); await p.keyboard.press("Escape"); await bekle(300); }
  (sonuc.acilmaMs[ornek] ??= {})[kume] = await p.evaluate(() => window.__sureler);
  await c.close();
}

// 2. Parmak düğmenin içinde 40 px oynarsa basış sayılır mı? 220 × 120 px düğme, üç touch-action değeri.
// Ek: parmak düğmenin içinde kalktı ama tarayıcı click göndermediyse basış yine sayılır.
const ekle = () => {
  const d = document.querySelector("#ornek .dugme"); let bas = null;
  d.addEventListener("pointerdown", (e) => { bas = e.pointerType === "touch" ? e.pointerId : null; });
  for (const ad of ["pointercancel", "click"]) d.addEventListener(ad, () => { bas = null; });
  addEventListener("pointerup", (e) => {
    if (e.pointerId !== bas) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) bas = null;
    else setTimeout(() => { if (bas === e.pointerId) { bas = null; d.click(); } }, 30);
  });
};
for (const [ad, kume, ek] of [["yerel", "karma-radix", false], ["yerel + ek", "karma-radix", true], ["React Aria", "aria", false]]) for (const deger of ["auto", "pan-y", "none"]) {
  const c = await t.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 640 } });
  const p = await c.newPage(), cdp = await c.newCDPSession(p);
  await p.goto(`${s.adres}/${kume}?ornek=Button`); await bekle(150);
  await p.addStyleTag({ content: `#ornek .dugme { touch-action: ${deger}; min-width: 220px; min-height: 120px; } body { min-height: 2000px; }` });
  if (ek) await p.evaluate(ekle);
  const r = await p.locator("#ornek .dugme").first().boundingBox(), m = [r.x + r.width / 2 - 20, r.y + r.height / 2 - 20];
  const dene = async (dx, dy) => { await temizle(p); await p.evaluate(() => scrollTo(0, 0)); await parmak(cdp, cizgi(m, [m[0] + dx, m[1] + dy], 6)); await bekle(150); return basisSayisi(p, "basis"); };
  (sonuc.oynayanParmak[ad] ??= {})[deger] = { düz: await dene(0, 0), yatay: await dene(40, 0), dikey: await dene(0, 40), dışarı: await dene(260, 0) };
  await c.close();
}

// 3. React Aria'nın hazır Türkçe metni genel sözlükle değişiyor mu? Sözlük, paket yüklenmeden önce sayfaya konur.
const sozluk = Object.fromEntries(Object.entries(tr).map(([paket, m]) => [paket, { ...m }]));
sozluk["@react-aria/combobox"].countAnnouncement = (a, f) => `${f.number(a.optionCount)} sonuç`;
for (const [ad, betik] of [["hazir", null], ["bizim", getLocalizationScript("tr-TR", new LocalizedStringDictionary({ "tr-TR": sozluk }, "tr-TR"))]]) {
  const c = await t.newContext(); if (betik) await c.addInitScript({ content: betik });
  const p = await c.newPage(), cdp = await c.newCDPSession(p);
  await p.goto(`${s.adres}/aria?ornek=Combobox`); await bekle(200); await p.locator("#ornek input").first().focus(); await yaz(cdp, "ş"); await bekle(400);
  sonuc.metin[ad] = await p.evaluate(() => [...document.querySelectorAll("[aria-live]")].map((e) => e.textContent.trim()).filter(Boolean).join(" | "));
  await c.close();
}
await t.close(); await s.kapat();

// 4. Eşit sayım: davranış katmanına değen bileşenlerin derlemesine giren bütün kendi dosyalarımız. Boş ve yorum satırları sayılmaz.
const DEGEN = BILESENLER.filter((b) => !MATRIS_DISI.includes(b));
const satirSay = (y) => readFileSync(y, "utf8").split("\n").filter((x) => x.trim() && !x.trim().startsWith("//")).length;
sonuc.satir = { ne: `Davranış katmanına değen ${DEGEN.length} bileşen için bizim yazdığımız dosyaların toplam satırı`, bilesen: DEGEN };
for (const yol of ["aria", "aria-el", "radix-paket", "radix"]) {
  const { meta } = await derle(DEGEN.map(disaAktar(matris(yol))).join("\n"), { meta: true });
  const dosyalar = Object.keys(meta.inputs).filter((x) => !x.includes("node_modules") && /(^|\/)src\//.test(x));
  sonuc.satir[yol] = { satir: dosyalar.reduce((n, y) => n + satirSay(y), 0), dosya: dosyalar.length };
}

// 5. Yayımlanan kodda ekran okuyucu adı geçen satır (VoiceOver, TalkBack, NVDA, JAWS). Kalite ölçüsü değil, özel yol yazılıp yazılmadığının izi.
const gez = (d) => readdirSync(d, { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? gez(`${d}/${x.name}`) : x.name.endsWith(".mjs") ? [`${d}/${x.name}`] : []));
const iz = (l) => l.reduce((n, y) => n + readFileSync(y, "utf8").split("\n").filter((x) => /voiceover|talkback|nvda|jaws/i.test(x)).length, 0);
sonuc.ekranOkuyucuNotu = { radix: iz(readdirSync("node_modules/@radix-ui").map((x) => `node_modules/@radix-ui/${x}/dist/index.mjs`).filter((y) => { try { readFileSync(y); return true; } catch { return false; } })), aria: iz(["react-aria", "react-aria-components", "react-stately"].flatMap((k) => gez(`node_modules/${k}/dist/private`))) };

writeFileSync("sonuc-ek.json", JSON.stringify(sonuc, null, 2));
console.log(JSON.stringify(sonuc, null, 1));
