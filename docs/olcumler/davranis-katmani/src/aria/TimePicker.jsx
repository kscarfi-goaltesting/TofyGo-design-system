import { parseTime } from "@internationalized/date";
import { DateInput, DateSegment, Label, TimeField } from "react-aria-components/TimeField";
const oku = (s) => (s === undefined ? undefined : s && parseTime(s));
export function TimePicker({ label, value, defaultValue, onValueChange }) {
  return (
    <TimeField className="alan" hourCycle={24} value={oku(value)} defaultValue={oku(defaultValue)} onChange={(t) => onValueChange?.(t ? t.toString().slice(0, 5) : null)}>
      <Label>{label}</Label>
      <DateInput className="giris zaman">{(p) => <DateSegment segment={p} className="parca" />}</DateInput>
    </TimeField>
  );
}
