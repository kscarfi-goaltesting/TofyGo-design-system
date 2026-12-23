export function Switch({ label, checked, defaultChecked, onCheckedChange, disabled, name }) {
  return (
    <label className="secim">
      <input type="checkbox" role="switch" className="kutu anahtar" checked={checked} defaultChecked={defaultChecked} disabled={disabled} name={name} onChange={(e) => onCheckedChange?.(e.target.checked)} />
      {label}
    </label>
  );
}
