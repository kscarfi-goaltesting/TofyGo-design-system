// Üç ölçüm betiğinin ortak derleme ayarları.
import { build } from "esbuild";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

export const KOK = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
export const surum = (p) => JSON.parse(require("node:fs").readFileSync(path.join(KOK, "node_modules", p, "package.json"), "utf8")).version;

const bos = require.resolve("@react-aria/optimize-locales-plugin/empty.js");
// React Aria 30'dan çok dilin metnini taşır. Bu süzgeç yalnızca istenen dilleri bırakır.
// Resmî eklentinin (2.1.1) esbuild uyarlaması yükleyicisiz bir ad alanı döndürüp hata veriyor; aynı işi yapan küçük karşılığı budur.
export const dilSuzgeci = (diller) => ({
  name: "dil-suzgeci",
  setup(b) {
    b.onResolve({ filter: /[a-z]{2}-[A-Z]{2}(\.m?js)?$/ }, (a) => {
      if (!/[\\/](react-aria|react-stately|react-aria-components|@react-aria|@react-stately)[\\/]/.test(a.importer)) return;
      const kod = a.path.match(/([a-z]{2}-[A-Z]{2})(\.m?js)?$/)[1];
      if (!diller.includes(kod)) return { path: bos };
    });
  },
});

export const REACT_DISARIDA = ["react", "react/*", "react-dom", "react-dom/*"];

export async function derle(kaynak, { diller = ["tr-TR", "en-US"], disarida = REACT_DISARIDA, uretim = true, kucult = true, bicim = "esm", eklenti = [], platform = "browser", meta = false } = {}) {
  const s = await build({
    stdin: { contents: kaynak, resolveDir: KOK, loader: "jsx", sourcefile: "giris.jsx" },
    bundle: true, write: false, minify: kucult, format: bicim, target: "es2022", platform, jsx: "automatic", jsxDev: !uretim,
    external: disarida, legalComments: "none", metafile: meta, logLevel: "silent",
    define: { "process.env.NODE_ENV": JSON.stringify(uretim ? "production" : "development") },
    plugins: [...(diller ? [dilSuzgeci(diller)] : []), ...eklenti],
  });
  return { kod: s.outputFiles[0].contents, meta: s.metafile };
}

export const boyut = (kod) => ({
  ham: kod.length,
  gzip: zlib.gzipSync(kod, { level: 9 }).length,
  brotli: zlib.brotliCompressSync(kod, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: kod.length } }).length,
});
export const kb = (n) => Math.round((n / 1024) * 100) / 100;

export const BILESENLER = [
  "Accordion", "Button", "Calendar", "Checkbox", "CheckboxGroup", "Combobox", "ContextMenu", "DatePicker", "Dialog", "DropdownMenu", "FileUpload", "IconButton",
  "NumberInput", "PinInput", "Popover", "RadioGroup", "RangeSlider", "SegmentedControl", "Select", "Sheet", "Slider", "Switch", "Table", "Tabs", "TagInput",
  "TextField", "TimePicker", "Toast", "Toolbar", "Tooltip",
];
// Radix'in parçası olmayan, bizim yazdığımız bileşenler.
export const RADIX_BOSLUK = ["Calendar", "CheckboxGroup", "Combobox", "DatePicker", "FileUpload", "NumberInput", "Table", "TagInput", "TimePicker"];
export const RADIX_YEREL = ["Button", "IconButton", "TextField"];
export const YEREL = ["Button", "IconButton", "Checkbox", "CheckboxGroup", "RadioGroup", "SegmentedControl", "Switch", "TextField"];

// Bileşen matrisindeki dağılım. Basit denetimler yerel ögedir; yollar yalnızca kalanda ayrılır.
//   radix        Radix, vermediği beşi elle            aria     React Aria, beşi de ondan
//   radix-paket  Radix, üçü cmdk ve react-day-picker   aria-el  React Aria, beşi elle
export const BES = ["Calendar", "Combobox", "DatePicker", "TagInput", "TimePicker"];
const EKLI = {
  radix: ["radix-duzeltme", ["Combobox", "ContextMenu", "DatePicker", "Dialog", "DropdownMenu", "Popover", "RangeSlider", "Select", "Sheet", "Slider", "Tooltip"]],
  aria: ["karma-aria", ["Combobox", "RangeSlider", "Select", "Sheet", "Slider", "Toast", "Toolbar", "Tooltip"]],
};
export const ekli = (kut) => (b) => (EKLI[kut][1].includes(b) ? EKLI[kut][0] : kut);
export const MATRIS_DISI = [...YEREL, "Table", "NumberInput", "PinInput", "FileUpload"]; // davranış katmanına değmeyenler
export const matris = (yol) => (b) => {
  if (YEREL.includes(b) || b === "Table") return "yerel";
  if (MATRIS_DISI.includes(b)) return "el-yazimi";
  if (yol === "aria-el" && BES.includes(b)) return "aria-el-yazimi";
  if (yol === "radix-paket" && ["Calendar", "Combobox", "DatePicker"].includes(b)) return "paket";
  return ekli(yol.split("-")[0])(b);
};
// React Aria yolunda her uygulamanın ayrıca taşıdığı iki parça: dil sağlayıcı ve yerel düğmeyi tetikleyici yapan sargı.
export const ARIA_ARAC = `export { I18nProvider } from "react-aria-components/I18nProvider"; export { Pressable } from "react-aria-components/Pressable";`;

export const adlar = (b) => (b === "Toast" ? "ToastProvider, useToast" : b);
export const disaAktar = (yol) => (b) => `export { ${adlar(b)} } from "./src/${yol(b)}/${b}.jsx";`;
