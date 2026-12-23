import { useDeger } from "../ortak/deger.js";

// Soru, fieldset ve legend ile okunur. Kutu dışarıdan gelir.
export function onayGrubuYap(Checkbox) {
  return function CheckboxGroup({ label, options, value, defaultValue = [], onValueChange }) {
    const [secili, ayarla] = useDeger(value, defaultValue, onValueChange);
    return (
      <fieldset className="alan">
        <legend>{label}</legend>
        {options.map((o) => (
          <Checkbox key={o.value} label={o.label} value={o.value} disabled={o.disabled} checked={secili.includes(o.value)}
            onCheckedChange={(ac) => ayarla(ac ? [...secili, o.value] : secili.filter((v) => v !== o.value))} />
        ))}
      </fieldset>
    );
  };
}
