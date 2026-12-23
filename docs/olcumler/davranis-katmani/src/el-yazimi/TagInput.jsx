import { useId, useRef, useState } from "react";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";

export function TagInput({ label, value, defaultValue = [], onValueChange }) {
  const { m } = useDil();
  const id = useId();
  const giris = useRef(null);
  const kutu = useRef(null);
  const [etiketler, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [yazi, setYazi] = useState("");
  const [haber, setHaber] = useState("");
  const ekle = () => {
    const yeni = yazi.trim();
    if (!yeni) return;
    if (!etiketler.includes(yeni)) { ayarla([...etiketler, yeni]); setHaber(m.eklendi(yeni)); }
    setYazi("");
  };
  const kaldir = (i, odakla = true) => {
    setHaber(m.kaldirildi(etiketler[i]));
    ayarla(etiketler.filter((_, j) => j !== i));
    // Düğmesi silinen etiketten odak kaybolmasın: sonraki etiketin düğmesi, yoksa yazı alanı.
    if (odakla) requestAnimationFrame(() => (kutu.current?.querySelectorAll("li button")[Math.min(i, etiketler.length - 2)] ?? giris.current)?.focus());
  };
  return (
    <div className="alan" ref={kutu}>
      <label htmlFor={id}>{label}</label>
      <ul className="etiketler" aria-label={label}>
        {etiketler.map((e, i) => (
          <li key={e} className="etiket">
            {e}
            <button type="button" className="dugme" aria-label={m.kaldir(e)} onClick={() => kaldir(i)}
              onKeyDown={(o) => { if (o.key === "Delete" || o.key === "Backspace") { o.preventDefault(); kaldir(i); } }}>×</button>
          </li>
        ))}
      </ul>
      <input
        ref={giris} id={id} className="giris" value={yazi} onChange={(e) => setYazi(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); ekle(); }
          else if (e.key === "Backspace" && yazi === "" && etiketler.length) kaldir(etiketler.length - 1, false);
        }}
      />
      <span role="status" className="gizli">{haber}</span>
    </div>
  );
}
