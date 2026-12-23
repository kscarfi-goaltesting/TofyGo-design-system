import { parseDate } from "@internationalized/date";
import { Button, Calendar as C, CalendarCell, CalendarGrid, Heading } from "react-aria-components/Calendar";
const oku = (s) => (s === undefined ? undefined : s && parseDate(s));
// DatePicker de aynı ızgarayı kullanır.
export const Izgara = () => (
  <>
    <div className="takvim-ust"><Button slot="previous" className="dugme">‹</Button><Heading /><Button slot="next" className="dugme">›</Button></div>
    <CalendarGrid weekdayStyle="short">{(d) => <CalendarCell date={d} className="gun" />}</CalendarGrid>
  </>
);
export function Calendar({ label, value, defaultValue, onValueChange, min, max, isDateUnavailable }) {
  return (
    <C aria-label={label} className="takvim" value={oku(value)} defaultValue={oku(defaultValue)} minValue={oku(min)} maxValue={oku(max)} isDateUnavailable={isDateUnavailable && ((d) => isDateUnavailable(d.toString()))} onChange={(d) => onValueChange?.(d.toString())}>
      <Izgara />
    </C>
  );
}
