import { Switch as S } from "react-aria-components/Switch";
export function Switch({ label, checked, defaultChecked, onCheckedChange, disabled, name }) {
  return (
    <S className="secim" isSelected={checked} defaultSelected={defaultChecked} onChange={onCheckedChange} isDisabled={disabled} name={name}>
      <span className="kutu anahtar" aria-hidden="true"><span className="isaret" /></span>
      {label}
    </S>
  );
}
