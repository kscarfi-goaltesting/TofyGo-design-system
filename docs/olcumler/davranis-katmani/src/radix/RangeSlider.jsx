import * as S from "radix-ui/slider";
import { useDil } from "../ortak/dil.jsx";
export function RangeSlider({ label, value, defaultValue = [0, 100], min = 0, max = 100, step = 1, onValueChange, disabled }) {
  const { m } = useDil();
  return (
    <S.Root className="surgu" preserveThumbOrder aria-label={label} value={value} defaultValue={defaultValue} min={min} max={max} step={step} disabled={disabled} onValueChange={onValueChange}>
      <S.Track className="ray"><S.Range className="dolu" /></S.Track>
      <S.Thumb className="topuz" aria-label={`${label}, ${m.enAz}`} />
      <S.Thumb className="topuz" aria-label={`${label}, ${m.enCok}`} />
    </S.Root>
  );
}
