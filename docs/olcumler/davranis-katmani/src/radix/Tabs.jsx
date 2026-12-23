import * as T from "radix-ui/tabs";
export function Tabs({ label, items, value, defaultValue, onValueChange }) {
  return (
    <T.Root value={value} defaultValue={defaultValue ?? items[0].id} onValueChange={onValueChange}>
      <T.List aria-label={label} className="sira">{items.map((o) => <T.Trigger key={o.id} value={o.id} disabled={o.disabled} className="dugme">{o.label}</T.Trigger>)}</T.List>
      {items.map((o) => <T.Content key={o.id} value={o.id}>{o.content}</T.Content>)}
    </T.Root>
  );
}
