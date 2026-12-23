// Testlerin ortak parçaları: gerçek dokunuş, gerçek Türkçe tuş, erişilebilirlik ağacı, kare kare örnekleme.
export const bekle = (ms) => new Promise((c) => setTimeout(c, ms));
export const bekleKi = async (f, ms = 1500) => {
  const son = performance.now() + ms;
  for (;;) { const s = await f(); if (s) return s; if (performance.now() > son) return s; await bekle(20); }
};
export const orta = async (l) => { const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
export const cizgi = (a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);

// Tek parmak: yol boyunca gider. once: ilk noktada bekleme (uzun basış).
export async function parmak(cdp, yol, { once = 0, ara = 16, sonra = 0, birak = true } = {}) {
  const n = ([x, y]) => [{ x, y, id: 1, radiusX: 12, radiusY: 12, force: 1 }];
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: n(yol[0]) });
  await bekle(once);
  for (const p of yol.slice(1)) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: n(p) }); await bekle(ara); }
  await bekle(sonra);
  if (birak) await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}
export const dokun = async (cdp, l) => parmak(cdp, [await orta(l)]);

// Türkçe Q klavyede harfin yeri. Metin ve tuş adı gerçek klavyedeki gibi gider.
const yer = { ı: "KeyI", I: "KeyI", i: "Quote", İ: "Quote", ş: "Semicolon", Ş: "Semicolon", ğ: "BracketLeft", ç: "Period", ö: "Comma", ü: "BracketRight" };
export async function yaz(cdp, metin, ara = 25) {
  for (const h of metin) {
    const o = { key: h, code: yer[h] ?? `Key${h.toUpperCase()}`, windowsVirtualKeyCode: h.toUpperCase().charCodeAt(0) & 255 };
    await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", text: h, unmodifiedText: h, ...o });
    await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", ...o });
    await bekle(ara);
  }
}

// Ekran okuyucunun gördüğü ağaç
export async function agacta(cdp) {
  const { nodes } = await cdp.send("Accessibility.getFullAXTree");
  return nodes.filter((n) => !n.ignored).map((n) => ({ rol: n.role?.value, ad: n.name?.value ?? "", ...Object.fromEntries((n.properties ?? []).map((p) => [p.name, p.value.value])) }));
}
export const basisSayisi = (p, ad) => p.evaluate((ad) => window.__olaylar.filter((o) => o.ad === ad).length, ad);
export const sonDeger = (p, ad = "deger") => p.evaluate((ad) => window.__olaylar.filter((o) => o.ad === ad).at(-1)?.deger, ad);
export const temizle = (p) => p.evaluate(() => { window.__olaylar.length = 0; });
export const odak = (p) => p.evaluate(() => { const e = document.activeElement; return { etiket: e.tagName.toLowerCase(), rol: e.getAttribute("role"), metin: (e.getAttribute("aria-label") ?? e.labels?.[0]?.textContent ?? e.textContent ?? "").trim().slice(0, 40) }; });

// Her karede katmanın opaklığını ve arka planın durumunu yazar.
export const izle = (p, katman) => p.evaluate((katman) => {
  const t0 = performance.now();
  const k = (window.__kareler = []);
  window.__izle = true;
  const kare = () => {
    if (!window.__izle) return;
    const el = [...document.querySelectorAll(katman)].at(-1);
    const arka = document.getElementById("arka"), h = getComputedStyle(document.documentElement), b = getComputedStyle(document.body);
    k.push({
      t: performance.now() - t0, var: !!el, op: el ? Number(getComputedStyle(el).opacity) : null, kapaniyor: el ? el.dataset.state === "closed" || "exiting" in el.dataset : null,
      gizli: !!arka.closest("[aria-hidden=true],[inert]"), kilit: h.overflowY === "hidden" || b.overflowY === "hidden", tiklanmaz: b.pointerEvents === "none",
      odak: document.activeElement === document.body ? "body" : document.activeElement.closest(katman) ? "katman" : "sayfa",
    });
    requestAnimationFrame(kare);
  };
  kare();
}, katman);
export const kareler = (p) => p.evaluate(() => { window.__izle = false; return window.__kareler; });
