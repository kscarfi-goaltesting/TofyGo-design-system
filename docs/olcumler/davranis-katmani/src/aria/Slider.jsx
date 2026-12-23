import { Slider as S, SliderFill, SliderThumb, SliderTrack } from "react-aria-components/Slider";
export function Slider({ label, value, defaultValue = 0, min = 0, max = 100, step = 1, onValueChange, disabled }) {
  return (
    <S className="surgu" aria-label={label} value={value} defaultValue={defaultValue} minValue={min} maxValue={max} step={step} isDisabled={disabled} onChange={onValueChange}>
      <SliderTrack className="ray"><SliderFill className="dolu" /><SliderThumb className="topuz" /></SliderTrack>
    </S>
  );
}
