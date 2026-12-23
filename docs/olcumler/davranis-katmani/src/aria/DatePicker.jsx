import { parseDate } from "@internationalized/date";
import { Button, Calendar, DateInput, DatePicker as D, DateSegment, FieldError, Group, Label, Popover } from "react-aria-components/DatePicker";
import { Dialog } from "react-aria-components/Dialog";
import { Izgara } from "./Calendar.jsx";
const oku = (s) => (s === undefined ? undefined : s && parseDate(s));
export function DatePicker({ label, value, defaultValue, onValueChange, min, max }) {
  return (
    <D className="alan" value={oku(value)} defaultValue={oku(defaultValue)} minValue={oku(min)} maxValue={oku(max)} onChange={(d) => onValueChange?.(d ? d.toString() : null)}>
      <Label>{label}</Label>
      <Group className="sira"><DateInput className="giris zaman">{(p) => <DateSegment segment={p} className="parca" />}</DateInput><Button className="dugme">▾</Button></Group>
      <FieldError />
      <Popover className="katman"><Dialog><Calendar className="takvim"><Izgara /></Calendar></Dialog></Popover>
    </D>
  );
}
