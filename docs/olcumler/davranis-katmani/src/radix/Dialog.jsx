import * as D from "radix-ui/dialog";
import { useDil } from "../ortak/dil.jsx";
export function Dialog({ title, description, trigger, children, open, defaultOpen, onOpenChange, className = "pencere", overlayClassName = "perde" }) {
  const { m } = useDil();
  return (
    <D.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <D.Trigger asChild>{trigger}</D.Trigger>}
      <D.Portal>
        <D.Overlay className={overlayClassName} />
        <D.Content className={className} {...(description ? {} : { "aria-describedby": undefined })}>
          <D.Title>{title}</D.Title>
          {description && <D.Description>{description}</D.Description>}
          {children}
          <D.Close className="dugme">{m.kapat}</D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
