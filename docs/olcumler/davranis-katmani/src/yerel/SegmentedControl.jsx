import { useId } from "react";
import { useDeger } from "../ortak/deger.js";
// Bileşen matrisindeki gibi input type=radio grubu. Ok tuşlarını ve tek odak durağını tarayıcı sağlar.
export function SegmentedControl({ label, options, value, defaultValue, onValueChange }) {
  const ad = useId();
  const [secili, ayarla] = useDeger(value, defaultValue ?? options[0].value, onValueChange);
  return (
    <div role="radiogroup" aria-label={label} className="sira">
      {options.map((o) => (
        <label key={o.value} className="dugme bolme">
          <input type="radio" className="gizli" name={ad} value={o.value} disabled={o.disabled} checked={secili === o.value} onChange={() => ayarla(o.value)} />
          {o.label}
        </label>
      ))}
    </div>
  );
}
