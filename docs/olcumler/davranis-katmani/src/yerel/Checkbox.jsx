import { useEffect, useRef } from "react";
export function Checkbox({ label, ariaLabel, checked, defaultChecked, indeterminate = false, onCheckedChange, disabled, name, value }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.indeterminate = indeterminate; }, [indeterminate, checked]);
  return (
    <label className="secim">
      <input ref={ref} type="checkbox" className="kutu" aria-label={ariaLabel} checked={checked} defaultChecked={defaultChecked} disabled={disabled} name={name} value={value} onChange={(e) => onCheckedChange?.(e.target.checked)} />
      {label}
    </label>
  );
}
