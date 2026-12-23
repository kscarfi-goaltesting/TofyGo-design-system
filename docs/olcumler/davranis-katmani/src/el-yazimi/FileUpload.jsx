import { useId, useState } from "react";
import { useDil } from "../ortak/dil.jsx";

const uygun = (dosya, accept) =>
  !accept || accept.split(",").some((k) => {
    const kural = k.trim().toLowerCase();
    if (kural.startsWith(".")) return dosya.name.toLowerCase().endsWith(kural);
    return kural.endsWith("/*") ? dosya.type.startsWith(kural.slice(0, -1)) : dosya.type === kural;
  });

export function FileUpload({ label, accept, multiple, onFilesChange, disabled }) {
  const { m } = useDil();
  const id = useId();
  const [dosyalar, setDosyalar] = useState([]);
  const [ustunde, setUstunde] = useState(false);
  const ayarla = (yeni) => { setDosyalar(yeni); onFilesChange?.(yeni); };
  const ekle = (liste) => {
    const iyi = Array.from(liste ?? []).filter((d) => uygun(d, accept));
    if (iyi.length) ayarla(multiple ? [...dosyalar, ...iyi] : iyi.slice(0, 1));
  };
  return (
    <div className="alan">
      <label htmlFor={id}>{label}</label>
      <div
        className="birakma" data-ustunde={ustunde || undefined}
        onDragOver={(e) => { if (!disabled) { e.preventDefault(); setUstunde(true); } }}
        onDragLeave={() => setUstunde(false)}
        onDrop={(e) => { e.preventDefault(); setUstunde(false); if (!disabled) ekle(e.dataTransfer.files); }}
      >
        <input id={id} type="file" className="dosya-giris" accept={accept} multiple={multiple} disabled={disabled} onChange={(e) => { ekle(e.target.files); e.target.value = ""; }} />
        <span aria-hidden="true" className="dugme">{m.dosyaSec}</span>
        <span aria-hidden="true">{m.birak}</span>
      </div>
      <ul>
        {dosyalar.map((d, i) => (
          <li key={d.name + i}>
            {d.name} <button type="button" className="dugme" aria-label={m.dosyaKaldir(d.name)} onClick={() => ayarla(dosyalar.filter((_, j) => j !== i))}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
