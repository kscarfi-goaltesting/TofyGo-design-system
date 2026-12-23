import { Dialog as D, DialogTrigger, Heading } from "react-aria-components/Dialog";
import { Modal, ModalOverlay } from "react-aria-components/Modal";
import { Text } from "react-aria-components/Text";
import { Button } from "react-aria-components/Button";
import { useDil } from "../ortak/dil.jsx";
export function Dialog({ title, description, trigger, children, open, defaultOpen, onOpenChange, className = "pencere", overlayClassName = "perde" }) {
  const { m } = useDil();
  const durum = { isOpen: open, defaultOpen, onOpenChange };
  const icerik = (
    <ModalOverlay isDismissable className={overlayClassName} {...(trigger ? {} : durum)}>
      <Modal className={className}>
        <D>
          <Heading slot="title">{title}</Heading>
          {description && <Text slot="description" elementType="p">{description}</Text>}
          {children}
          <Button slot="close" className="dugme">{m.kapat}</Button>
        </D>
      </Modal>
    </ModalOverlay>
  );
  return trigger ? <DialogTrigger {...durum}>{trigger}{icerik}</DialogTrigger> : icerik;
}
