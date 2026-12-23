import { DayPicker } from "react-day-picker";
import { enUS, tr } from "react-day-picker/locale";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { metne, tarihe } from "../ortak/tarih.js";
export function Calendar({ label, value, defaultValue = null, onValueChange, min, max, isDateUnavailable, autoFocus }) {
  const { dil } = useDil();
  const [secili, ayarla] = useDeger(value, defaultValue, onValueChange);
  const kapali = [min && { before: tarihe(min) }, max && { after: tarihe(max) }, isDateUnavailable && ((d) => isDateUnavailable(metne(d)))].filter(Boolean);
  return (
    <DayPicker
      mode="single" required aria-label={label} className="takvim" autoFocus={autoFocus} locale={dil === "tr" ? tr : enUS} showOutsideDays
      selected={secili ? tarihe(secili) : undefined} defaultMonth={secili ? tarihe(secili) : undefined} startMonth={min && tarihe(min)} endMonth={max && tarihe(max)}
      disabled={kapali} onSelect={(d) => d && ayarla(metne(d))}
    />
  );
}
