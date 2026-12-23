// src/radix/DatePicker.jsx ile aynı. Ek: dışına basmak alttakine geçmez.
import { useId, useRef, useState } from "react";
import * as P from "radix-ui/popover";
import { Calendar } from "../el-yazimi/Calendar.jsx";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { useKap } from "../ortak/kap.jsx";
import { yaziya, yazilandan } from "../ortak/tarih.js";
import { useDisariKapat } from "../ortak/disari.js";
export function DatePicker({ label, value, defaultValue = null, onValueChange, min, max }) {
  const { yerel, m } = useDil();
  const id = useId();
  const [tarih, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [taslak, setTaslak] = useState(null);
  const [hata, setHata] = useState(false);
  const [acik, setAcik] = useState(false);
  const kutu = useRef(null), icerik = useRef(null), kap = useKap();
  useDisariKapat(acik, () => setAcik(false), [kutu, icerik]);
  return (
    <P.Root open={acik} onOpenChange={setAcik}>
      <div className="alan">
        <label htmlFor={id}>{label}</label>
        <P.Anchor ref={kutu} className="sira">
          <input
            id={id} className="giris" inputMode="numeric" autoComplete="off" placeholder={m.tarihBicimi} aria-invalid={hata || undefined} aria-describedby={hata ? `${id}-h` : undefined}
            value={taslak ?? (tarih ? yaziya(tarih, yerel) : "")} onChange={(e) => setTaslak(e.target.value)}
            onBlur={() => {
              if (taslak === null) return;
              const s = yazilandan(taslak, yerel);
              const bos = taslak.trim() === "";
              const iyi = s && !(min && s < min) && !(max && s > max);
              setHata(!bos && !iyi);
              if (bos) ayarla(null); else if (iyi) ayarla(s);
              setTaslak(null);
            }}
          />
          <P.Trigger className="dugme" aria-label={`${m.tarihSec}: ${label}`}>▾</P.Trigger>
        </P.Anchor>
        {hata && <span id={`${id}-h`} role="alert">{m.gecersizTarih}</span>}
      </div>
      <P.Portal container={kap}>
        <P.Content ref={icerik} className="katman" align="start" sideOffset={8} collisionPadding={12} aria-label={m.tarihSec}
          onOpenAutoFocus={(e) => { e.preventDefault(); e.currentTarget.querySelector('[tabindex="0"].gun')?.focus(); }}>
          <Calendar label={label} value={tarih} min={min} max={max} onValueChange={(s) => { setHata(false); setTaslak(null); ayarla(s); setAcik(false); }} />
        </P.Content>
      </P.Portal>
    </P.Root>
  );
}
