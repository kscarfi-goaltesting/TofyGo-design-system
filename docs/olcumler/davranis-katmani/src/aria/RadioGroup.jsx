import { Label, Radio, RadioGroup as G } from "react-aria-components/RadioGroup";
export function RadioGroup({ label, options, value, defaultValue, onValueChange, disabled, name }) {
  return (
    <G className="alan" value={value} defaultValue={defaultValue} onChange={onValueChange} isDisabled={disabled} name={name}>
      <Label>{label}</Label>
      {options.map((o) => (
        <Radio key={o.value} value={o.value} isDisabled={o.disabled} className="secim">
          <span className="kutu yuvarlak" aria-hidden="true"><span className="isaret" /></span>
          {o.label}
        </Radio>
      ))}
    </G>
  );
}
