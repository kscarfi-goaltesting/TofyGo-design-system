import { useId } from "react";
export function TextField({ label, hint, error, value, defaultValue, onValueChange, disabled, type = "text", ...rest }) {
  const id = useId();
  return (
    <div className="alan">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} className="giris" value={value} defaultValue={defaultValue} disabled={disabled} aria-invalid={error ? true : undefined}
        aria-describedby={[hint && `${id}-i`, error && `${id}-h`].filter(Boolean).join(" ") || undefined} onChange={(e) => onValueChange?.(e.target.value)} {...rest} />
      {hint && <span id={`${id}-i`}>{hint}</span>}
      {error && <span id={`${id}-h`}>{error}</span>}
    </div>
  );
}
