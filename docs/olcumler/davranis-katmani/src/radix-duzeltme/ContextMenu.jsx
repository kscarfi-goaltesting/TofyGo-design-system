import { useState } from "react";
import * as M from "radix-ui/context-menu";
import { useYazarakSec } from "../ortak/yazarakSec.js";
import { useRadixArka } from "./cikis.js";
export function ContextMenu({ children, items, onAction }) {
  const [acik, setAcik] = useState(false);
  useRadixArka(acik);
  const yaz = useYazarakSec(items.map((o) => o.label), (i, e) => e.currentTarget.querySelectorAll("[role=menuitem]")[i]?.focus(), acik);
  return (
    <M.Root onOpenChange={setAcik}>
      <M.Trigger asChild>{children}</M.Trigger>
      <M.Portal>
        <M.Content className="katman liste" collisionPadding={12} onKeyDown={yaz}>
          {items.map((o) => <M.Item key={o.id} disabled={o.disabled} className="secenek" onSelect={() => onAction?.(o.id)}>{o.label}</M.Item>)}
        </M.Content>
      </M.Portal>
    </M.Root>
  );
}
