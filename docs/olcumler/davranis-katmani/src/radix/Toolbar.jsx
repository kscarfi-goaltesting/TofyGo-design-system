import * as T from "radix-ui/toolbar";
export function Toolbar({ label, actions, toggles, onAction, onTogglesChange }) {
  return (
    <T.Root aria-label={label} className="sira">
      {actions.map((o) => <T.Button key={o.id} className="dugme" onClick={() => onAction?.(o.id)}>{o.label}</T.Button>)}
      <T.Separator className="ayrac" />
      <T.ToggleGroup type="multiple" aria-label={toggles.label} className="sira" onValueChange={onTogglesChange}>
        {toggles.items.map((o) => <T.ToggleItem key={o.id} value={o.id} className="dugme">{o.label}</T.ToggleItem>)}
      </T.ToggleGroup>
    </T.Root>
  );
}
