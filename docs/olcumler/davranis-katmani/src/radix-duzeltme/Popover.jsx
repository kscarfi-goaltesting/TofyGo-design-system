import { useRef } from "react";
import * as P from "radix-ui/popover";
import { useDeger } from "../ortak/deger.js";
import { useKap } from "../ortak/kap.jsx";
import { tetikHaric, useCikis } from "./cikis.js";
import { useDisariKapat } from "../ortak/disari.js";
export function Popover({ trigger, label, children, open, defaultOpen = false, onOpenChange }) {
  const [acik, setAcik] = useDeger(open, defaultOpen, onOpenChange);
  const [duruyor, icerik] = useCikis(acik);
  const tetik = useRef(null), kap = useKap();
  useDisariKapat(acik, () => setAcik(false), [icerik, tetik]);
  return (
    <P.Root open={acik} onOpenChange={setAcik}>
      <P.Trigger asChild ref={tetik}>{trigger}</P.Trigger>
      {duruyor && (
        <P.Portal forceMount container={kap}>
          <P.Content forceMount ref={icerik} className="katman gecis" aria-label={label} sideOffset={8} collisionPadding={12} onPointerDownOutside={tetikHaric(tetik)}>{children}</P.Content>
        </P.Portal>
      )}
    </P.Root>
  );
}
