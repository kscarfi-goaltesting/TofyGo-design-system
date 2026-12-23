import * as P from "radix-ui/popover";
export function Popover({ trigger, label, children, open, defaultOpen, onOpenChange }) {
  return (
    <P.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <P.Trigger asChild>{trigger}</P.Trigger>
      <P.Portal>
        <P.Content className="katman" aria-label={label} sideOffset={8} collisionPadding={12}>{children}</P.Content>
      </P.Portal>
    </P.Root>
  );
}
