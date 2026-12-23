import { useId } from "react";
import { useDeger } from "../ortak/deger.js";
// Ok tuşlarını ve tek odak durağını aynı "name" ile tarayıcı sağlar.
export function RadioGroup({ label, options, value, defaultValue = null, onValueChange, disabled, name }) {
  const ad = useId();
  const [secili, ayarla] = useDeger(value, defaultValue, onValueChange);
  return (
    <fieldset className="alan" disabled={disabled} role="radiogroup">
      <legend>{label}</legend>
      {options.map((o) => (
        <label key={o.value} className="secim">
          <input type="radio" className="kutu yuvarlak" name={name ?? ad} value={o.value} disabled={o.disabled} checked={secili === o.value} onChange={() => ayarla(o.value)} />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}
