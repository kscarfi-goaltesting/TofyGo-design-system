// Bileşen başına ve toplam boyut. React ve React DOM sayılmaz. 1 KB = 1024 bayt.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { BILESENLER, KOK, RADIX_BOSLUK, RADIX_YEREL, REACT_DISARIDA, YEREL, boyut, derle, disaAktar, kb, surum } from "./ortak-derleme.mjs";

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
// Davranış testlerinde karma-radix ve karma-aria kümelerinin kullandığı küçük düzeltmeler.
const DUZELTME = { radix: ["radix-duzeltme", ["Dialog", "Sheet", "Popover", "DropdownMenu", "Select", "ContextMenu", "Slider", "RangeSlider", "Tooltip"]], aria: ["karma-aria", ["Select", "Toast", "Toolbar", "Slider", "RangeSlider", "Tooltip", "Combobox", "Sheet"]] };
const duzeltilmis = (yol) => (b) => { const [klasor, liste] = DUZELTME[yol(b)] ?? []; return liste?.includes(b) ? klasor : yol(b); };
const paketli = (b) => (["Calendar", "DatePicker", "Combobox"].includes(b) ? "paket" : "radix");
const karmaRadix = (b) => (YEREL.includes(b) || b === "Table" ? "yerel" : "radix");
// Tablo bileşik bir araçtır, bu senaryoda kütüphaneden gelir; içindeki seçim kutusu yereldir.
const karmaAria = (b) => (YEREL.includes(b) ? "yerel" : b === "Table" ? "karma-aria" : "aria");
// Bileşen matrisi bu dördünü de yerel öge olarak istiyor: NumberInput, PinInput, FileUpload, Table.
const MATRIS_YEREL = ["NumberInput", "PinInput", "FileUpload"];
const matris = (kut) => (b) => (YEREL.includes(b) || b === "Table" ? "yerel" : MATRIS_YEREL.includes(b) ? "el-yazimi" : kut);
const TARIH_ETIKET = ["Calendar", "DatePicker", "TimePicker", "TagInput"];
const SORU = ["Button", "IconButton", "RadioGroup", "Popover", "Dialog"];
// Matriste kitlesi "Çocuk" olan bileşenler
const COCUK = ["Button", "IconButton", "TextField", "Checkbox", "CheckboxGroup", "RadioGroup", "Switch", "PinInput", "Slider", "SegmentedControl", "Select", "Tabs", "Dialog", "Sheet", "Popover", "Tooltip", "Toast", "Accordion"];
const senaryo = {
  a_radix_parcalari: { ne: `Yalnızca Radix'in verdiği parçalar (${radixParcalari.length} bileşen; Button, IconButton ve TextField yerel öge)`, kaynak: topla(radixParcalari, () => "radix") },
  b1_radix_el_yazimi: { ne: "Radix + boşluklar için Leeward kalıbında el yazımı kod (30 bileşen)", kaynak: topla(BILESENLER, () => "radix") },
  b1d_radix_duzeltilmis: { ne: "b1 + küçük düzeltmelerimiz: çıkış kancası, durgun arka plan, Türkçe yazarak seçme, dokunma ekleri, sürüklenen Sheet (30 bileşen)", kaynak: topla(BILESENLER, duzeltilmis(() => "radix")) },
  b2_radix_paket: { ne: "Radix + cmdk + react-day-picker, kalanı el yazımı (30 bileşen)", kaynak: topla(BILESENLER, paketli) },
  c_react_aria: { ne: "React Aria, yalnızca Türkçe ve İngilizce metin (30 bileşen)", kaynak: topla(BILESENLER, () => "aria") },
  c2_react_aria_tum_diller: { ne: "React Aria, dil süzgeci olmadan (30 bileşen)", kaynak: topla(BILESENLER, () => "aria"), diller: null },
  d1_karma_radix: { ne: "Yerel basit denetimler + Radix + el yazımı (30 bileşen)", kaynak: topla(BILESENLER, karmaRadix) },
  d2_karma_react_aria: { ne: "Yerel basit denetimler + React Aria (30 bileşen)", kaynak: topla(BILESENLER, karmaAria) },
  f1_matris_radix: { ne: "Bileşen matrisindeki dağılım: basit denetimler, NumberInput, PinInput, FileUpload ve Table yerel; kalanı Radix + düzeltmeler + el yazımı (30 bileşen; testlerdeki karma-radix)", kaynak: topla(BILESENLER, duzeltilmis(matris("radix"))) },
  f2_matris_react_aria: { ne: "Aynı dağılım, kalanı React Aria + düzeltmeler (30 bileşen; testlerdeki karma-aria)", kaynak: topla(BILESENLER, duzeltilmis(matris("aria"))) },
  f2t_matris_react_aria_tum_diller: { ne: "f2, uygulama dil süzgecini kurmazsa", kaynak: topla(BILESENLER, duzeltilmis(matris("aria"))), diller: null },
  f3_matris_react_aria_tarihsiz: { ne: "f2'den Calendar, DatePicker, TimePicker ve TagInput çıkarılmış (26 bileşen)", kaynak: topla(BILESENLER.filter((b) => !TARIH_ETIKET.includes(b)), duzeltilmis(matris("aria"))) },
  f4_matris_radix_tarihsiz: { ne: "f1'den aynı dört bileşen çıkarılmış (26 bileşen)", kaynak: topla(BILESENLER.filter((b) => !TARIH_ETIKET.includes(b)), duzeltilmis(matris("radix"))) },
  g1_cocuk_radix: { ne: `Kitlesi çocuk olan ${COCUK.length} bileşen, f1 dağılımı`, kaynak: topla(COCUK, duzeltilmis(matris("radix"))) },
  g2_cocuk_react_aria: { ne: `Kitlesi çocuk olan ${COCUK.length} bileşen, f2 dağılımı`, kaynak: topla(COCUK, duzeltilmis(matris("aria"))) },
  e1_soru_ekrani_radix: { ne: "Çocuk soru ekranı: Button, IconButton, RadioGroup, Popover, Dialog; Radix", kaynak: topla(SORU, () => "radix") },
  e2_soru_ekrani_react_aria: { ne: "Aynı ekran; React Aria", kaynak: topla(SORU, () => "aria") },
  e3_soru_ekrani_karma_radix: { ne: "Aynı ekran; yerel + Radix + düzeltmeler", kaynak: topla(SORU, duzeltilmis(karmaRadix)) },
  e4_soru_ekrani_karma_react_aria: { ne: "Aynı ekran; yerel + React Aria", kaynak: topla(SORU, karmaAria) },
};
const olculen = Object.fromEntries(await Promise.all(Object.entries(senaryo).map(async ([k, { ne, kaynak, diller }]) => {
  const s = await olc(kaynak, diller === undefined ? {} : { diller });
  return [k, { ne, ...soyle(s), butceninKalaniKB: { gzip: kb(110 * 1024 - s.gzipKB * 1024), brotli: kb(110 * 1024 - s.brotliKB * 1024) }, paketPaylariHamKB: paylar(s.meta) }];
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
for (const k of ["b1_radix_el_yazimi", "c_react_aria", "f1_matris_radix", "f2_matris_react_aria"]) {
  try { ikinci[k] = await viteOlc(senaryo[k].kaynak); } catch (e) { ikinci[k] = { hata: String(e.message).slice(0, 300) }; }
}

// 5. Kendi kodumuza ne kadar yer gerekir? Leeward'ın kendi kodu (Radix ve ikon verisi hariç) örnek alınır. Kaynağı yalnızca okunur, çıktı bellekte kalır.
const LEEWARD = process.env.LEEWARD_SRC ?? path.join(KOK, "../../../../leeward-design-system/packages/react/src");
let kendiKod = null;
if (existsSync(LEEWARD)) {
  const { build } = await import("esbuild");
  const s = await build({
    entryPoints: [`${LEEWARD}/index.ts`], bundle: true, write: false, outdir: "/yazilmaz", minify: true, format: "esm", target: "es2022", jsx: "automatic", logLevel: "silent", define: { "process.env.NODE_ENV": '"production"' },
    plugins: [{ name: "disarida", setup(b) {
      b.onResolve({ filter: /^[^./]/ }, (a) => (a.kind === "entry-point" ? undefined : { path: a.path, external: true }));
      b.onLoad({ filter: /icons\.generated\.ts$/ }, (a) => ({ loader: "js", contents: [...readFileSync(a.path, "utf8").matchAll(/export (?:const|function) (\w+)/g)].map((m) => `export const ${m[1]} = {};`).join("\n") }));
    } }],
  });
  const b = boyut(s.outputFiles.find((f) => f.path.endsWith(".js")).contents), klasor = (d) => readdirSync(`${LEEWARD}/${d}`, { withFileTypes: true }).filter((x) => x.isDirectory()).length;
  const n = klasor("components") + klasor("patterns");
  kendiKod = { ne: "Leeward'ın kendi kodu, Radix ve ikon verisi hariç", bilesenSayisi: n, gzipKB: kb(b.gzip), brotliKB: kb(b.brotli), bilesenBasinaGzipKB: kb(b.gzip / n), bilesenBasinaBrotliKB: kb(b.brotli / n) };
}

const sonuc = {
  tarih: new Date().toISOString().slice(0, 10),
  surumler: Object.fromEntries(["radix-ui", "react-aria-components", "react-aria", "react-stately", "@internationalized/date", "react", "esbuild", "vite", "cmdk", "react-day-picker"].map((p) => [p, surum(p)])),
  not: "Küçültülmüş, üretim. React ve React DOM dışarıda. gzip 9, brotli 11. KB = 1024 bayt. React Aria: yalnızca tr-TR ve en-US metinleri (c2 hariç).",
  bilesen: Object.fromEntries(BILESENLER.map((b) => [b, bilesen[b]])), ek, toplam, cikincaDusenGzipKB: Object.fromEntries(BILESENLER.map((b) => [b, cikinca[b]])), kendiKodTahmini: kendiKod, ikinciDerleyici: { ad: `vite ${surum("vite")}`, sonuc: ikinci },
  sureSaniye: Math.round((performance.now() - bas) / 100) / 10,
};
writeFileSync(path.join(KOK, "sonuc-boyut.json"), JSON.stringify(sonuc, null, 2));

const s = (n) => String(n?.toFixed?.(2) ?? n).padStart(8);
console.log("Bileşen".padEnd(18), "Radix gz", "   br", "   | Aria gz", "   br");
for (const [b, v] of Object.entries(sonuc.bilesen)) console.log(b.padEnd(18), s(v.radix.gzipKB), s(v.radix.brotliKB), "|", s(v.aria.gzipKB), s(v.aria.brotliKB), v.radixKaynak === "radix-ui" ? "" : `(Radix: ${v.radixKaynak})`);
console.log("\nTek tek"); for (const [k, v] of Object.entries(ek)) console.log(k.padEnd(48), s(v.gzipKB), s(v.brotliKB));
console.log("\nToplam"); for (const [k, v] of Object.entries(toplam)) console.log(k.padEnd(34), s(v.gzipKB), s(v.brotliKB), " ", v.ne);
console.log("\nÇıkınca düşen (gzip KB), React Aria'da en ağır on"); for (const [k, v] of Object.entries(cikinca).sort((x, y) => y[1].aria - x[1].aria).slice(0, 10)) console.log(k.padEnd(18), `aria ${s(v.aria)}  radix ${s(v.radix)}`);
console.log(`\n${sonuc.ikinciDerleyici.ad}`); for (const [k, v] of Object.entries(ikinci)) console.log(k.padEnd(34), v.hata ?? `${s(v.gzipKB)} ${s(v.brotliKB)}`);
console.log("\nKendi kodumuz için örnek", JSON.stringify(kendiKod));
console.log(`\n${sonuc.sureSaniye} sn, sonuc-boyut.json yazıldı`);
