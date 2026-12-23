import { CheckboxGroup as G, Label } from "react-aria-components/CheckboxGroup";
import { Checkbox } from "./Checkbox.jsx";
export function CheckboxGroup({ label, options, value, defaultValue, onValueChange }) {
  return (
    <G className="alan" value={value} defaultValue={defaultValue} onChange={onValueChange}>
      <Label>{label}</Label>
      {options.map((o) => <Checkbox key={o.value} value={o.value} disabled={o.disabled} label={o.label} />)}
    </G>
  );
}
