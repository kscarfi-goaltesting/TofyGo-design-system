import * as S from "radix-ui/slider";
export function Slider({ label, value, defaultValue = 0, min = 0, max = 100, step = 1, onValueChange, disabled }) {
  return (
    <S.Root className="surgu" value={value === undefined ? undefined : [value]} defaultValue={[defaultValue]} min={min} max={max} step={step} disabled={disabled} onValueChange={([d]) => onValueChange?.(d)}>
      <S.Track className="ray"><S.Range className="dolu" /></S.Track>
      <S.Thumb className="topuz" aria-label={label} />
    </S.Root>
  );
}
