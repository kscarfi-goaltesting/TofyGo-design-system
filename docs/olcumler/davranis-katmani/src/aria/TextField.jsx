import { FieldError, Input, Label, Text, TextField as T } from "react-aria-components/TextField";
export function TextField({ label, hint, error, value, defaultValue, onValueChange, disabled, type }) {
  return (
    <T className="alan" type={type} value={value} defaultValue={defaultValue} onChange={onValueChange} isDisabled={disabled} isInvalid={!!error}>
      <Label>{label}</Label>
      <Input className="giris" />
      {hint && <Text slot="description">{hint}</Text>}
      <FieldError>{error}</FieldError>
    </T>
  );
}
