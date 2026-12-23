import { ToggleButton, ToggleButtonGroup } from "react-aria-components/ToggleButtonGroup";
const kume = (v) => (v === undefined ? undefined : [v]);
export function SegmentedControl({ label, options, value, defaultValue, onValueChange }) {
  return (
    <ToggleButtonGroup aria-label={label} className="sira" selectionMode="single" disallowEmptySelection selectedKeys={kume(value)} defaultSelectedKeys={kume(defaultValue ?? options[0].value)} onSelectionChange={(k) => onValueChange?.([...k][0])}>
      {options.map((o) => <ToggleButton key={o.value} id={o.value} isDisabled={o.disabled} className="dugme">{o.label}</ToggleButton>)}
    </ToggleButtonGroup>
  );
}
