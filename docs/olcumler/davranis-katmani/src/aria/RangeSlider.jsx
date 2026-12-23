import { Slider as S, SliderFill, SliderThumb, SliderTrack } from "react-aria-components/Slider";
import { useDil } from "../ortak/dil.jsx";
export function RangeSlider({ label, value, defaultValue = [0, 100], min = 0, max = 100, step = 1, onValueChange, disabled }) {
  const { m } = useDil();
  return (
    <S className="surgu" aria-label={label} value={value} defaultValue={defaultValue} minValue={min} maxValue={max} step={step} isDisabled={disabled} onChange={onValueChange}>
      <SliderTrack className="ray">
        <SliderFill className="dolu" />
        <SliderThumb index={0} className="topuz" aria-label={m.enAz} />
        <SliderThumb index={1} className="topuz" aria-label={m.enCok} />
      </SliderTrack>
    </S>
  );
}
