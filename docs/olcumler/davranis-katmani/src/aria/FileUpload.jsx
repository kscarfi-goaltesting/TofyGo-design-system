import { useState } from "react";
import { Button } from "react-aria-components/Button";
import { DropZone, Text } from "react-aria-components/DropZone";
import { FileTrigger } from "react-aria-components/FileTrigger";
import { useDil } from "../ortak/dil.jsx";
export function FileUpload({ label, accept, multiple, onFilesChange, disabled }) {
  const { m } = useDil();
  const [dosyalar, setDosyalar] = useState([]);
  const turler = accept?.split(",");
  const ayarla = (yeni) => { setDosyalar(yeni); onFilesChange?.(yeni); };
  const ekle = (yeni) => yeni.length && ayarla(multiple ? [...dosyalar, ...yeni] : yeni.slice(0, 1));
  return (
    <div className="alan">
      <DropZone className="birakma" isDisabled={disabled} getDropOperation={(t) => (!turler || turler.some((x) => t.has(x)) ? "copy" : "cancel")}
        onDrop={async (e) => ekle(await Promise.all(e.items.filter((i) => i.kind === "file").map((i) => i.getFile())))}>
        <Text slot="label">{label}</Text>
        <FileTrigger acceptedFileTypes={turler} allowsMultiple={multiple} onSelect={(l) => ekle(Array.from(l ?? []))}><Button className="dugme">{m.dosyaSec}</Button></FileTrigger>
        <span aria-hidden="true">{m.birak}</span>
      </DropZone>
      <ul>{dosyalar.map((d, i) => <li key={d.name + i}>{d.name} <Button className="dugme" aria-label={m.dosyaKaldir(d.name)} onPress={() => ayarla(dosyalar.filter((_, j) => j !== i))}>×</Button></li>)}</ul>
    </div>
  );
}
