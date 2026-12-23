import { Button } from "react-aria-components/Button";
import { Heading } from "react-aria-components/Heading";
import { Sheet as S, SheetBackdrop, SheetContent, SheetOverlay, SheetTrigger } from "react-aria-components/Sheet";
import { useDil } from "../ortak/dil.jsx";
export function Sheet({ title, trigger, children, open, defaultOpen, onOpenChange }) {
  const { m } = useDil();
  return (
    <SheetTrigger isOpen={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger}
      <SheetOverlay className="tabaka">
        <SheetBackdrop className="tabaka-perde" />
        <S className="tabaka-govde">
          <SheetContent>
            <Heading slot="title">{title}</Heading>
            {children}
            <Button slot="close" className="dugme">{m.kapat}</Button>
          </SheetContent>
        </S>
      </SheetOverlay>
    </SheetTrigger>
  );
}
