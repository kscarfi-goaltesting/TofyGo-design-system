import * as S from "radix-ui/slider";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { useKaydirmaPayi } from "../ortak/dokunma.js";
export function RangeSlider({ label, value, defaultValue = [0, 100], min = 0, max = 100, step = 1, onValueChange, disabled }) {
  const { m } = useDil();
  const [deger, ayarla] = useDeger(value, defaultValue, onValueChange);
  return (
    <S.Root className="surgu" style={{ touchAction: "pan-y" }} {...useKaydirmaPayi(deger, ayarla)} preserveThumbOrder aria-label={label} value={deger} min={min} max={max} step={step} disabled={disabled} onValueChange={ayarla}>
      <S.Track className="ray"><S.Range className="dolu" /></S.Track>
      <S.Thumb className="topuz" aria-label={`${label}, ${m.enAz}`} />
      <S.Thumb className="topuz" aria-label={`${label}, ${m.enCok}`} />
    </S.Root>
  );
}
