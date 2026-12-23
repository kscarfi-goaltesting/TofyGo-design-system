import { useId, useRef } from "react";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";

const iki = (n) => String(n).padStart(2, "0");

function Parca({ ad, deger, enCok, onDeger, onSonraki, ref }) {
  const yazilan = useRef("");
  const ver = (n) => onDeger((n + enCok + 1) % (enCok + 1));
  return (
    <span
      ref={ref} role="spinbutton" tabIndex={0} className="parca" inputMode="numeric" contentEditable suppressContentEditableWarning spellCheck={false} aria-label={ad} aria-valuemin={0} aria-valuemax={enCok}
      aria-valuenow={deger ?? undefined} aria-valuetext={deger === null ? "–" : iki(deger)}
      onBeforeInput={(e) => {
        e.preventDefault();
        if (!/^\d$/.test(e.data ?? "")) return;
        const yeni = Number(yazilan.current + e.data);
        if (yeni > enCok) { yazilan.current = e.data; onDeger(Number(e.data)); } else { yazilan.current += e.data; onDeger(yeni); }
        if (yazilan.current.length === 2 || Number(yazilan.current) * 10 > enCok) { yazilan.current = ""; onSonraki?.(); }
      }}
      onFocus={() => { yazilan.current = ""; }}
      onKeyDown={(e) => {
        const tuslar = { ArrowUp: () => ver((deger ?? -1) + 1), ArrowDown: () => ver((deger ?? 0) - 1), Home: () => onDeger(0), End: () => onDeger(enCok), Backspace: () => onDeger(null) };
        const tus = tuslar[e.key];
        if (tus) { e.preventDefault(); tus(); } else if (e.key === "Enter") e.preventDefault();
      }}
    >
      {deger === null ? "––" : iki(deger)}
    </span>
  );
}

export function TimePicker({ label, value, defaultValue = null, onValueChange }) {
  const { m } = useDil();
  const id = useId();
  const dakikaRef = useRef(null);
  const [zaman, ayarla] = useDeger(value, defaultValue, onValueChange);
  const taslak = useRef({ s: null, d: null });
  const [s, d] = zaman ? zaman.split(":").map(Number) : [taslak.current.s, taslak.current.d];
  const yaz = (ys, yd) => {
    taslak.current = { s: ys, d: yd };
    ayarla(ys === null || yd === null ? null : `${iki(ys)}:${iki(yd)}`);
  };
  return (
    <div className="alan">
      <span id={id}>{label}</span>
      <div role="group" aria-labelledby={id} className="giris zaman">
        <Parca ad={m.saat} deger={s} enCok={23} onDeger={(n) => yaz(n, d)} onSonraki={() => dakikaRef.current?.focus()} />
        <span aria-hidden="true">:</span>
        <Parca ref={dakikaRef} ad={m.dakika} deger={d} enCok={59} onDeger={(n) => yaz(s, n)} />
      </div>
    </div>
  );
}
