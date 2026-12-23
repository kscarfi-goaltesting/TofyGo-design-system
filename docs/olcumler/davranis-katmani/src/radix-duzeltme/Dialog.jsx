import { useRef } from "react";
import * as D from "radix-ui/dialog";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { tetikHaric, useCikis, useRadixArka } from "./cikis.js";
export function Dialog({ title, description, trigger, children, open, defaultOpen = false, onOpenChange, className = "pencere", overlayClassName = "perde", ust }) {
  const { m } = useDil();
  const [acik, setAcik] = useDeger(open, defaultOpen, onOpenChange);
  const [duruyor, icerik] = useCikis(acik);
  useRadixArka(acik);
  const tetik = useRef(null);
  return (
    <D.Root open={acik} onOpenChange={setAcik}>
      {trigger && <D.Trigger asChild ref={tetik}>{trigger}</D.Trigger>}
      {duruyor && (
        <D.Portal forceMount>
          <D.Overlay forceMount className={`${overlayClassName} gecis`} />
          <D.Content forceMount ref={icerik} className={`${className} gecis`} onPointerDownOutside={tetikHaric(tetik)} {...(description ? {} : { "aria-describedby": undefined })}>
            {ust?.(acik, () => setAcik(false))}
            <D.Title>{title}</D.Title>
            {description && <D.Description>{description}</D.Description>}
            {children}
            <D.Close className="dugme">{m.kapat}</D.Close>
          </D.Content>
        </D.Portal>
      )}
    </D.Root>
  );
}
