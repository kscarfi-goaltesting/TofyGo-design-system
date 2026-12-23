// src/radix-duzeltme/Combobox.jsx ile aynı elle yazılmış liste; yalnızca katman React Aria Popover.
import { useEffect, useId, useRef, useState } from "react";
import { Popover } from "react-aria-components/Popover";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { useDisariKapat } from "../ortak/disari.js";
import { icerir } from "../ortak/katla.js";
export function Combobox({ label, options, value, defaultValue = null, onValueChange, placeholder, disabled, name }) {
  const { m } = useDil();
  const id = useId();
  const kutu = useRef(null), icerik = useRef(null);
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
    <>
      <div className="alan">
        <label htmlFor={id}>{label}</label>
        <div ref={kutu} className="sira">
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
        </div>
        {name && <input type="hidden" name={name} value={secili ?? ""} />}
      </div>
      <Popover ref={icerik} id={`${id}-k`} className="katman liste" triggerRef={kutu} isNonModal placement="bottom start" offset={4} isOpen={acik} onOpenChange={(a) => (a ? ac() : kapat())}>
        <div id={`${id}-l`} role="listbox" aria-label={label}>
          {sonuc.map((o, i) => (
            <div key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === secili} data-highlighted={i === aktif ? "" : undefined} className="secenek"
              onMouseDown={(e) => e.preventDefault()} onPointerMove={(e) => e.pointerType === "mouse" && setAktif(i)} onClick={() => sec(o)}>{o.label}</div>
          ))}
        </div>
        {sonuc.length === 0 && <p>{m.sonucYok}</p>}
      </Popover>
      <span role="status" className="gizli">{acik && sorgu !== null ? m.sonuc(sonuc.length) : ""}</span>
    </>
  );
}
