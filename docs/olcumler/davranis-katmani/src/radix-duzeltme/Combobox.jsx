// src/radix/Combobox.jsx ile aynı liste. İki ek: dışına basmak alttakine geçmez, liste açılınca vurgu seçili olandadır.
import { useEffect, useId, useRef, useState } from "react";
import * as P from "radix-ui/popover";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { useKap } from "../ortak/kap.jsx";
import { icerir } from "../ortak/katla.js";
import { useDisariKapat } from "../ortak/disari.js";
export function Combobox({ label, options, value, defaultValue = null, onValueChange, placeholder, disabled, name }) {
  const { m } = useDil();
  const id = useId();
  const kutu = useRef(null), icerik = useRef(null), kap = useKap();
  const [secili, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [sorgu, setSorgu] = useState(null);
  const [acik, setAcik] = useState(false);
  const [aktif, setAktif] = useState(0);
  const sonuc = sorgu ? options.filter((o) => icerir(o.label, sorgu)) : options;
  const kapat = () => { setAcik(false); setSorgu(null); };
  const ac = () => { setAktif(Math.max(0, options.findIndex((o) => o.value === secili))); setAcik(true); };
  useDisariKapat(acik, kapat, [kutu, icerik]);
  useEffect(() => { if (acik) document.getElementById(`${id}-${aktif}`)?.scrollIntoView({ block: "nearest" }); }, [acik]);
  const sec = (o) => { ayarla(o.value); kapat(); };
  const git = (i) => {
    const n = (i + sonuc.length) % sonuc.length;
    setAktif(n);
    document.getElementById(`${id}-${n}`)?.scrollIntoView({ block: "nearest" });
  };
  return (
    <P.Root open={acik} onOpenChange={(a) => (a ? ac() : kapat())}>
      <div className="alan">
        <label htmlFor={id}>{label}</label>
        <P.Anchor ref={kutu} className="sira">
          <input
            id={id} className="giris" role="combobox" aria-expanded={acik} aria-controls={acik ? `${id}-l` : undefined} aria-autocomplete="list" autoComplete="off" autoCorrect="off" spellCheck={false}
            aria-activedescendant={acik && sonuc[aktif] ? `${id}-${aktif}` : undefined} placeholder={placeholder} disabled={disabled}
            value={sorgu ?? options.find((o) => o.value === secili)?.label ?? ""}
            onChange={(e) => { setSorgu(e.target.value); setAktif(0); setAcik(true); if (e.target.value === "") ayarla(null); }}
            onClick={() => acik || ac()}
            onBlur={(e) => { if (!e.relatedTarget?.closest?.(`[id="${id}-k"]`)) kapat(); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                if (!acik) ac(); else if (sonuc.length) git(aktif + (e.key === "ArrowDown" ? 1 : -1));
              } else if (e.key === "Enter" && acik && sonuc[aktif]) { e.preventDefault(); sec(sonuc[aktif]); }
              else if (e.key === "Escape" && acik) { e.preventDefault(); e.stopPropagation(); kapat(); }
            }}
          />
          <button type="button" className="dugme" tabIndex={-1} aria-label={`${m.liste}: ${label}`} disabled={disabled} onMouseDown={(e) => e.preventDefault()} onClick={() => { if (acik) kapat(); else ac(); document.getElementById(id).focus(); }}>▾</button>
        </P.Anchor>
        {name && <input type="hidden" name={name} value={secili ?? ""} />}
      </div>
      <P.Portal container={kap}>
        <P.Content ref={icerik} id={`${id}-k`} className="katman liste" role="presentation" align="start" sideOffset={4} collisionPadding={12} onOpenAutoFocus={(e) => e.preventDefault()} onCloseAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={(e) => { if (kutu.current?.contains(e.target)) e.preventDefault(); }}>
          <div id={`${id}-l`} role="listbox" aria-label={label}>
            {sonuc.map((o, i) => (
              <div key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === secili} data-highlighted={i === aktif ? "" : undefined} className="secenek"
                onMouseDown={(e) => e.preventDefault()} onPointerMove={(e) => e.pointerType === "mouse" && setAktif(i)} onClick={() => sec(o)}>{o.label}</div>
            ))}
          </div>
          {sonuc.length === 0 && <p>{m.sonucYok}</p>}
        </P.Content>
      </P.Portal>
      <span role="status" className="gizli">{acik && sorgu !== null ? m.sonuc(sonuc.length) : ""}</span>
    </P.Root>
  );
}
