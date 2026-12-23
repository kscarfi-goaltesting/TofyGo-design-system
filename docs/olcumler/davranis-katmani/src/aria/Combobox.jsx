import { Button, ComboBox, Input, Label, ListBox, ListBoxItem, Popover } from "react-aria-components/ComboBox";
import { useDil } from "../ortak/dil.jsx";
import { icerir } from "../ortak/katla.js";
export function Combobox({ label, options, value, defaultValue, onValueChange, placeholder, disabled, name, filter = icerir, onOpenChange }) {
  const { m } = useDil();
  return (
    <ComboBox className="alan" value={value} defaultValue={defaultValue} onChange={onValueChange} isDisabled={disabled} name={name} defaultFilter={filter} allowsEmptyCollection onOpenChange={onOpenChange}>
      <Label>{label}</Label>
      <div className="sira"><Input className="giris" placeholder={placeholder} /><Button className="dugme">▾</Button></div>
      <Popover className="katman liste" offset={4}>
        <ListBox renderEmptyState={() => m.sonucYok}>{options.map((o) => <ListBoxItem key={o.value} id={o.value} className="secenek">{o.label}</ListBoxItem>)}</ListBox>
      </Popover>
    </ComboBox>
  );
}
