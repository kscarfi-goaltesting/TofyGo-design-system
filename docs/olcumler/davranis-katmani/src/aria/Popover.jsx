import { Dialog, DialogTrigger } from "react-aria-components/Dialog";
import { Popover as P } from "react-aria-components/Popover";
export function Popover({ trigger, label, children, open, defaultOpen, onOpenChange }) {
  return (
    <DialogTrigger isOpen={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger}
      <P className="katman"><Dialog aria-label={label}>{children}</Dialog></P>
    </DialogTrigger>
  );
}
