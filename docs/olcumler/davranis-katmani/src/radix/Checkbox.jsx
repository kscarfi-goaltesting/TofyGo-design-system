import * as C from "radix-ui/checkbox";
export function Checkbox({ label, ariaLabel, checked, defaultChecked, indeterminate, onCheckedChange, disabled, name, value }) {
  return (
    <label className="secim">
      <C.Root className="kutu" aria-label={ariaLabel} checked={indeterminate ? "indeterminate" : checked} defaultChecked={defaultChecked} onCheckedChange={(d) => onCheckedChange?.(d === true)} disabled={disabled} name={name} value={value}>
        <C.Indicator className="isaret" />
      </C.Root>
      {label}
    </label>
  );
}
