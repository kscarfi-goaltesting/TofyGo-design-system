import { Button, Label, ListBox, ListBoxItem, Popover, Select as S, SelectValue } from "react-aria-components/Select";
export function Select({ label, options, value, defaultValue, onValueChange, placeholder, disabled, name, open, onOpenChange }) {
  return (
    <S className="alan" value={value} defaultValue={defaultValue} onChange={onValueChange} placeholder={placeholder} isDisabled={disabled} name={name} isOpen={open} onOpenChange={onOpenChange}>
      <Label>{label}</Label>
      <Button className="dugme"><SelectValue /></Button>
      <Popover className="katman liste" offset={4}>
        <ListBox>{options.map((o) => <ListBoxItem key={o.value} id={o.value} isDisabled={o.disabled} className="secenek">{o.label}</ListBoxItem>)}</ListBox>
      </Popover>
    </S>
  );
}
