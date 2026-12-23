// Bileşen başına ve toplam boyut. React ve React DOM sayılmaz. 1 KB = 1024 bayt.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { ARIA_ARAC, BES, BILESENLER, KOK, RADIX_BOSLUK, RADIX_YEREL, REACT_DISARIDA, YEREL, boyut, derle, disaAktar, ekli, kb, matris, surum } from "./ortak-derleme.mjs";

const bas = performance.now();
const olc = async (kaynak, ayar) => {
  const { kod, meta } = await derle(kaynak, { meta: true, ...ayar });
  const b = boyut(kod);
  return { hamKB: kb(b.ham), gzipKB: kb(b.gzip), brotliKB: kb(b.brotli), meta };
};
const soyle = ({ meta, ...b }) => b;

// Hangi paketten kaç bayt geldi (küçültülmüş, sıkıştırılmamış).
const paylar = (meta) => {
  const p = {};
  for (const [dosya, { bytesInOutput }] of Object.entries(Object.values(meta.outputs)[0].inputs)) {
    const m = dosya.match(/node_modules\/(?:.*node_modules\/)?((?:@[^/]+\/)?[^/]+)/);
    const ad = m ? (m[1].startsWith("@radix-ui/") ? "@radix-ui/*" : m[1].startsWith("@floating-ui/") ? "@floating-ui/*" : m[1]) : "bizim kod";
    p[ad] = (p[ad] ?? 0) + bytesInOutput;
  }
  return Object.fromEntries(Object.entries(p).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, kb(v)]));
};

// 1. Bileşen başına
const bilesen = {};
await Promise.all(BILESENLER.map(async (b) => {
  const [r, a] = await Promise.all([olc(disaAktar(() => "radix")(b)), olc(disaAktar(() => "aria")(b))]);
  bilesen[b] = { radix: soyle(r), radixKaynak: RADIX_BOSLUK.includes(b) ? "el yazımı" : RADIX_YEREL.includes(b) ? "yerel öge" : "radix-ui", aria: soyle(a), ariaKaynak: b === "PinInput" ? "el yazımı" : "react-aria-components" };
}));

// 2. Karşılaştırma için tek tek ölçülenler
const ek = {};
const ekler = {
  "react-aria usePress tek başına": `export { usePress } from "react-aria/usePress"`,
  "react-aria useButton tek başına": `export { useButton } from "react-aria/useButton"`,
  "Checkbox: yerel": disaAktar(() => "yerel")("Checkbox"),
  "RadioGroup: yerel": disaAktar(() => "yerel")("RadioGroup"),
  "Switch: yerel": disaAktar(() => "yerel")("Switch"),
  "PinInput: el yazımı": disaAktar(() => "aria")("PinInput"),
  "Calendar: react-day-picker": disaAktar(() => "paket")("Calendar"),
  "DatePicker: react-day-picker + Radix Popover": disaAktar(() => "paket")("DatePicker"),
  "Combobox: cmdk + Radix Popover": disaAktar(() => "paket")("Combobox"),
  "TagInput: React Aria, TokenField ile": `export { TagInput } from "./src/aria/TagInputToken.jsx"`,
  "Sheet: React Aria, kaydırarak kapanan": `export { Sheet } from "./src/aria/SheetKaydirmali.jsx"`,
};
await Promise.all(Object.entries(ekler).map(async ([ad, k]) => { ek[ad] = soyle(await olc(k)); }));

// 3. Toplamlar
const topla = (liste, yol) => liste.map(disaAktar(yol)).join("\n");
const radixParcalari = BILESENLER.filter((b) => !RADIX_BOSLUK.includes(b));
const paketli = (b) => (["Calendar", "DatePicker", "Combobox"].includes(b) ? "paket" : "radix");
const karmaRadix = (b) => (YEREL.includes(b) || b === "Table" ? "yerel" : "radix");
// Tablo bileşik bir araçtır, bu senaryoda kütüphaneden gelir; içindeki seçim kutusu yereldir.
const karmaAria = (b) => (YEREL.includes(b) ? "yerel" : b === "Table" ? "karma-aria" : "aria");
const SORU = ["Button", "IconButton", "RadioGroup", "Popover", "Dialog"];
// Kitle ve platform, bileşen matrisinden okunur.
const MATRIS = JSON.parse(readFileSync(path.join(KOK, "../../bilesen-matrisi.json"), "utf8")).components.filter((x) => x.web);
// Soru ekranının ölçülmeyen kalanı: yeri tahminle doldurulur. Ad matriste yoksa betik durur.
const SORU_KALAN = ["QuestionHeader", "LearningImage", "AnswerOption", "AnswerGroup", "FeedbackBar", "HintButton", "LessonProgress", "AudioButton", "TofyStage", "Heading", "Text", "Icon", "Stack", "Spinner", "ScreenTransition"];
for (const b of SORU_KALAN) if (!MATRIS.some((x) => x.name === b)) throw new Error(`${b} matriste yok`);
const COCUK = BILESENLER.filter((b) => MATRIS.find((x) => x.name === b)?.audience.includes("child"));
// Matris dağılımıyla bir yolun derlenecek kaynağı. React Aria yolları iki ortak parçasını da taşır.
const yolla = (liste, yol) => topla(liste, matris(yol)) + (yol.startsWith("aria") ? `\n${ARIA_ARAC}` : "");
const YOLLAR = { aria: "React Aria", "aria-el": "React Aria; Calendar, Combobox, DatePicker, TagInput ve TimePicker elle", "radix-paket": "Radix + cmdk + react-day-picker; TagInput ve TimePicker elle", radix: "Radix; aynı beşi elle" };
const senaryo = {
  a_radix_parcalari: { ne: `Yalnızca Radix'in verdiği parçalar (${radixParcalari.length} bileşen; Button, IconButton ve TextField yerel öge)`, kaynak: topla(radixParcalari, () => "radix") },
  b1_radix_el_yazimi: { ne: "Radix + boşluklar için Leeward kalıbında el yazımı kod (30 bileşen)", kaynak: topla(BILESENLER, () => "radix") },
  b1d_radix_duzeltilmis: { ne: "b1 + küçük düzeltmelerimiz: çıkış kancası, durgun arka plan, dışına dokunma, Türkçe yazarak seçme, dokunma ekleri, sürüklenen Sheet (30 bileşen)", kaynak: topla(BILESENLER, ekli("radix")) },
  b2_radix_paket: { ne: "Radix + cmdk + react-day-picker, kalanı el yazımı (30 bileşen)", kaynak: topla(BILESENLER, paketli) },
  c_react_aria: { ne: "React Aria, yalnızca Türkçe ve İngilizce metin (30 bileşen)", kaynak: topla(BILESENLER, () => "aria") },
  c2_react_aria_tum_diller: { ne: "React Aria, dil süzgeci olmadan (30 bileşen)", kaynak: topla(BILESENLER, () => "aria"), diller: null },
  d1_karma_radix: { ne: "Yerel basit denetimler + Radix + el yazımı (30 bileşen)", kaynak: topla(BILESENLER, karmaRadix) },
  d2_karma_react_aria: { ne: "Yerel basit denetimler + React Aria (30 bileşen)", kaynak: topla(BILESENLER, karmaAria) },
  f2t_matris_react_aria_tum_diller: { ne: "matris_aria, uygulama dil süzgecini kurmazsa", kaynak: yolla(BILESENLER, "aria"), diller: null },
  e1_soru_ekrani_radix: { ne: "Soru ekranı (Button, IconButton, RadioGroup, Popover, Dialog), kütüphanenin kendi hâli; Radix", kaynak: topla(SORU, () => "radix") },
  e2_soru_ekrani_react_aria: { ne: "Aynı ekran, kütüphanenin kendi hâli; React Aria", kaynak: topla(SORU, () => "aria") },
};
// Matris dağılımıyla dört yol. Son iki yol yalnızca yetişkin bileşenlerinde ayrıldığı için çocuk ve soru ekranı satırı iki kütüphane için yazılır.
for (const [yol, ad] of Object.entries(YOLLAR)) senaryo[`matris_${yol}`] = { ne: `Matris dağılımı, 30 bileşen. ${ad}`, kaynak: yolla(BILESENLER, yol) };
for (const yol of ["aria", "radix"]) {
  senaryo[`esit25_${yol}`] = { ne: `Matris dağılımı, ${BES.join(", ")} çıkarılmış (${BILESENLER.length - BES.length} bileşen). ${yol}`, kaynak: yolla(BILESENLER.filter((b) => !BES.includes(b)), yol) };
  senaryo[`cocuk_${yol}`] = { ne: `Kitlesinde çocuk olan ${COCUK.length} bileşen. ${yol}`, kaynak: yolla(COCUK, yol) };
  senaryo[`soru_${yol}`] = { ne: `Soru ekranı, matris dağılımı. ${yol}`, kaynak: yolla(SORU, yol) };
  senaryo[`soru_sheet_${yol}`] = { ne: `Aynı ekran + Sheet: dar kapta Popover, Sheet olur. ${yol}`, kaynak: yolla([...SORU, "Sheet"], yol) };
}
const olculen = Object.fromEntries(await Promise.all(Object.entries(senaryo).map(async ([k, { ne, kaynak, diller }]) => {
  const s = await olc(kaynak, diller === undefined ? {} : { diller });
  return [k, { ne, ...soyle(s), paketPaylariHamKB: paylar(s.meta) }];
})));
const toplam = Object.fromEntries(Object.keys(senaryo).map((k) => [k, olculen[k]]));

// Bir bileşen çıkınca toplam ne kadar düşüyor (gzip KB): paylaşılan kod sayılmaz, o bileşenin kendi yükü görünür.
const cikinca = {};
await Promise.all(["aria", "radix"].flatMap((kut) => BILESENLER.map(async (b) => {
  const { kod } = await derle(topla(BILESENLER.filter((x) => x !== b), () => kut));
  (cikinca[b] ??= {})[kut] = Math.round((toplam[kut === "aria" ? "c_react_aria" : "b1_radix_el_yazimi"].gzipKB - gzipSync(kod, { level: 9 }).length / 1024) * 100) / 100;
})));

// 4. İkinci derleyici: Vite (Rolldown + Oxc) ve React Aria'nın resmî dil eklentisi
const { build: vite } = await import("vite");
const { default: resmiEklenti } = await import("@react-aria/optimize-locales-plugin");
const viteOlc = async (kaynak) => {
  const s = await vite({
    root: KOK, configFile: false, logLevel: "silent",
    define: { "process.env.NODE_ENV": '"production"' },
    plugins: [resmiEklenti.vite({ locales: ["tr-TR", "en-US"] }), { name: "giris", enforce: "pre", resolveId: (id) => (id.endsWith("sanal-giris.js") ? path.join(KOK, "sanal-giris.js") : undefined), load: (id) => (id.endsWith("sanal-giris.js") ? kaynak : undefined) }],
    build: { write: false, minify: true, target: "es2022", lib: { entry: "sanal-giris.js", formats: ["es"], fileName: "x" }, rolldownOptions: { external: REACT_DISARIDA.map((x) => new RegExp(`^${x.replace("/*", "/.*")}$`)) } },
  });
  const parcalar = (Array.isArray(s) ? s : [s]).flatMap((x) => x.output).filter((o) => o.type === "chunk");
  const b = boyut(Buffer.from(parcalar.map((p) => p.code).join("")));
  return { hamKB: kb(b.ham), gzipKB: kb(b.gzip), brotliKB: kb(b.brotli) };
};
const ikinci = {};
for (const k of ["b1_radix_el_yazimi", "c_react_aria", "matris_radix", "matris_aria"]) {
  try { ikinci[k] = await viteOlc(senaryo[k].kaynak); } catch (e) { ikinci[k] = { hata: String(e.message).slice(0, 300) }; }
}

// 5. Bütün kütüphanenin tahmini. Ölçülmeyen bileşenlerin yeri için Leeward'ın kendi kodu örnek alınır (Radix ve ikon verisi hariç).
// Leeward yalnızca okunur, çıktı bellekte kalır. Kaynağı yoksa önceki örnek değerler korunur.
const LEEWARD = [process.env.LEEWARD_SRC, path.join(KOK, "../../../../leeward-design-system/packages/react/src"), path.join(KOK, "../../../../kscarfi/leeward-design-system/packages/react/src")].find((x) => x && existsSync(x));
const cikti = path.join(KOK, "sonuc-boyut.json");
let ornek = existsSync(cikti) ? (JSON.parse(readFileSync(cikti, "utf8")).tahmin?.ornek ?? null) : null;
if (LEEWARD) {
  const { build } = await import("esbuild");
  const adlariBos = (p) => [...readFileSync(p, "utf8").matchAll(/export (?:const|function) (\w+)/g)].map((m) => `export const ${m[1]} = {};`).join("\n");
  const kendi = async (kaynak) => {
    const c = await build({
      stdin: { contents: kaynak, resolveDir: LEEWARD, loader: "ts", sourcefile: "giris.ts" }, bundle: true, write: false, outdir: "/yazilmaz", minify: true, format: "esm", target: "es2022", jsx: "automatic", logLevel: "silent", define: { "process.env.NODE_ENV": '"production"' },
      plugins: [{ name: "disarida", setup(b) {
        b.onResolve({ filter: /^[^./]/ }, (a) => (a.kind === "entry-point" ? undefined : { path: a.path, external: true }));
        b.onLoad({ filter: /icons\.generated\.ts$/ }, (a) => ({ loader: "js", contents: adlariBos(a.path) }));
      } }],
    });
    const stil = c.outputFiles.find((f) => f.path.endsWith(".css"));
    return { ...boyut(c.outputFiles.find((f) => f.path.endsWith(".js")).contents), stil: boyut(stil?.contents ?? Buffer.from("")) };
  };
  const klasor = (d) => readdirSync(`${LEEWARD}/${d}`, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name);
  const parca = klasor("components"), aktar = (l) => l.map((b) => `export * from "./components/${b}/${b}.tsx";`).join("\n");
  const ortak = BILESENLER.filter((b) => parca.includes(b)), kolay = parca.filter((b) => !BILESENLER.includes(b) && b !== "Field"), n = parca.length + klasor("patterns").length;
  const DISARIDA = [...REACT_DISARIDA, ...["radix-ui", "@radix-ui"].flatMap((x) => [x, `${x}/*`])];
  // Leeward'ın ürün kodu ile bu düzenekteki kodun farkı, istenen bileşen listesi için. PinInput'un Leeward'daki adı OTPInput.
  const fazlasi = async (liste) => {
    const l = ortak.filter((b) => liste.includes(b)), pin = liste.includes("PinInput");
    const [onun, bizim] = await Promise.all([
      kendi(`${aktar(l)}${pin ? `\nexport { OTPInput } from "./patterns/OTPInput/OTPInput.tsx";` : ""}`),
      derle(topla([...l, ...(pin ? ["PinInput"] : [])], matris("radix")), { disarida: DISARIDA }).then((x) => boyut(x.kod)),
    ]);
    return { sayi: l.length + Number(pin), onun, fark: (a) => onun[a] - bizim[a] };
  };
  const [tumu, basit, hepsi, cocuk, soru] = await Promise.all([kendi(`export * from "./index.ts";`), kendi(aktar(kolay)), fazlasi(BILESENLER), fazlasi(COCUK), fazlasi([...SORU, "Sheet"])]);
  const zor = hepsi.onun;
  // Leeward bileşenlerinin içinde adı geçen ikonlar, tek kalınlık (Bold)
  const adlar = new Set();
  const gez = (d) => { for (const x of readdirSync(d, { withFileTypes: true })) { const y = path.join(d, x.name); if (x.isDirectory()) gez(y); else if (/\.tsx$/.test(x.name) && !/stories|test/.test(x.name)) for (const m of readFileSync(y, "utf8").matchAll(/<Icon\b[^>]*?\bname=(?:"([\w-]+)"|\{([^}]*)\})/g)) for (const q of m[1] ? [m[1]] : [...m[2].matchAll(/"([\w-]+)"/g)].map((z) => z[1])) adlar.add(q); } };
  gez(`${LEEWARD}/components`); gez(`${LEEWARD}/patterns`);
  const ik = await build({ entryPoints: [`${LEEWARD}/components/Icon/icons.generated.ts`], bundle: true, write: false, format: "esm", platform: "node", logLevel: "silent" });
  const veri = Object.values(await import(`data:text/javascript;base64,${Buffer.from(ik.outputFiles[0].contents).toString("base64")}`)).find((v) => v?.check || v?.bold?.check);
  const bold = Object.fromEntries([...adlar].map((a) => { const x = veri[a] ?? veri.bold?.[a]; return [a, typeof x === "string" ? x : (x?.bold ?? x)]; }).filter(([, v]) => v));
  const ikon = boyut(Buffer.from(`export const i=${JSON.stringify(bold)}`));
  const iki = (f) => ({ gzipKB: kb(f("gzip")), brotliKB: kb(f("brotli")) });
  ornek = {
    ne: "Leeward'ın kendi kodu, Radix ve ikon verisi hariç. Bileşen başına ortalama.", bilesenSayisi: n,
    ortalama: iki((a) => tumu[a] / n), kolay: { sayi: kolay.length, ...iki((a) => basit[a] / kolay.length) }, zor: { sayi: hepsi.sayi, ...iki((a) => zor[a] / hepsi.sayi) },
    urunFazlasi: { ne: "Aynı bileşenlerde Leeward'ın kodu ile bu düzenekteki kodun farkı: ürün kodu ölçüm kodundan uzundur", ...Object.fromEntries(Object.entries({ hepsi, cocuk, soru }).map(([k, f]) => [k, { sayi: f.sayi, ...iki(f.fark) }])) },
    stil: { ne: `Leeward'ın ${n} bileşeninin CSS'i, token CSS'i hariç. Boyut sınırına girmez`, ...iki((a) => tumu.stil[a]) },
    ikon: { ne: `Bileşenlerin içinde kullanılan ${Object.keys(bold).length} ikonun çizimi, tek kalınlık`, ...iki((a) => ikon[a]) },
  };
}
let tahmin = null;
if (ornek) {
  const kalan = MATRIS.length - BILESENLER.length, cocukHepsi = MATRIS.filter((x) => x.audience.includes("child")).length, cocukKalan = cocukHepsi - COCUK.length;
  const y1 = (x) => Math.round(x * 10) / 10;
  const hesap = (olculenKB, adet, kume) => {
    const t = (a) => olculenKB[a] + ornek.urunFazlasi[kume][a] + ornek.ikon[a];
    const c = (x) => ({ gzipKB: y1(t("gzipKB") + adet * ornek[x].gzipKB), brotliKB: y1(t("brotliKB") + adet * ornek[x].brotliKB) });
    return { ...c("ortalama"), kolayOrtalamayla: c("kolay"), zorOrtalamayla: c("zor") };
  };
  tahmin = {
    ne: "Tahmindir. Ölçülen bileşenler + kalan bileşen sayısı × örnek ortalama + ürün kodunun fazlası + bileşen içi ikonlar. Yalnızca JavaScript; bileşen stilleri, token CSS'i, Tofy oynatıcısı ve hareketleri hariç.",
    webBileseni: MATRIS.length, olculen: BILESENLER.length, kalan, cocukBileseni: cocukHepsi, cocukOlculen: COCUK.length, cocukKalan, ornek,
    butunKutuphane: Object.fromEntries(Object.keys(YOLLAR).map((y) => [y, hesap(olculen[`matris_${y}`], kalan, "hepsi")])),
    cocugaGiden: Object.fromEntries(["aria", "radix"].map((y) => [y, hesap(olculen[`cocuk_${y}`], cocukKalan, "cocuk")])),
    soruEkrani: { ne: `Ölçülen 6 bileşen ve ${SORU_KALAN.length} bileşen daha: ${SORU_KALAN.join(", ")}`, ...Object.fromEntries(["aria", "radix"].map((y) => [y, hesap(olculen[`soru_sheet_${y}`], SORU_KALAN.length, "soru")])) },
    bilesenStilleri: { ne: "Leeward oranıyla bütün kütüphanenin CSS'i", gzipKB: y1((ornek.stil.gzipKB / ornek.bilesenSayisi) * MATRIS.length), brotliKB: y1((ornek.stil.brotliKB / ornek.bilesenSayisi) * MATRIS.length) },
  };
}

const sonuc = {
  tarih: new Date().toISOString().slice(0, 10),
  surumler: Object.fromEntries(["radix-ui", "react-aria-components", "react-aria", "react-stately", "@internationalized/date", "react", "esbuild", "vite", "cmdk", "react-day-picker"].map((p) => [p, surum(p)])),
  not: "Küçültülmüş, üretim. React ve React DOM dışarıda. gzip 9, brotli 11. KB = 1024 bayt. React Aria: yalnızca tr-TR ve en-US metinleri (c2 hariç).",
  bilesen: Object.fromEntries(BILESENLER.map((b) => [b, bilesen[b]])), ek, toplam, cikincaDusenGzipKB: Object.fromEntries(BILESENLER.map((b) => [b, cikinca[b]])), tahmin, ikinciDerleyici: { ad: `vite ${surum("vite")}`, sonuc: ikinci },
  sureSaniye: Math.round((performance.now() - bas) / 100) / 10,
};
writeFileSync(cikti, JSON.stringify(sonuc, null, 2));

const s = (n) => String(n?.toFixed?.(2) ?? n).padStart(8);
console.log("Bileşen".padEnd(18), "Radix gz", "   br", "   | Aria gz", "   br");
for (const [b, v] of Object.entries(sonuc.bilesen)) console.log(b.padEnd(18), s(v.radix.gzipKB), s(v.radix.brotliKB), "|", s(v.aria.gzipKB), s(v.aria.brotliKB), v.radixKaynak === "radix-ui" ? "" : `(Radix: ${v.radixKaynak})`);
console.log("\nTek tek"); for (const [k, v] of Object.entries(ek)) console.log(k.padEnd(48), s(v.gzipKB), s(v.brotliKB));
console.log("\nToplam"); for (const [k, v] of Object.entries(toplam)) console.log(k.padEnd(34), s(v.gzipKB), s(v.brotliKB), " ", v.ne);
console.log("\nÇıkınca düşen (gzip KB), React Aria'da en ağır on"); for (const [k, v] of Object.entries(cikinca).sort((x, y) => y[1].aria - x[1].aria).slice(0, 10)) console.log(k.padEnd(18), `aria ${s(v.aria)}  radix ${s(v.radix)}`);
console.log(`\n${sonuc.ikinciDerleyici.ad}`); for (const [k, v] of Object.entries(ikinci)) console.log(k.padEnd(34), v.hata ?? `${s(v.gzipKB)} ${s(v.brotliKB)}`);
console.log("\nTahmin", JSON.stringify(tahmin, null, 1));
console.log(`\n${sonuc.sureSaniye} sn, sonuc-boyut.json yazıldı`);
