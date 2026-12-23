import { useId } from "react";
import * as S from "radix-ui/select";
export function Select({ label, options, value, defaultValue, onValueChange, placeholder, disabled, name, open, onOpenChange, harfDili }) {
  const id = useId();
  return (
    <div className="alan">
      <label htmlFor={id}>{label}</label>
      <S.Root value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled} name={name} open={open} onOpenChange={onOpenChange}>
        <S.Trigger id={id} className="dugme"><S.Value placeholder={placeholder} /></S.Trigger>
        <S.Portal>
          <S.Content className="katman liste" position="popper" sideOffset={4} collisionPadding={12}>
            <S.Viewport>
              {options.map((o) => <S.Item key={o.value} value={o.value} disabled={o.disabled} textValue={harfDili && o.label.toLocaleLowerCase(harfDili)} className="secenek"><S.ItemText>{o.label}</S.ItemText></S.Item>)}
            </S.Viewport>
          </S.Content>
        </S.Portal>
      </S.Root>
    </div>
  );
}
