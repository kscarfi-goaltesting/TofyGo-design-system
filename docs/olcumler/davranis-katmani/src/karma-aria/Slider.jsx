import { Slider as S, SliderFill, SliderThumb, SliderTrack } from "react-aria-components/Slider";
import { useDeger } from "../ortak/deger.js";
import { useKaydirmaPayi } from "../ortak/dokunma.js";
const dikey = { touchAction: "pan-y" };
export function Slider({ label, value, defaultValue = 0, min = 0, max = 100, step = 1, onValueChange, disabled }) {
  const [deger, ayarla] = useDeger(value, defaultValue, onValueChange);
  return (
    <div {...useKaydirmaPayi(deger, ayarla)}>
      <S className="surgu" aria-label={label} value={deger} minValue={min} maxValue={max} step={step} isDisabled={disabled} onChange={ayarla}>
        <SliderTrack className="ray" style={dikey}><SliderFill className="dolu" /><SliderThumb className="topuz" style={dikey} /></SliderTrack>
      </S>
    </div>
  );
}
