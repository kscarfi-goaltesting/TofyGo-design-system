import * as O from "@radix-ui/react-one-time-password-field";
import { useId } from "react";
export function PinInput({ label, length = 6, value, defaultValue, onValueChange, onComplete, disabled }) {
  const id = useId();
  return (
    <div className="alan">
      <span id={id}>{label}</span>
      <O.Root aria-labelledby={id} className="sira" value={value} defaultValue={defaultValue} disabled={disabled} onValueChange={(d) => { onValueChange?.(d); if (d.length === length) onComplete?.(d); }}>
        {Array.from({ length }, (_, i) => <O.Input key={i} className="pin-kutu" />)}
        <O.HiddenInput />
      </O.Root>
    </div>
  );
}
