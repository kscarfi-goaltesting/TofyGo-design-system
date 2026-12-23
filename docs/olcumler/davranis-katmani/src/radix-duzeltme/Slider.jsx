import * as S from "radix-ui/slider";
import { useDeger } from "../ortak/deger.js";
import { useKaydirmaPayi } from "../ortak/dokunma.js";
export function Slider({ label, value, defaultValue = 0, min = 0, max = 100, step = 1, onValueChange, disabled }) {
  const [deger, ayarla] = useDeger(value, defaultValue, onValueChange);
  return (
    <S.Root className="surgu" style={{ touchAction: "pan-y" }} {...useKaydirmaPayi(deger, ayarla)} value={[deger]} min={min} max={max} step={step} disabled={disabled} onValueChange={([d]) => ayarla(d)}>
      <S.Track className="ray"><S.Range className="dolu" /></S.Track>
      <S.Thumb className="topuz" aria-label={label} />
    </S.Root>
  );
}
