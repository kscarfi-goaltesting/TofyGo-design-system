import * as M from "radix-ui/context-menu";
export function ContextMenu({ children, items, onAction }) {
  return (
    <M.Root>
      <M.Trigger asChild>{children}</M.Trigger>
      <M.Portal>
        <M.Content className="katman liste" collisionPadding={12}>
          {items.map((o) => <M.Item key={o.id} disabled={o.disabled} className="secenek" onSelect={() => onAction?.(o.id)}>{o.label}</M.Item>)}
        </M.Content>
      </M.Portal>
    </M.Root>
  );
}
