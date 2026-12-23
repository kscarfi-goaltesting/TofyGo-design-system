// Etiket listesi hazır (TagGroup); ekleme alanı, boş alanda Geri tuşu ve silme duyurusu bizden. İkinci yol: TagInputToken.jsx
import { useState } from "react";
import { Button, Label, Tag, TagGroup, TagList } from "react-aria-components/TagGroup";
import { Input, TextField } from "react-aria-components/TextField";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
export function TagInput({ label, value, defaultValue = [], onValueChange }) {
  const [etiketler, ayarla] = useDeger(value, defaultValue, onValueChange);
  const [yazi, setYazi] = useState("");
  const [duyuru, setDuyuru] = useState("");
  const { m } = useDil();
  const kaldir = (l) => { ayarla(etiketler.filter((e) => !l.includes(e))); setDuyuru(m.kaldirildi(l.join(", "))); };
  return (
    <div className="alan">
      <TagGroup onRemove={(k) => kaldir([...k])}>
        <Label>{label}</Label>
        <TagList className="etiketler">{etiketler.map((e) => <Tag key={e} id={e} textValue={e} className="etiket">{e}<Button slot="remove" className="dugme">×</Button></Tag>)}</TagList>
      </TagGroup>
      <TextField aria-label={label} value={yazi} onChange={setYazi}
        onKeyDown={(e) => {
          const yeni = yazi.trim();
          if (e.key === "Enter" && yeni) { if (!etiketler.includes(yeni)) ayarla([...etiketler, yeni]); setYazi(""); } else if (e.key === "Backspace" && !yazi && etiketler.length) kaldir(etiketler.slice(-1)); else e.continuePropagation?.();
        }}>
        <Input className="giris" />
      </TextField>
      <span role="status" className="gizli">{duyuru}</span>
    </div>
  );
}
