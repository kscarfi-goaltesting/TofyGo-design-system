import { useId } from "react";
import * as R from "radix-ui/radio-group";
export function RadioGroup({ label, options, value, defaultValue, onValueChange, disabled, name }) {
  const id = useId();
  return (
    <div className="alan">
      <span id={id}>{label}</span>
      <R.Root aria-labelledby={id} value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled} name={name}>
        {options.map((o) => (
          <label key={o.value} className="secim">
            <R.Item className="kutu yuvarlak" value={o.value} disabled={o.disabled}><R.Indicator className="isaret" /></R.Item>
            {o.label}
          </label>
        ))}
      </R.Root>
    </div>
  );
}
