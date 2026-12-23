// src/radix/DatePicker.jsx ile aynı elle yazılmış alan; katman React Aria Popover ve Dialog.
import { useId, useRef, useState } from "react";
import { Popover } from "react-aria-components/Popover";
import { Dialog } from "react-aria-components/Dialog";
import { Calendar } from "../el-yazimi/Calendar.jsx";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { yaziya, yazilandan } from "../ortak/tarih.js";
export function DatePicker({ label, value, defaultValue = null, onValueChange, min, max }) {
  const { yerel, m } = useDil();
  const id = useId();
  const tetik = useRef(null);
  const [tarih, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [taslak, setTaslak] = useState(null);
  const [hata, setHata] = useState(false);
  const [acik, setAcik] = useState(false);
  return (
    <>
      <div className="alan">
        <label htmlFor={id}>{label}</label>
        <div className="sira">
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
          <button type="button" ref={tetik} className="dugme" aria-label={`${m.tarihSec}: ${label}`} aria-expanded={acik} aria-haspopup="dialog" onClick={() => setAcik(!acik)}>▾</button>
        </div>
        {hata && <span id={`${id}-h`} role="alert">{m.gecersizTarih}</span>}
      </div>
      <Popover className="katman" triggerRef={tetik} placement="bottom start" isOpen={acik} onOpenChange={setAcik}>
        <Dialog aria-label={m.tarihSec} ref={(e) => { const g = e?.querySelector('[tabindex="0"].gun'); if (g && !e.dataset.odak) { e.dataset.odak = "1"; g.focus(); } }}>
          <Calendar label={label} value={tarih} min={min} max={max} onValueChange={(s) => { setHata(false); setTaslak(null); ayarla(s); setAcik(false); }} />
        </Dialog>
      </Popover>
    </>
  );
}
