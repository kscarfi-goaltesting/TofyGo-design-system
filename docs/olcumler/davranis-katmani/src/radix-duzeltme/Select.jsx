// Liste sökülmez, yoksa seçili metin kaybolur; yalnızca forceMount açılıp kapanır.
// Gövdedeki pointer-events kilidi çıkış boyunca kalır; stil.css içindeki :has() satırı onu gevşetir.
import { useId, useRef } from "react";
import * as S from "radix-ui/select";
import { useDeger } from "../ortak/deger.js";
import { useYazarakSec } from "../ortak/yazarakSec.js";
import { useKap } from "../ortak/kap.jsx";
import { GizliKapat } from "./GizliKapat.jsx";
import { tetikHaric, useCikis, useRadixArka } from "./cikis.js";
import { useDisariKapat } from "../ortak/disari.js";
export function Select({ label, options, value, defaultValue, onValueChange, placeholder, disabled, name, open, onOpenChange }) {
  const id = useId();
  const [secili, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [acik, setAcik] = useDeger(open, false, onOpenChange);
  const [duruyor, icerik] = useCikis(acik);
  useRadixArka(acik);
  const tetik = useRef(null), kap = useKap();
  useDisariKapat(acik, () => setAcik(false), [icerik, tetik]);
  const etiketler = options.map((o) => o.label);
  const kapaliyken = useYazarakSec(etiketler, (i) => !options[i].disabled && ayarla(options[i].value), acik);
  const acikken = useYazarakSec(etiketler, (i, e) => e.currentTarget.querySelectorAll("[role=option]")[i]?.focus(), acik);
  return (
    <div className="alan">
      <label htmlFor={id}>{label}</label>
      <S.Root value={secili ?? ""} onValueChange={ayarla} disabled={disabled} name={name} open={acik} onOpenChange={setAcik}>
        <S.Trigger ref={tetik} id={id} className="dugme" onKeyDown={kapaliyken}><S.Value placeholder={placeholder} /></S.Trigger>
        <S.Portal container={kap}><div>
          <S.Content forceMount={duruyor || undefined} ref={icerik} className="katman liste gecis" position="popper" sideOffset={4} collisionPadding={12} onKeyDown={acikken} onPointerDownOutside={tetikHaric(tetik)}>
            <S.Viewport>
              {options.map((o) => <S.Item key={o.value} value={o.value} disabled={o.disabled} className="secenek"><S.ItemText>{o.label}</S.ItemText></S.Item>)}
            </S.Viewport>
          </S.Content>
          {acik && <GizliKapat kapat={() => setAcik(false)} />}
        </div></S.Portal>
      </S.Root>
    </div>
  );
}
