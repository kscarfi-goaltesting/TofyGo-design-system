import { Button, Group, Input, Label, NumberField } from "react-aria-components/NumberField";
export function NumberInput({ label, value, defaultValue, onValueChange, min, max, step, disabled, name }) {
  return (
    <NumberField className="alan" value={value} defaultValue={defaultValue ?? undefined} onChange={(n) => onValueChange?.(Number.isNaN(n) ? null : n)} minValue={min} maxValue={max} step={step} isDisabled={disabled} name={name}>
      <Label>{label}</Label>
      <Group className="sira"><Button slot="decrement" className="dugme">−</Button><Input className="giris" /><Button slot="increment" className="dugme">+</Button></Group>
    </NumberField>
  );
}
