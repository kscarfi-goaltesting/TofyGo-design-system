// cmdk ile yaygın kalıp: düğme listeyi açar, arama alanı listenin içindedir.
import { useId, useState } from "react";
import { Command } from "cmdk";
import * as P from "radix-ui/popover";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { icerir } from "../ortak/katla.js";
export function Combobox({ label, options, value, defaultValue = null, onValueChange, placeholder, disabled, filter = icerir }) {
  const { m } = useDil();
  const id = useId();
  const [secili, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [acik, setAcik] = useState(false);
  return (
    <P.Root open={acik} onOpenChange={setAcik}>
      <div className="alan">
        <label htmlFor={id}>{label}</label>
        <P.Trigger id={id} className="dugme" disabled={disabled}>{options.find((o) => o.value === secili)?.label ?? placeholder ?? m.liste}</P.Trigger>
      </div>
      <P.Portal>
        <P.Content className="katman liste" align="start" sideOffset={4} collisionPadding={12} aria-label={label}>
          <Command label={label} filter={filter ? (_, aranan, anahtar) => (filter(anahtar[0], aranan) ? 1 : 0) : undefined}>
            <Command.Input className="giris" />
            <Command.List>
              <Command.Empty>{m.sonucYok}</Command.Empty>
              {options.map((o) => <Command.Item key={o.value} value={o.value} keywords={[o.label]} className="secenek" onSelect={() => { ayarla(o.value); setAcik(false); }}>{o.label}</Command.Item>)}
            </Command.List>
          </Command>
        </P.Content>
      </P.Portal>
    </P.Root>
  );
}
