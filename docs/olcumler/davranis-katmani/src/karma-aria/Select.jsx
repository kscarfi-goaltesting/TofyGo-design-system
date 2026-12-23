import { Button, Label, ListBox, ListBoxItem, Popover, Select as S, SelectValue } from "react-aria-components/Select";
import { useDeger } from "../ortak/deger.js";
import { useYazarakSec } from "../ortak/yazarakSec.js";
// Yazarak seçme, kütüphaneninki yerine bizim ortak işlevimizle: tuş yakalama aşamasında alınır.
export function Select({ label, options, value, defaultValue = null, onValueChange, placeholder, disabled, name, open, onOpenChange }) {
  const [secili, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [acik, setAcik] = useDeger(open, false, onOpenChange);
  const etiketler = options.map((o) => o.label);
  const kapaliyken = useYazarakSec(etiketler, (i) => !options[i].disabled && ayarla(options[i].value), acik);
  const acikken = useYazarakSec(etiketler, (i, e) => e.currentTarget.querySelectorAll("[role=option]")[i]?.focus(), acik);
  return (
    <S className="alan" value={secili} onChange={ayarla} placeholder={placeholder} isDisabled={disabled} name={name} isOpen={acik} onOpenChange={setAcik}>
      <Label>{label}</Label>
      <div onKeyDownCapture={kapaliyken}><Button className="dugme"><SelectValue /></Button></div>
      <Popover className="katman liste" offset={4}>
        <div onKeyDownCapture={acikken}><ListBox>{options.map((o) => <ListBoxItem key={o.value} id={o.value} textValue={o.label} isDisabled={o.disabled} className="secenek">{o.label}</ListBoxItem>)}</ListBox></div>
      </Popover>
    </S>
  );
}
