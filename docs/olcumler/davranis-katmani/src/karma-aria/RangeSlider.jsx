import { Slider as S, SliderFill, SliderThumb, SliderTrack } from "react-aria-components/Slider";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { useKaydirmaPayi } from "../ortak/dokunma.js";
const dikey = { touchAction: "pan-y" };
export function RangeSlider({ label, value, defaultValue = [0, 100], min = 0, max = 100, step = 1, onValueChange, disabled }) {
  const { m } = useDil();
  const [deger, ayarla] = useDeger(value, defaultValue, onValueChange);
  return (
    <div {...useKaydirmaPayi(deger, ayarla)}>
      <S className="surgu" aria-label={label} value={deger} minValue={min} maxValue={max} step={step} isDisabled={disabled} onChange={ayarla}>
        <SliderTrack className="ray" style={dikey}>
          <SliderFill className="dolu" />
          <SliderThumb index={0} className="topuz" style={dikey} aria-label={m.enAz} />
          <SliderThumb index={1} className="topuz" style={dikey} aria-label={m.enCok} />
        </SliderTrack>
      </S>
    </div>
  );
}
