import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { sehirler } from "./demolar.jsx";
const dersler = [{ value: "reading", label: "Reading" }, { value: "listening", label: "Listening" }, { value: "speaking", label: "Speaking" }, { value: "writing", label: "Writing" }];
const bos = () => {};
export function hizBaslat(K) {
  const parca = {
    Checkbox: (i, v) => <K.Checkbox key={i} label={`Örnek ${i}`} checked={v} onCheckedChange={bos} />,
    RadioGroup: (i, v) => <K.RadioGroup key={i} label={`Örnek ${i}`} options={dersler} value={v ? "reading" : "writing"} onValueChange={bos} />,
    Select: (i, v) => <K.Select key={i} label={`Örnek ${i}`} options={sehirler} value={v ? "izmir" : "ankara"} onValueChange={bos} />,
  };
  // Güncelleme gerçekten ekrana yansıdı mı: seçili öge sayısı ya da yazı
  const say = { Checkbox: (k) => k.querySelectorAll("input:checked, [aria-checked=true]").length, RadioGroup: (k) => k.querySelectorAll("input:checked, [aria-checked=true]").length, Select: (k) => [...k.querySelectorAll(".dugme")].filter((b) => b.textContent.includes("İzmir")).length };
  window.__olc = (ad, n) => {
    globalThis.gc?.();
    const kap = document.createElement("div"); document.body.append(kap);
    const kok = createRoot(kap);
    const ciz = (v) => flushSync(() => kok.render(<K.Saglayici dil="tr">{Array.from({ length: n }, (_, i) => parca[ad](i, v))}</K.Saglayici>));
    const t0 = performance.now(); ciz(false); kap.getBoundingClientRect(); void kap.offsetHeight;
    const t1 = performance.now(); ciz(true); void kap.offsetHeight;
    const t2 = performance.now(); const dogru = say[ad](kap);
    flushSync(() => kok.unmount()); kap.remove();
    return { ilk: t1 - t0, guncel: t2 - t1, dogru };
  };
  // Açılma: dokunuştan katmanın ilk boyandığı kareye kadar
  window.__ac = async (ad) => {
    globalThis.gc?.();
    const kap = document.createElement("div"); document.body.append(kap);
    const kok = createRoot(kap);
    const cok = Array.from({ length: 100 }, (_, i) => ({ value: `s${i}`, label: `Örnek seçenek ${i}` }));
    const agac = (acik) => <K.Saglayici dil="tr">{ad === "Select" ? <K.Select label="Örnek" options={cok} open={acik} onOpenChange={bos} /> : <K.Dialog title="Örnek" open={acik} onOpenChange={bos}><p>Örnek</p></K.Dialog>}</K.Saglayici>;
    flushSync(() => kok.render(agac(false)));
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
    const t0 = performance.now(); flushSync(() => kok.render(agac(true)));
    while (!document.querySelector(".katman, .pencere")?.offsetHeight) await new Promise((r) => setTimeout(r));
    const t1 = performance.now();
    flushSync(() => kok.unmount()); kap.remove();
    await new Promise((r) => setTimeout(r, 30));
    return { ilk: t1 - t0 };
  };
}
