// TagInput'un ikinci yolu: kütüphanenin TokenField parçası. Etiketler yazının içinde durur, Geri tuşu siler. Ayrı kaldırma düğmesi yoktur.
import { useState } from "react";
import { Label } from "react-aria-components/Label";
import { Token, TokenField, TokenFieldValue, TokenInput } from "react-aria-components/TokenField";
const etiket = (text) => ({ type: "token", text });
const listele = (v) => v.segments.filter((s) => s.type === "token").map((s) => s.text);
const kur = (l) => { const v = new TokenFieldValue(l.map(etiket)); return v.withCaretPosition({ index: v.segments.length - 1, offset: v.segments.at(-1)?.text.length ?? 0 }); };
export function TagInput({ label, defaultValue = [], onValueChange }) {
  const [alan, setAlan] = useState(() => kur(defaultValue));
  const ayarla = (v) => { setAlan(v); const l = listele(v); if (l.join("\n") !== listele(alan).join("\n")) onValueChange?.(l); };
  const ekle = () => {
    const l = listele(alan), yeni = alan.segments.filter((s) => s.type === "text").map((s) => s.text).join("").trim();
    if (yeni) ayarla(kur(l.includes(yeni) ? l : [...l, yeni]));
  };
  return (
    <TokenField className="alan" value={alan} onChange={ayarla} onSubmit={ekle}>
      <Label>{label}</Label>
      <TokenInput className="giris belirtecli">{(s) => <Token className="etiket">{s.text}</Token>}</TokenInput>
    </TokenField>
  );
}
