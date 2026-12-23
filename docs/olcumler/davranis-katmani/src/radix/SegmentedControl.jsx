import * as T from "radix-ui/toggle-group";
import { useDeger } from "../ortak/deger.js";
export function SegmentedControl({ label, options, value, defaultValue, onValueChange }) {
  const [secili, ayarla] = useDeger(value, defaultValue ?? options[0].value, onValueChange);
  return (
    // Radix seçimi boşaltmaya izin verir; bölmeli denetimde her zaman bir seçim kalır.
    <T.Root type="single" aria-label={label} className="sira" value={secili} onValueChange={(d) => d && ayarla(d)}>
      {options.map((o) => <T.Item key={o.value} value={o.value} disabled={o.disabled} className="dugme">{o.label}</T.Item>)}
    </T.Root>
  );
}
