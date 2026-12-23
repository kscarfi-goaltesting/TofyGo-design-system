import * as M from "radix-ui/dropdown-menu";
export function DropdownMenu({ trigger, items, onAction, open, onOpenChange }) {
  return (
    <M.Root open={open} onOpenChange={onOpenChange}>
      <M.Trigger asChild>{trigger}</M.Trigger>
      <M.Portal>
        <M.Content className="katman liste" sideOffset={8} collisionPadding={12}>
          {items.map((o) => <M.Item key={o.id} disabled={o.disabled} className="secenek" onSelect={() => onAction?.(o.id)}>{o.label}</M.Item>)}
        </M.Content>
      </M.Portal>
    </M.Root>
  );
}
