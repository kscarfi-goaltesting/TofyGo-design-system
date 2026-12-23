// Bir kütüphanenin penceresi içinde ötekinin katmanı. ?dis=radix|aria&ic=radix|aria
// &kap: içteki katman gövdeye değil, pencerenin içindeki kaba çizilir.
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { I18nProvider } from "react-aria-components/I18nProvider";
import { KapBaglami } from "../ortak/kap.jsx";
import { DilBaglami } from "../ortak/dil.jsx";
import { Button } from "../yerel/Button.jsx";
import { sehirler } from "./demolar.jsx";
import * as R from "./kume-karma-radix.jsx";
import * as A from "./kume-karma-aria.jsx";
const p = new URLSearchParams(location.search);
const sec = (ad) => (p.get(ad) === "aria" ? A : R);
const Dis = sec("dis"), Ic = sec("ic");
globalThis.__olaylar = [];
const olay = (ad) => (deger) => __olaylar.push({ ad, deger: deger?.target ? "olay" : deger });
document.documentElement.dataset.hareketsiz = "";
function Kap({ children }) {
  const [el, setEl] = useState(null);
  if (!p.has("kap")) return children;
  return <div ref={setEl}>{el && <KapBaglami value={el}><UNSAFE_PortalProvider getContainer={() => el}>{children}</UNSAFE_PortalProvider></KapBaglami>}</div>;
}
function Sayfa() {
  const [, yenile] = useState(0);
  return (
    <I18nProvider locale="tr-TR"><DilBaglami value="tr"><main>
      <Dis.Dialog title="Örnek pencere" trigger={<Button>Aç</Button>} onOpenChange={() => yenile((n) => n + 1)}>
        <Kap>
        <Ic.Select label="Şehir" options={sehirler} placeholder="Seçin" onValueChange={olay("select")} />
        <Ic.Popover label="Seçenekler" trigger={<Button>Seçenekler</Button>}><Button onPress={olay("ic")}>Devam et</Button><input aria-label="iç alan" className="giris" /></Ic.Popover>
        <Ic.DatePicker label="Tarih" defaultValue="2026-12-15" onValueChange={olay("tarih")} />
        <Ic.Combobox label="Şehir ara" options={sehirler} onValueChange={olay("combobox")} />
        </Kap>
      </Dis.Dialog>
    </main></DilBaglami></I18nProvider>
  );
}
createRoot(document.getElementById("kok")).render(<Sayfa />);
