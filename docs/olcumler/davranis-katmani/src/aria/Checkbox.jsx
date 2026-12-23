import { Checkbox as C } from "react-aria-components/Checkbox";
export function Checkbox({ label, ariaLabel, checked, defaultChecked, indeterminate, onCheckedChange, disabled, ...rest }) {
  return (
    <C className="secim" aria-label={ariaLabel} isSelected={checked} defaultSelected={defaultChecked} isIndeterminate={indeterminate} onChange={onCheckedChange} isDisabled={disabled} {...rest}>
      <span className="kutu" aria-hidden="true"><span className="isaret" /></span>
      {label}
    </C>
  );
}
