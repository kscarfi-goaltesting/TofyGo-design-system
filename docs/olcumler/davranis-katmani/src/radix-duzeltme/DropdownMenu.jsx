// Dokunmada pointerdown yerine click ile açılır: kaydırma tetikleyicinin üstünde başlarsa menü açılmaz.
import { useRef } from "react";
import * as M from "radix-ui/dropdown-menu";
import { useDeger } from "../ortak/deger.js";
import { useYazarakSec } from "../ortak/yazarakSec.js";
import { useKap } from "../ortak/kap.jsx";
import { GizliKapat } from "./GizliKapat.jsx";
import { tetikHaric, useCikis, useRadixArka } from "./cikis.js";
import { useDisariKapat } from "../ortak/disari.js";
export function DropdownMenu({ trigger, items, onAction, open, onOpenChange }) {
  const [acik, setAcik] = useDeger(open, false, onOpenChange);
  const [duruyor, icerik] = useCikis(acik);
  useRadixArka(acik);
  const tetik = useRef(null), kap = useKap();
  useDisariKapat(acik, () => setAcik(false), [icerik, tetik]);
  const dokunus = useRef(false);
  const yaz = useYazarakSec(items.map((o) => o.label), (i, e) => e.currentTarget.querySelectorAll("[role=menuitem]")[i]?.focus(), acik);
  return (
    <M.Root open={acik} onOpenChange={setAcik}>
      <M.Trigger asChild ref={tetik}
        onPointerDown={(e) => { dokunus.current = e.pointerType === "touch"; if (dokunus.current) e.preventDefault(); }}
        onClick={() => { if (dokunus.current) { dokunus.current = false; setAcik(!acik); } }}>
        {trigger}
      </M.Trigger>
      {duruyor && (
        <M.Portal forceMount container={kap}><div>
          <M.Content forceMount ref={icerik} className="katman liste gecis" sideOffset={8} collisionPadding={12} onKeyDown={yaz} onPointerDownOutside={tetikHaric(tetik)}>
            {items.map((o) => <M.Item key={o.id} disabled={o.disabled} className="secenek" onSelect={() => onAction?.(o.id)}>{o.label}</M.Item>)}
          </M.Content>
          {acik && <GizliKapat kapat={() => setAcik(false)} />}
        </div></M.Portal>
      )}
    </M.Root>
  );
}
