// Her test bir kez yazılır, her kümede aynı koşar. Dönen: { gecti: true | false | null, not }
import { agacta, basisSayisi, bekle, bekleKi, cizgi, dokun, izle, kareler, odak, orta, parmak, sonDeger, temizle, yaz } from "./araclar.mjs";

const KATMAN = ".katman, .pencere, .cekmece";
const ac = (p) => p.locator("#ornek .dugme").first();
const gorunur = (p, s = KATMAN) => p.locator(s).last().isVisible().catch(() => false);
const icinde = (p, s) => p.evaluate((s) => !!document.activeElement.closest(s), s);
const testler = [];
const HEPSI = ["radix", "aria", "karma-radix", "karma-aria", "karma-aria-el"];
const test = (ad, ornek, kos, ek = {}) => testler.push({ ad, ornek, kos, ortam: "masa", kumeler: HEPSI, ...ek });
const dokunma = (ad, ornek, kos, ek = {}) => test(ad, ornek, kos, { ortam: "dokunma", ...ek });

// ---------- Basış ----------
test("Basış: fareyle dışarı kayınca sayılmaz", "Button", async ({ p }) => {
  const [x, y] = await orta(ac(p));
  await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + 200, { steps: 5 }); await p.mouse.up();
  const disari = await basisSayisi(p, "basis");
  await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + 200, { steps: 5 }); await p.mouse.move(x, y, { steps: 5 }); await p.mouse.up();
  const donus = (await basisSayisi(p, "basis")) - disari;
  return { gecti: disari === 0, not: `dışarıda bırakınca ${disari}, geri dönüp bırakınca ${donus} basış` };
});
dokunma("Basış: parmak dışarı kayınca sayılmaz", "Button", async ({ p, cdp }) => {
  const m = await orta(ac(p));
  await parmak(cdp, cizgi(m, [m[0], m[1] + 200])); await bekle(150);
  const n = await basisSayisi(p, "basis");
  return { gecti: n === 0, not: `${n} basış` };
});
dokunma("Basış: 900 ms uzun basış ve hızlı çift dokunuş", "Button", async ({ p, cdp }) => {
  const m = await orta(ac(p));
  await parmak(cdp, [m], { once: 900 }); await bekle(150);
  const uzun = await basisSayisi(p, "basis"); await temizle(p); await bekle(500);
  await parmak(cdp, [m]); await bekle(90); await parmak(cdp, [m]); await bekle(150);
  const cift = await basisSayisi(p, "basis");
  return { gecti: uzun === 1 && cift === 2, not: `uzun basış ${uzun}, çift dokunuş ${cift} basış` };
});
dokunma("Basış: parmak düğmenin içinde 40 px oynarsa", "Button", async ({ p, cdp }) => {
  await p.addStyleTag({ content: "#ornek .dugme{width:300px;height:64px}" });
  const m = await orta(ac(p));
  await parmak(cdp, cizgi([m[0] - 6, m[1]], [m[0] + 6, m[1]], 4)); await bekle(150);
  const az = await basisSayisi(p, "basis"); await temizle(p); await bekle(400);
  await parmak(cdp, cizgi([m[0] - 20, m[1]], [m[0] + 20, m[1]])); await bekle(150);
  const cok = await basisSayisi(p, "basis");
  return { gecti: null, not: `12 px oynayınca ${az}, 40 px oynayınca ${cok} basış` };
});
for (const [ornek, sec] of [["DropdownMenu"], ["Select"], ["Popover"], ["Dialog"], ["Combobox", "#ornek .sira .dugme"], ["DatePicker", "#ornek .sira .dugme"]])
  dokunma(`Kaydırma ${ornek} tetikleyicisinde başlayınca açılmaz`, ornek, async ({ p, cdp }) => {
    const m = await orta(sec ? p.locator(sec).last() : ac(p));
    await parmak(cdp, cizgi(m, [m[0], m[1] - 150])); await bekle(300);
    const [acik, y] = [await p.locator(KATMAN).count(), await p.evaluate(() => Math.round(scrollY))];
    return { gecti: acik === 0 && y > 50, not: `${acik ? "açıldı" : "açılmadı"}, sayfa ${y} px kaydı` };
  }, { sorgu: "uzun" });

// ---------- Dialog ----------
test("Dialog: odak içeri girer ve içeride döner", "Dialog", async ({ p }) => {
  await ac(p).focus(); await p.keyboard.press("Enter"); await bekleKi(() => icinde(p, ".pencere"));
  const ilk = await odak(p);
  const girdi = await icinde(p, ".pencere");
  let kacti = 0; const duraklar = new Set();
  for (const t of ["Tab", "Shift+Tab"]) for (let i = 0; i < 8; i++) { await p.keyboard.press(t); if (!(await icinde(p, ".pencere"))) kacti++; duraklar.add((await odak(p)).etiket); }
  return { gecti: girdi && kacti === 0, not: `ilk odak ${ilk.etiket}${ilk.rol ? `[role=${ilk.rol}]` : ""}, 16 Tab'da ${kacti} kaçış` };
});
test("Dialog: Escape kapatır, odak tetikleyiciye döner", "Dialog", async ({ p }) => {
  await ac(p).focus(); await p.keyboard.press("Enter"); await bekleKi(() => icinde(p, ".pencere"));
  await p.keyboard.press("Escape"); await bekleKi(async () => !(await gorunur(p)));
  await bekle(60);
  const kapandi = !(await gorunur(p)), donen = await p.evaluate(() => document.activeElement === document.querySelector("#ornek .dugme"));
  return { gecti: kapandi && donen, not: `${kapandi ? "kapandı" : "kapanmadı"}, odak ${donen ? "tetikleyicide" : (await odak(p)).etiket}` };
});
const arkaPlan = async ({ p, cdp }) => {
  await ac(p).click(); await bekleKi(() => gorunur(p)); await bekle(80);
  const a = await agacta(cdp);
  const arka = a.some((n) => n.rol === "button" && n.ad.startsWith("Arka plan")), pencere = a.find((n) => n.rol === "dialog");
  const nasil = await p.evaluate(() => { const e = document.getElementById("arka").closest("[aria-hidden=true],[inert]"); return e ? (e.hasAttribute("inert") ? "inert" : "aria-hidden") : "yok"; });
  return { gecti: !arka && !!pencere?.ad, not: `arka plan ${arka ? "okunuyor" : "gizli"} (${nasil}), pencere adı "${pencere?.ad ?? "yok"}", modal ${pencere?.modal ?? "belirtilmemiş"}` };
};
test("Dialog: arka plan ekran okuyucudan gizli", "Dialog", arkaPlan);
test("Sheet: arka plan ekran okuyucudan gizli", "Sheet", arkaPlan);
const yerler = (p) => p.evaluate(() => ({ sabit: document.getElementById("sabit-sag").getBoundingClientRect().right, dugme: document.getElementById("arka").getBoundingClientRect().left, ana: document.querySelector("main").getBoundingClientRect().width, y: scrollY }));
test("Dialog: kaydırma kilidi, yer kayması yok (klasik kaydırma çubuğu)", "Dialog", async ({ p }) => {
  await p.addStyleTag({ content: "main{margin-inline:auto}" });
  const cubuk = await p.evaluate(() => innerWidth - document.documentElement.clientWidth);
  const once = await yerler(p);
  await ac(p).click(); await bekleKi(() => gorunur(p)); await bekle(80);
  const sonra = await yerler(p);
  await p.mouse.move(20, 300); await p.mouse.wheel(0, 400); await bekle(200);
  const kaydi = (await yerler(p)).y - sonra.y;
  const f = { sayfa: sonra.dugme - once.dugme, sabit: sonra.sabit - once.sabit };
  return { gecti: cubuk > 0 && kaydi === 0 && Math.abs(f.sayfa) < 1 && Math.abs(f.sabit) < 1, not: `çubuk ${cubuk} px, tekerlekle ${kaydi} px kaydı, sayfa ${f.sayfa.toFixed(1)} px, sabit üst şerit ${f.sabit.toFixed(1)} px oynadı` };
}, { sorgu: "uzun&sabit" });
dokunma("Dialog: dokunarak arka plan kaymaz", "Dialog", async ({ p, cdp }) => {
  await dokun(cdp, ac(p)); await bekleKi(() => gorunur(p)); await bekle(80);
  const y0 = await p.evaluate(() => scrollY);
  await parmak(cdp, cizgi([200, 780], [200, 600])); await bekle(150);
  const perdeden = (await p.evaluate(() => scrollY)) - y0;
  const acik = await gorunur(p);
  if (acik) { const m = await orta(p.locator(".pencere")); await parmak(cdp, cizgi(m, [m[0], m[1] - 180])); await bekle(150); }
  const pencereden = (await p.evaluate(() => scrollY)) - y0;
  return { gecti: perdeden === 0 && pencereden === 0, not: `perdeden ${perdeden} px, pencereden ${pencereden} px; perdede kaydırınca pencere ${acik ? "açık kaldı" : "kapandı"}` };
}, { sorgu: "uzun" });
dokunma("Dialog: dışına dokununca kapanır, alttaki düğme basılmaz", "Dialog", async ({ p, cdp }) => {
  const arka = await orta(p.locator("#arka"));
  await dokun(cdp, ac(p)); await bekleKi(() => gorunur(p)); await bekle(80);
  const dolu = await p.locator(".pencere").boundingBox();
  if (arka[1] > dolu.y && arka[1] < dolu.y + dolu.height) return { gecti: null, not: "pencere düğmeyi örtüyor, denenemedi" };
  await parmak(cdp, [arka]); await bekle(350);
  const [kapandi, n] = [!(await gorunur(p)), await basisSayisi(p, "arka")];
  return { gecti: kapandi && n === 0, not: `${kapandi ? "kapandı" : "kapanmadı"}, alttaki düğme ${n} kez basıldı` };
});

// ---------- Katman içinde katman ----------
test("Dialog içinde Select: seçince pencere açık kalır, Escape yalnızca listeyi kapatır", "DialogIcinde", async ({ p, cdp }) => {
  await ac(p).click(); await bekleKi(() => gorunur(p, ".pencere"));
  const t = p.locator(".pencere .dugme").first();
  await t.click(); await bekleKi(() => gorunur(p, ".liste")); await bekle(80);
  const okunan = (await agacta(cdp)).filter((n) => n.rol === "option").length;
  await p.getByRole("option", { name: "İzmir" }).click(); await bekle(150);
  const [deger, acik1] = [await sonDeger(p), await gorunur(p, ".pencere")];
  await t.focus(); await p.keyboard.press("Enter"); await bekleKi(() => gorunur(p, ".liste"));
  await p.keyboard.press("Escape"); await bekle(200);
  const [liste, acik2, geri] = [await gorunur(p, ".liste"), await gorunur(p, ".pencere"), await t.evaluate((e) => e === document.activeElement)];
  return { gecti: deger === "izmir" && acik1 && !liste && acik2 && geri && okunan === 9, not: `${okunan} seçenek okunuyor, değer ${deger}, pencere ${acik1 && acik2 ? "açık kaldı" : "kapandı"}, odak ${geri ? "Select'e döndü" : "dönmedi"}` };
});
test("Dialog içinde Popover: içi kullanılır, Escape yalnızca onu kapatır", "DialogIcinde", async ({ p, cdp }) => {
  await ac(p).click(); await bekleKi(() => gorunur(p, ".pencere"));
  const t = p.locator(".pencere .dugme").nth(1);
  await t.click(); await bekleKi(() => gorunur(p, ".katman")); await bekle(80);
  const okunan = (await agacta(cdp)).some((n) => n.rol === "button" && n.ad === "Devam et");
  await p.locator(".katman .dugme").first().click(); await bekle(60);
  const ic = await basisSayisi(p, "ic");
  await p.keyboard.press("Escape"); await bekle(200);
  const [kat, pen, geri] = [await gorunur(p, ".katman"), await gorunur(p, ".pencere"), await t.evaluate((e) => e === document.activeElement)];
  return { gecti: okunan && ic === 1 && !kat && pen && geri, not: `iç düğme ${okunan ? "okunuyor" : "gizli"}, ${ic} basış, pencere ${pen ? "açık kaldı" : "kapandı"}, odak ${geri ? "tetikleyiciye döndü" : "dönmedi"}` };
});

// ---------- Türkçe harf ----------
const TURKCE = [["is", "İstanbul"], ["istanbul", "İstanbul"], ["iz", "İzmir"], ["ı", "Iğdır"], ["ış", "Işık Köyü"], ["ışık", "Işık Köyü"], ["İs", "İstanbul"], ["IŞIK", "Işık Köyü"], ["şi", "Şişli"], ["ça", "Çanakkale"], ["üs", "Üsküdar"]];
const INGILIZCE_KLAVYE = [["istanbul", "İstanbul"], ["isik", "Işık Köyü"], ["sisli", "Şişli"], ["canak", "Çanakkale"], ["usku", "Üsküdar"]];
const ozet = (s) => { const k = s.filter((x) => !x.iyi); return { gecti: k.length === 0, not: `${s.length - k.length}/${s.length} doğru${k.length ? `. Bulunamayan: ${k.map((x) => `"${x.yazilan}" → ${x.bulunan}`).join(", ")}` : ""}` }; };
const yazarakSec = (liste) => async ({ p, cdp }) => {
  const s = [];
  for (const [yazilan, beklenen] of liste) {
    await ac(p).focus(); await p.keyboard.press("Enter"); await bekleKi(() => gorunur(p, ".liste")); await bekle(40);
    await yaz(cdp, yazilan); await bekle(40);
    const bulunan = (await odak(p)).metin;
    s.push({ yazilan, bulunan: bulunan === "Ankara" ? "yerinde kaldı" : bulunan, iyi: bulunan === beklenen });
    await p.keyboard.press("Escape"); await bekleKi(async () => !(await gorunur(p, ".liste")));
    await bekle(30);
  }
  return ozet(s);
};
test("Select yazarak seçme: Türkçe klavye, Türkçe arayüz", "Select", yazarakSec(TURKCE));
test("Select yazarak seçme: Türkçe klavye, İngilizce arayüz", "Select", yazarakSec(TURKCE), { sorgu: "dil=en" });
test("Select yazarak seçme: İngilizce klavye, Türkçe arayüz", "Select", yazarakSec(INGILIZCE_KLAVYE));
test("Select kapalıyken yazarak seçme", "Select", async ({ p, cdp }) => {
  const s = [];
  for (const [yazilan, beklenen] of [["ışık", "Işık Köyü"], ["istanbul", "İstanbul"], ["şi", "Şişli"]]) {
    await ac(p).focus(); await yaz(cdp, yazilan); await bekle(60);
    const bulunan = (await ac(p).textContent()).trim(); s.push({ yazilan, bulunan, iyi: bulunan === beklenen }); await bekle(1100);
  }
  return ozet(s);
});
const suzme = (liste) => async ({ p, cdp }) => {
  const s = [];
  const giris = p.locator("#ornek .giris");
  for (const [yazilan, beklenen] of liste) {
    await giris.focus(); await giris.fill(""); await yaz(cdp, yazilan); await bekle(120);
    const bulunan = await p.locator("[role=option]").allTextContents();
    s.push({ yazilan, bulunan: bulunan.join("+") || "boş", iyi: bulunan.includes(beklenen) });
    await p.keyboard.press("Escape"); await bekle(60);
  }
  return ozet(s);
};
test("Combobox süzme: bizim ortak süzgeç, iki klavye", "Combobox", suzme([...TURKCE, ...INGILIZCE_KLAVYE.slice(1)]));
test("Combobox süzme: React Aria'nın hazır süzgeci, iki klavye", "ComboboxHazirSuzgec", suzme([...TURKCE, ...INGILIZCE_KLAVYE.slice(1)]), { kumeler: ["aria"] });
test("Combobox: klavyeyle seçme, sonuç sayısı duyurusu", "Combobox", async ({ p, cdp }) => {
  await p.locator("#ornek .giris").focus(); await yaz(cdp, "ş"); await bekle(150);
  const n = await p.locator("[role=option]").count();
  const duyuru = await p.evaluate(() => [...document.querySelectorAll("[role=status],[role=log],[aria-live]")].map((e) => e.textContent.trim()).filter(Boolean).join(" | "));
  await p.keyboard.press("ArrowDown"); await bekle(40);
  const etkin = await p.evaluate(() => { const i = document.querySelector("#ornek .giris"); return document.getElementById(i.getAttribute("aria-activedescendant"))?.textContent ?? null; });
  await p.keyboard.press("Enter"); await bekle(100);
  const [yazi, d] = [await p.locator("#ornek .giris").inputValue(), await sonDeger(p)];
  return { gecti: n > 0 && !!etkin && yazi === etkin && !!d, not: `"ş" için ${n} sonuç, etkin seçenek "${etkin}", alan "${yazi}", duyuru: ${duyuru || "yok"}` };
});

// ---------- Kaydırıcı ----------
test("Slider: klavye", "Slider", async ({ p }) => {
  const s = p.getByRole("slider"); await s.focus();
  const oku = async () => Number(await s.evaluate((e) => e.getAttribute("aria-valuenow") ?? e.value));
  const d = [];
  for (const t of ["ArrowRight", "ArrowLeft", "PageUp", "Home", "End"]) { await p.keyboard.press(t); await bekle(30); d.push(await oku()); }
  return { gecti: d.join() === "51,50,60,0,100", not: `sağ, sol, PageUp, Home, End: ${d.join(", ")}` };
});
dokunma("Slider: parmakla sürükleme", "Slider", async ({ p, cdp }) => {
  const m = await orta(p.locator(".topuz"));
  await parmak(cdp, cizgi(m, [m[0] + 80, m[1]], 16)); await bekle(80);
  const [d, n] = [await sonDeger(p), await basisSayisi(p, "deger")];
  return { gecti: d > 65 && d < 90 && n > 5, not: `50 → ${d}, ${n} ara değer` };
}, { sorgu: "uzun" });
dokunma("Slider: üstünden dikey kaydırma", "Slider", async ({ p, cdp }) => {
  const r = await p.locator(".ray").boundingBox(); const m = [r.x + r.width * 0.85, r.y + r.height / 2];
  await parmak(cdp, cizgi(m, [m[0], m[1] - 150])); await bekle(200);
  const [y, d] = [await p.evaluate(() => Math.round(scrollY)), (await sonDeger(p)) ?? 50];
  // Kaydırmadan sonra kaydırıcı hâlâ sürüklenir mi?
  await p.locator(".ray").scrollIntoViewIfNeeded(); await bekle(200);
  const q = await p.locator(".ray").boundingBox(), n = (o) => [q.x + q.width * o, q.y + q.height / 2];
  await parmak(cdp, cizgi(n(0.5), n(0.2))); await bekle(100); const s = await sonDeger(p);
  return { gecti: y > 50 && d === 50 && Math.abs(s - 20) < 8, not: `sayfa ${y} px kaydı, değer ${d === 50 ? "50'de kaldı" : `50 → ${d}`}; sonraki sürükleme ${s}` };
}, { sorgu: "uzun" });
test("RangeSlider: topuzlar birbirini geçmez, ayrı adla okunur", "RangeSlider", async ({ p, cdp }) => {
  await p.getByRole("slider").first().focus(); await p.keyboard.press("End"); await bekle(60);
  const d = await sonDeger(p); const adlar = (await agacta(cdp)).filter((n) => n.rol === "slider").map((n) => n.ad);
  return { gecti: d?.[0] === 60 && d?.[1] === 60 && new Set(adlar).size === 2, not: `ilk topuzda End: [${d}], adlar: ${adlar.join(" / ")}` };
});

// ---------- Seçim ----------
test("RadioGroup: ok tuşları seçer ve döner", "RadioGroup", async ({ p }) => {
  await p.keyboard.press("Tab"); await bekle(30);
  const secili = () => p.evaluate(() => [...document.querySelectorAll("[role=radio],input[type=radio]")].findIndex((e) => e.checked ?? e.getAttribute("aria-checked") === "true"));
  const d = [await secili()];
  for (const t of ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowUp"]) { await p.keyboard.press(t); await bekle(40); d.push(await secili()); }
  return { gecti: d.join() === "1,2,3,0,3", not: `seçili sıra: ${d.join(" → ")}` };
});
test("SegmentedControl, Tabs, Toolbar: ok tuşları, tek Tab durağı", "Toolbar", async ({ p, git }) => {
  const s = {};
  for (const o of ["SegmentedControl", "Tabs", "Toolbar"]) {
    await git(o); await p.keyboard.press("Tab"); await bekle(30); const ilk = (await odak(p)).metin;
    await p.keyboard.press("ArrowRight"); await bekle(40); const ikinci = (await odak(p)).metin;
    await p.keyboard.press("Tab"); await bekle(30); const cikti = await p.evaluate(() => !document.activeElement.closest("[role=toolbar],[role=tablist],[role=radiogroup],[role=group]"));
    s[o] = ilk !== ikinci && cikti;
  }
  return { gecti: Object.values(s).every(Boolean), not: Object.entries(s).map(([k, v]) => `${k} ${v ? "çalışıyor" : "çalışmıyor"}`).join(", ") };
});
test("Checkbox, CheckboxGroup, Switch: Boşluk tuşu ve etikete dokunma", "Checkbox", async ({ p, git }) => {
  const s = {};
  for (const [o, rol] of [["Checkbox", "checkbox"], ["CheckboxGroup", "checkbox"], ["Switch", "switch"]]) {
    await git(o); await temizle(p); await p.keyboard.press("Tab"); await p.keyboard.press("Space"); await bekle(40); const n1 = await basisSayisi(p, "deger");
    await p.locator("#ornek .secim").last().click(); await bekle(40); const n2 = await basisSayisi(p, "deger");
    s[o] = n1 === 1 && n2 === 2 && (await p.getByRole(rol).count()) > 0;
  }
  return { gecti: Object.values(s).every(Boolean), not: Object.entries(s).map(([k, v]) => `${k} ${v ? "çalışıyor" : "çalışmıyor"}`).join(", ") };
});

// ---------- Tooltip ----------
test("Tooltip: odakta ve üzerine gelince açılır, Escape kapatır", "Tooltip", async ({ p, cdp }) => {
  await p.keyboard.press("Tab"); await bekle(120); const odakta = await gorunur(p, ".ipucu");
  const bagli = (await agacta(cdp)).find((n) => n.rol === "button" && n.ad === "Devam et");
  const tanim = await p.evaluate(() => { const id = document.activeElement.getAttribute("aria-describedby"); return id ? document.getElementById(id)?.textContent : null; });
  await p.keyboard.press("Escape"); await bekle(120); const kapandi = !(await gorunur(p, ".ipucu"));
  await p.mouse.click(5, 5); const m = await orta(ac(p)); await p.mouse.move(...m, { steps: 3 }); await bekle(600); const ustunde = await gorunur(p, ".ipucu");
  return { gecti: odakta && kapandi && ustunde && !!tanim, not: `odakta ${odakta ? "açıldı" : "açılmadı"}, Escape ${kapandi ? "kapattı" : "kapatmadı"}, üzerine gelince ${ustunde ? "açıldı" : "açılmadı"}, düğmeye ${tanim && bagli ? "bağlı" : "bağlı değil"}` };
});
dokunma("Tooltip: dokununca açılır", "Tooltip", async ({ p, cdp }) => {
  await dokun(cdp, ac(p)); await bekle(500); const tek = await gorunur(p, ".ipucu"); await bekle(300);
  await parmak(cdp, [await orta(ac(p))], { once: 900, birak: false }); const uzun = await gorunur(p, ".ipucu");
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  return { gecti: tek || uzun, not: `dokununca ${tek ? "açıldı" : "açılmadı"}, 900 ms basılı tutunca ${uzun ? "açıldı" : "açılmadı"}` };
});

// ---------- Çıkış hareketi (600 ms) ----------
for (const [ornek, sec] of [["Dialog", ".pencere"], ["Sheet", ".cekmece, .tabaka-govde"], ["Popover", ".katman"], ["DropdownMenu", ".katman"], ["Select", ".katman"]]) {
  test(`${ornek}: çıkış sürerken yeniden açılır`, ornek, async ({ p }) => {
    const m = await orta(ac(p));
    await p.mouse.click(...m); await bekle(750);
    await izle(p, sec); await p.keyboard.press("Escape"); await bekle(200);
    await p.mouse.click(...m); await bekle(900);
    const k = await kareler(p), acik = await gorunur(p, sec);
    const kapanis = k.findIndex((x) => x.kapaniyor), donus = kapanis < 0 ? -1 : k.findIndex((x, i) => i > kapanis && x.var && !x.kapaniyor);
    // Dönüş anında opaklık ne kadar sıçradı? Yumuşak dönüşte tek karede fark küçüktür.
    let sicrama = 0;
    for (let i = Math.max(1, donus - 1); donus > 0 && i < k.length; i++) if (k[i].op !== null && k[i - 1].op !== null) sicrama = Math.max(sicrama, Math.abs(k[i].op - k[i - 1].op) - (k[i].t - k[i - 1].t) / 600);
    const once = donus > 0 ? k[donus - 1].op : null;
    return { gecti: kapanis >= 0 && donus > 0 && acik && sicrama < 0.1, not: kapanis < 0 ? "çıkış hareketi görülmedi" : donus < 0 ? `ikinci dokunuş açmadı` : `${acik ? "açık kaldı" : "sonra kapandı"}; dönüşte opaklık ${once?.toFixed(2)} iken tek karede ${Math.max(0, sicrama).toFixed(2)} sıçradı` };
  }, { sorgu: "sure=600" });
}
for (const [ornek, sec] of [["Dialog", ".pencere"], ["Popover", ".katman"], ["DropdownMenu", ".katman"], ["Select", ".katman"]]) {
  test(`${ornek}: kapanır kapanmaz arka plan kullanılır`, ornek, async ({ p }) => {
    await p.mouse.click(...(await orta(ac(p)))); await bekle(750);
    await izle(p, sec); const t0 = await p.evaluate(() => performance.now());
    await p.keyboard.press("Escape"); await bekle(100);
    await p.mouse.click(...(await orta(p.locator("#arka")))); await bekle(850);
    const k = await kareler(p), tik = await basisSayisi(p, "arka"); void t0;
    const bas = k.find((x) => x.kapaniyor)?.t ?? 0;
    const son = (f) => { const i = k.findLastIndex(f); return i < 0 || i === k.length - 1 ? (i < 0 ? 0 : Infinity) : Math.max(0, Math.round(k[i + 1].t - bas)); };
    const s = { gizli: son((x) => x.gizli), kilit: son((x) => x.kilit), odak: son((x) => x.odak === "katman") };
    return { gecti: tik === 1 && s.gizli < 150 && s.kilit < 150, not: `100 ms sonraki dokunuş ${tik ? "sayıldı" : "yutuldu"}; arka plan ${s.gizli} ms gizli, kaydırma ${s.kilit} ms kilitli, odak ${s.odak} ms içeride (çıkış 600 ms)` };
  }, { sorgu: "sure=600" });
}

// ---------- Tabaka ve ekran okuyucuyla kapatma ----------
dokunma("Sheet: parmakla sürükleyerek kapatma", "SheetKaydirmali", async ({ p, cdp }) => {
  const s = {};
  for (const [ad, yol, ayar] of [["hızlı 100 px", 100, { ara: 8 }], ["yavaş 200 px", 200, { ara: 30, sonra: 400 }], ["yavaş 30 px", 30, { ara: 40, sonra: 400 }]]) {
    if (!(await p.locator(".cekmece, .tabaka-govde").count())) { await dokun(cdp, ac(p)); await bekle(900); }
    const r = await p.locator(".cekmece, .tabaka-govde").boundingBox(), m = [r.x + r.width / 2, r.y + 30];
    await parmak(cdp, cizgi(m, [m[0], m[1] + yol], yol === 100 ? 4 : 15), ayar); await bekle(900);
    s[ad] = (await p.locator(".cekmece, .tabaka-govde").count()) ? "açık kaldı" : "kapandı";
  }
  return { gecti: s["hızlı 100 px"] === "kapandı" && s["yavaş 200 px"] === "kapandı" && s["yavaş 30 px"] === "açık kaldı", not: Object.entries(s).map(([k, v]) => `${k}: ${v}`).join(", ") };
}, { kumeler: ["aria", "karma-radix", "karma-aria", "karma-aria-el"], sorgu: "sure=300" });
for (const ornek of ["Popover", "Select", "DropdownMenu"])
  dokunma(`${ornek}: ekran okuyucuyla seçmeden kapatma yolu`, ornek, async ({ p, cdp }) => {
    await dokun(cdp, ac(p)); await bekleKi(() => gorunur(p, ".katman")); await bekle(120);
    const a = await agacta(cdp), kapat = a.some((n) => n.rol === "button" && n.ad === "Kapat"), tetik = a.some((n) => ["button", "combobox"].includes(n.rol) && n.expanded === true);
    // Ekran okuyucu düğmeye click gönderir; katman kapanmalı.
    const kapandi = kapat && (await p.evaluate(() => [...document.querySelectorAll("button")].find((b) => (b.getAttribute("aria-label") ?? b.textContent).trim() === "Kapat").click()), await bekle(150), !(await gorunur(p, ".katman")));
    return { gecti: kapandi || tetik, not: kapat ? `ağaçta Kapat düğmesi var, basınca ${kapandi ? "kapandı" : "kapanmadı"}` : tetik ? "tetikleyici ağaçta duruyor" : "ağaçta kapatan bir düğme yok, yalnızca Escape" };
  });

// ---------- Dar ekran, büyük yazı ----------
dokunma("Popover: 320 px genişlik, %200 yazı", "PopoverUzun", async ({ p, cdp }) => {
  await dokun(cdp, ac(p)); await bekleKi(() => gorunur(p, ".katman")); await bekle(150);
  const r = await p.locator(".katman").boundingBox();
  const s = await p.evaluate(() => { const e = document.querySelector(".katman"); return { yatay: document.documentElement.scrollWidth - innerWidth, ic: e.scrollWidth - e.clientWidth, kayar: e.scrollHeight > e.clientHeight + 1, w: innerWidth, h: innerHeight }; });
  const d = p.locator(".katman .dugme").last(); await d.scrollIntoViewIfNeeded(); await bekle(60);
  const b = await d.boundingBox(); if (b.y + b.height <= s.h && b.y >= 0) await dokun(cdp, d); await bekle(150);
  const n = await basisSayisi(p, "ic");
  const sigdi = r.x >= 0 && r.x + r.width <= s.w + 0.5 && r.y >= -0.5 && r.y + r.height <= s.h + 0.5;
  return { gecti: sigdi && s.yatay <= 0 && n === 1, not: `kutu ${Math.round(r.x)}–${Math.round(r.x + r.width)} × ${Math.round(r.y)}–${Math.round(r.y + r.height)} (ekran ${s.w} × ${s.h}), yatay taşma ${Math.max(0, s.yatay)} px, ${s.kayar ? "içi kayıyor" : "içi kaymıyor"}, son düğme ${n ? "basıldı" : "basılamadı"}` };
}, { sorgu: "yazi=200", ekran: { width: 320, height: 568 } });
dokunma("Popover: dışına dokunmak alttaki düğmeye de basar mı", "Popover", async ({ p, cdp }) => {
  const arka = await orta(p.locator("#arka"));
  await p.addStyleTag({ content: "#arka{position:fixed;bottom:20px;left:20px}" });
  await dokun(cdp, ac(p)); await bekleKi(() => gorunur(p, ".katman")); await bekle(100); void arka;
  await parmak(cdp, [await orta(p.locator("#arka"))]); await bekle(350);
  const [kapandi, n] = [!(await gorunur(p, ".katman")), await basisSayisi(p, "arka")];
  return { gecti: kapandi, not: `${kapandi ? "kapandı" : "kapanmadı"}, alttaki düğme ${n ? "da basıldı" : "basılmadı"}` };
});

// ---------- Menü ----------
test("DropdownMenu: klavye", "DropdownMenu", async ({ p }) => {
  await ac(p).focus(); await p.keyboard.press("ArrowDown"); await bekleKi(() => gorunur(p, ".liste")); await bekle(60);
  const ilk = (await odak(p)).metin; await p.keyboard.press("ArrowDown"); await bekle(40); const ikinci = (await odak(p)).metin;
  await p.keyboard.press("ArrowDown"); await bekle(40); const ucuncu = (await odak(p)).metin;
  await p.keyboard.press("Home"); await p.keyboard.press("Enter"); await bekle(150);
  const [e, geri] = [await sonDeger(p, "eylem"), await ac(p).evaluate((x) => x === document.activeElement)];
  return { gecti: ilk === "Kopyala" && ikinci === "Taşı" && ucuncu !== "Sil" && e === "kopyala" && geri, not: `${ilk} → ${ikinci} → ${ucuncu} (kapalı madde atlandı), eylem ${e}, odak ${geri ? "döndü" : "dönmedi"}` };
});
test("ContextMenu: sağ tık ve klavye", "ContextMenu", async ({ p }) => {
  const h = p.locator(".hedef"); await h.click({ button: "right", position: { x: 60, y: 40 } }); await bekle(200);
  const sag = await gorunur(p, ".liste"); await p.keyboard.press("Escape"); await bekle(150);
  await h.focus(); await p.keyboard.press("Shift+F10"); await bekle(250); const klavye = await gorunur(p, ".liste");
  if (klavye) { await p.keyboard.press("ArrowDown"); await p.keyboard.press("Enter"); await bekle(100); }
  return { gecti: sag, not: `sağ tık ${sag ? "açtı" : "açmadı"}, Shift+F10 ${klavye ? "açtı" : "açmadı (tarayıcı otomasyonu contextmenu göndermeyebilir)"}` };
});
dokunma("ContextMenu: uzun basış", "ContextMenu", async ({ p, cdp }) => {
  await p.evaluate(() => { window.__cm = 0; document.addEventListener("contextmenu", () => window.__cm++, true); });
  const m = await orta(p.locator(".hedef"));
  await parmak(cdp, [m], { once: 900, birak: false }); const kendi = await gorunur(p, ".liste"), cm = await p.evaluate(() => window.__cm);
  // Öykünme uzun basışta contextmenu göndermiyor. Android Chrome gönderir; burada elle gönderilir.
  if (!kendi && !cm) { await p.evaluate(([x, y]) => document.querySelector(".hedef").dispatchEvent(new PointerEvent("contextmenu", { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerType: "touch", button: 0 })), m); await bekle(150); }
  const olayla = await gorunur(p, ".liste");
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await bekle(250);
  const sonra = await gorunur(p, ".liste");
  return { gecti: kendi && sonra ? true : olayla && sonra ? null : false, not: kendi ? `900 ms'de kendi sayacıyla açıldı, parmak kalkınca ${sonra ? "açık kaldı" : "kapandı"}` : `kendi sayacı yok; elle gönderilen contextmenu olayıyla ${olayla ? "açıldı" : "açılmadı"}, parmak kalkınca ${sonra ? "açık kaldı" : "kapandı"}` };
});

// ---------- Alanlar ----------
test("PinInput: yazma, silme, yapıştırma", "PinInput", async ({ p }) => {
  const g = p.locator("#ornek input:not([type=hidden])").first(); await g.focus();
  // Tuşlar arası 50 ms, hızlı yazan bir insan. Aynı karede (0 ms) gelen tuşlarda Radix'in altı alanı sırayı karıştırabiliyor.
  for (const t of ["1", "2", "3", "4", "5", "Backspace", "5", "6"]) { await p.keyboard.press(t); await bekle(50); }
  const d1 = await sonDeger(p, "tamam"); await temizle(p);
  for (let i = 0; i < 6; i++) await p.keyboard.press("Backspace"); await bekle(40); const bos = await sonDeger(p); await temizle(p);
  await g.focus(); await p.evaluate(() => { const v = new DataTransfer(); v.setData("text/plain", "987654"); document.activeElement.dispatchEvent(new ClipboardEvent("paste", { clipboardData: v, bubbles: true, cancelable: true })); });
  await bekle(60); let d2 = await sonDeger(p, "tamam");
  if (!d2) { await p.keyboard.insertText("987654"); await bekle(60); d2 = await sonDeger(p, "tamam"); }
  return { gecti: d1 === "123456" && d2 === "987654", not: `yazınca ${d1}, silince "${bos}", yapıştırınca ${d2}; ${await p.locator("#ornek input:not([type=hidden])").count()} gerçek alan` };
});
test("NumberInput: Türkçe ondalık virgül, ok tuşu, sınır", "NumberInput", async ({ p }) => {
  const g = p.locator("#ornek .giris"); await g.fill("3,5"); await g.blur(); await bekle(60); const v = await sonDeger(p);
  await g.focus(); await p.keyboard.press("ArrowUp"); await bekle(40); const ok = await sonDeger(p);
  await g.fill("99"); await g.blur(); await bekle(60); const s = await sonDeger(p);
  return { gecti: v === 3.5 && ok === 4 && s === 10, not: `"3,5" → ${v}, yukarı ok → ${ok}, "99" → ${s}` };
});
dokunma("NumberInput: artır düğmesini basılı tutma", "NumberInput", async ({ p, cdp }) => {
  await parmak(cdp, [await orta(p.locator("#ornek .dugme").last())], { once: 900 }); await bekle(80);
  const n = await basisSayisi(p, "deger");
  return { gecti: null, not: `900 ms'de ${n} adım` };
});
test("Calendar: klavye, sınırlar", "Calendar", async ({ p }) => {
  await p.locator('.gun[tabindex="0"], [role=gridcell] [tabindex="0"]').first().focus();
  const gun = async () => (await p.evaluate(() => document.activeElement.textContent.trim()));
  const d = [await gun()];
  for (const t of ["ArrowRight", "ArrowDown", "Home", "End"]) { await p.keyboard.press(t); await bekle(40); d.push(await gun()); }
  await p.keyboard.press("PageDown"); await bekle(60); await p.keyboard.press("Enter"); await bekle(60); const s = await sonDeger(p);
  await p.keyboard.press("PageDown"); await bekle(60); await p.keyboard.press("PageDown"); await bekle(60); await p.keyboard.press("Enter"); await bekle(60); const sinir = await sonDeger(p);
  return { gecti: d.slice(0, 3).join() === "15,16,23" && s?.startsWith("2027-01") && sinir <= "2027-02-20", not: `sağ, aşağı: ${d.slice(0, 3).join(" → ")}; Home/End ${d[3] === "21" ? "haftanın" : d[3] === "1" ? "ayın" : `? (${d.slice(3)})`} başı ve sonu; sonraki ay ${s}; sınırda ${sinir} (en çok 2027-02-20)` };
});
test("DatePicker: elle yazma, klavyeyle seçme, odak", "DatePicker", async ({ p, cdp }) => {
  const parca = await p.locator("#ornek [role=spinbutton]").count();
  if (parca) { await p.locator("#ornek [role=spinbutton]").first().focus(); await yaz(cdp, "03"); await yaz(cdp, "02"); await yaz(cdp, "2027"); } else { await p.locator("#ornek .giris").fill("03.02.2027"); await p.locator("#ornek .giris").blur(); }
  await bekle(80); const y = await sonDeger(p);
  await p.locator("#ornek .sira .dugme").last().click(); await bekleKi(() => gorunur(p, ".katman")); await bekle(100);
  const icte = await icinde(p, ".katman"); await p.keyboard.press("ArrowRight"); await p.keyboard.press("Enter"); await bekle(200);
  const [s, kapandi, geri] = [await sonDeger(p), !(await gorunur(p, ".katman")), await p.evaluate(() => !!document.activeElement.closest("#ornek"))];
  return { gecti: y === "2027-02-03" && icte && s === "2027-02-04" && kapandi && geri, not: `yazınca ${y}, takvimden ${s}, ${kapandi ? "kapandı" : "açık kaldı"}, odak ${geri ? "alana döndü" : "kayboldu"}` };
});
test("TimePicker: rakam yazma, ok tuşu", "TimePicker", async ({ p, cdp }) => {
  await p.locator("[role=spinbutton]").first().focus(); await yaz(cdp, "1430", 40); await bekle(80); const y = await sonDeger(p);
  await p.keyboard.press("ArrowUp"); await bekle(60); const o = await sonDeger(p);
  return { gecti: y === "14:30" && o === "14:31", not: `"1430" → ${y}, yukarı ok → ${o}` };
});
test("TagInput: ekleme, silme, odak ve duyuru", "TagInput", async ({ p, cdp }) => {
  const g = p.locator("#ornek .giris"); await g.fill("Örnek 3"); await p.keyboard.press("Enter"); await bekle(80);
  const n = await p.locator(".etiket").count();
  await p.locator(".etiket .dugme").last().click(); await bekle(150);
  const [n2, o] = [await p.locator(".etiket").count(), await odak(p)];
  const duyuru = await p.evaluate(() => [...document.querySelectorAll("[role=status],[role=log],[aria-live]")].map((e) => e.textContent.trim()).filter(Boolean).join(" | "));
  await g.focus(); await p.keyboard.press("Backspace"); await bekle(120); const n3 = await p.locator(".etiket").count(); void cdp;
  return { gecti: n === 3 && n2 === 2 && n3 === 1 && /Örnek 3/.test(duyuru) && o.etiket !== "body", not: `ekleyince ${n}, silince ${n2} etiket, odak ${o.etiket === "body" ? "kayboldu" : `"${o.metin}"`}, boş alanda Geri tuşu ${n3 === 1 ? "son etiketi sildi" : "silmedi"}, duyuru: ${duyuru || "yok"}` };
});

// ---------- Tablo, bildirim, akordeon ----------
test("Table: sıralama, tümünü seçme", "Table", async ({ p }) => {
  await p.getByRole("columnheader", { name: /^Ad/ }).locator("button").or(p.getByRole("columnheader", { name: /^Ad/ })).first().click(); await bekle(80);
  const ilk = await p.locator("tbody tr, [role=rowgroup] [role=row]").allTextContents(); const sira = await p.getByRole("columnheader", { name: /^Ad/ }).getAttribute("aria-sort");
  await p.locator("thead .secim, thead [role=checkbox], thead input[type=checkbox]").first().click(); await bekle(80); const s = await sonDeger(p, "secim");
  const adlar = ilk.map((x) => x.trim().replace(/[\s\d]+$/, "")).filter((x) => x.startsWith("Örnek"));
  return { gecti: sira === "ascending" && s?.length === 4 && adlar.join() === "Örnek Ç,Örnek I,Örnek İ,Örnek Z", not: `${adlar.join(", ")}; aria-sort ${sira}; ${s?.length ?? 0} satır seçildi` };
});
test("Toast: duyurulur, klavyeyle ulaşılır", "Toast", async ({ p, cdp }) => {
  await ac(p).click(); await bekle(400);
  const a = await agacta(cdp); const canli = a.filter((n) => ["alert", "status", "alertdialog", "log"].includes(n.rol)).map((n) => n.rol);
  await p.keyboard.press(p.__kume === "radix" ? "F8" : "F6"); await bekle(100); const ulasti = await icinde(p, ".bildirimler, [role=region]");
  return { gecti: canli.length > 0 && ulasti, not: `canlı roller: ${[...new Set(canli)].join(", ") || "yok"}; kısayol tuşu (${p.__kume === "radix" ? "F8" : "F6"}) ${ulasti ? "bildirime götürdü" : "götürmedi"}` };
});
dokunma("Toast: dokunulurken kapanmaz (süre 1,2 sn)", "ToastKisa", async ({ p, cdp }) => {
  await dokun(cdp, ac(p)); await bekleKi(() => gorunur(p, ".bildirim")); await bekle(200);
  const r = await p.locator(".bildirim").boundingBox();
  const x = r.x + 30, y = r.y + r.height / 2; // parmak durduğu yerde 1 px oynar
  await parmak(cdp, Array.from({ length: 23 }, (_, i) => [x + (i % 2), y]), { ara: 100, birak: false }); const basiliyken = await gorunur(p, ".bildirim");
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await bekle(1900); const sonra = await gorunur(p, ".bildirim");
  return { gecti: basiliyken, not: `2,2 sn basılıyken ${basiliyken ? "açık kaldı" : "kapandı"}, bırakınca ${sonra ? "1,9 sn sonra hâlâ açık" : "kapandı"}` };
});
test("Accordion: klavye ve başlık bağı", "Accordion", async ({ p }) => {
  const b = p.locator("#ornek .dugme").first(); await b.focus(); await p.keyboard.press("Enter"); await bekle(80);
  const s = await b.evaluate((e) => ({ acik: e.getAttribute("aria-expanded"), panel: !!document.getElementById(e.getAttribute("aria-controls")), baslik: !!e.closest("h1,h2,h3,h4,h5,h6") }));
  return { gecti: s.acik === "true" && s.panel && s.baslik, not: `aria-expanded ${s.acik}, panel ${s.panel ? "bağlı" : "bağlı değil"}, başlık ögesi ${s.baslik ? "var" : "yok"}` };
});
export default testler;
