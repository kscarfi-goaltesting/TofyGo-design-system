import { Button } from "react-aria-components/Button";
import { Separator } from "react-aria-components/Separator";
import { ToggleButton, ToggleButtonGroup } from "react-aria-components/ToggleButtonGroup";
import { Toolbar as T } from "react-aria-components/Toolbar";
export function Toolbar({ label, actions, toggles, onAction, onTogglesChange }) {
  return (
    <T aria-label={label} className="sira">
      {actions.map((o) => <Button key={o.id} className="dugme" onPress={() => onAction?.(o.id)}>{o.label}</Button>)}
      <Separator orientation="vertical" className="ayrac" />
      <ToggleButtonGroup selectionMode="multiple" aria-label={toggles.label} className="sira" onSelectionChange={(k) => onTogglesChange?.([...k])}>
        {toggles.items.map((o) => <ToggleButton key={o.id} id={o.id} className="dugme">{o.label}</ToggleButton>)}
      </ToggleButtonGroup>
    </T>
  );
}
