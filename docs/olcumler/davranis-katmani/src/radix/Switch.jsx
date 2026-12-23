import * as S from "radix-ui/switch";
export function Switch({ label, checked, defaultChecked, onCheckedChange, disabled, name }) {
  return (
    <label className="secim">
      <S.Root className="kutu anahtar" checked={checked} defaultChecked={defaultChecked} onCheckedChange={onCheckedChange} disabled={disabled} name={name}><S.Thumb className="isaret" /></S.Root>
      {label}
    </label>
  );
}
