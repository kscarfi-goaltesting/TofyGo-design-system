// Leeward'ın OTPInput yaklaşımı: tek gerçek alan, kutular yalnızca çizim. Yapıştırma ve SMS doldurma bedava gelir.
import { useId, useRef, useState } from "react";
import { useDeger } from "../ortak/deger.js";

export function PinInput({ label, length = 6, value, defaultValue = "", onValueChange, onComplete, disabled }) {
  const id = useId();
  const ref = useRef(null);
  const [ham, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [odakta, setOdakta] = useState(false);
  const kod = ham.replace(/\D/g, "").slice(0, length);
  const aktif = Math.min(kod.length, length - 1);
  return (
    <div className="alan">
      <label htmlFor={id}>{label}</label>
      <div className="pin" onClick={() => ref.current?.focus()}>
        <input
          ref={ref} id={id} className="pin-giris" type="text" inputMode="numeric" autoComplete="one-time-code" value={kod} disabled={disabled}
          onChange={(e) => {
            const yeni = e.target.value.replace(/\D/g, "").slice(0, length);
            ayarla(yeni);
            if (yeni.length === length && yeni !== kod) onComplete?.(yeni);
          }}
          onFocus={() => setOdakta(true)}
          onBlur={() => setOdakta(false)}
          onSelect={(e) => {
            const son = e.currentTarget.value.length;
            if (e.currentTarget.selectionStart !== son) e.currentTarget.setSelectionRange(son, son);
          }}
        />
        {Array.from({ length }, (_, i) => (
          <span key={i} aria-hidden="true" className="pin-kutu" data-aktif={(odakta && i === aktif) || undefined}>{kod[i] ?? ""}</span>
        ))}
      </div>
    </div>
  );
}
