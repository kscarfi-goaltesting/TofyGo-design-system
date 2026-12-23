import { useId, useState } from "react";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";

// Türkçede ondalık virgül: "3,5" ve "3.5" kabul edilir.
export function NumberInput({ label, value, defaultValue = null, onValueChange, min, max, step = 1, disabled, name }) {
  const { yerel, m } = useDil();
  const id = useId();
  const [sayi, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [taslak, setTaslak] = useState(null);
  const bicim = new Intl.NumberFormat(yerel);
  const kistir = (n) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));
  const yuvarla = (n) => Number(n.toFixed(10));
  const kaydir = (d) => {
    setTaslak(null);
    ayarla(kistir(yuvarla((sayi ?? min ?? 0) + d)));
  };
  const bitir = () => {
    if (taslak === null) return;
    const duz = yerel === "tr-TR" ? taslak.replace(/\./g, "").replace(",", ".") : taslak.replace(/,/g, "");
    const n = Number(duz);
    if (taslak.trim() === "") ayarla(null);
    else if (Number.isFinite(n)) ayarla(kistir(yuvarla(Math.round((n - (min ?? 0)) / step) * step + (min ?? 0))));
    setTaslak(null);
  };
  const tuslar = {
    ArrowUp: () => kaydir(step), ArrowDown: () => kaydir(-step), PageUp: () => kaydir(step * 10), PageDown: () => kaydir(-step * 10),
    Home: () => min !== undefined && ayarla(min), End: () => max !== undefined && ayarla(max), Enter: bitir,
  };
  return (
    <div className="alan">
      <label htmlFor={id}>{label}</label>
      <div role="group" className="sira">
        <button type="button" className="dugme" tabIndex={-1} aria-label={`${m.azalt} ${label}`} disabled={disabled || (min !== undefined && sayi !== null && sayi <= min)} onClick={() => kaydir(-step)}>−</button>
        <input
          id={id} name={name} className="giris" type="text" inputMode="decimal" role="spinbutton" autoComplete="off" disabled={disabled}
          aria-valuenow={sayi ?? undefined} aria-valuemin={min} aria-valuemax={max} aria-valuetext={sayi === null ? undefined : bicim.format(sayi)}
          value={taslak ?? (sayi === null ? "" : bicim.format(sayi))}
          onChange={(e) => setTaslak(e.target.value.replace(/[^\d.,-]/g, ""))}
          onBlur={bitir}
          onKeyDown={(e) => {
            const tus = tuslar[e.key];
            if (!tus) return;
            if (e.key !== "Enter") e.preventDefault();
            if (e.key === "Home" || e.key === "End") setTaslak(null);
            tus();
          }}
        />
        <button type="button" className="dugme" tabIndex={-1} aria-label={`${m.artir} ${label}`} disabled={disabled || (max !== undefined && sayi !== null && sayi >= max)} onClick={() => kaydir(step)}>+</button>
      </div>
    </div>
  );
}
