// GEÇİCİ: SegmentedControl, Switch ve Select kütüphaneye girince bu dosya silinir.
import type { SegmentedControlProps, SelectProps, SwitchProps } from '@tofygo/core';

export function SegmentedControl({ label, hideLabel, options, value, onChange }: SegmentedControlProps) {
  return (
    <span role="group" aria-label={label} style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 4 }}>
      {!hideLabel && <span>{label}</span>}
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange?.(option.value)} style={{ minHeight: 40, padding: '0 12px', borderRadius: 14, border: 0, background: option.value === value ? 'var(--tg-surface-selected)' : 'none', color: 'inherit', font: 'inherit' }}>
          {option.label}
        </button>
      ))}
    </span>
  );
}
export function Switch({ label, checked, onChange }: SwitchProps) {
  return (
    <label>
      <input type="checkbox" checked={checked} onChange={(event) => onChange?.(event.target.checked)} /> {label}
    </label>
  );
}
export function Select({ label, options, value, onChange }: SelectProps) {
  return (
    <label>
      {label}{' '}
      <select value={value ?? ''} onChange={(event) => onChange?.(event.target.value)}>
        {options.map((option) => (
          <option key={option.value}>{option.value}</option>
        ))}
      </select>
    </label>
  );
}
