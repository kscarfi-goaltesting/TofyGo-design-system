import { Cell, Column, Row, Table as T, TableBody, TableHeader } from "react-aria-components/Table";
import { CheckboxContext } from "react-aria-components/Checkbox";
import { useSlottedContext } from "react-aria-components/slots";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { Checkbox } from "../yerel/Checkbox.jsx";
// Seçim bilgisini bağlamdan alır, kutuyu yerel çizer.
function SecimKutusu() {
  const p = useSlottedContext(CheckboxContext, "selection") ?? {};
  return <Checkbox ariaLabel={p["aria-label"]} checked={p.isSelected ?? false} indeterminate={p.isIndeterminate} disabled={p.isDisabled} onCheckedChange={p.onChange} />;
}
export function Table({ label, columns, rows, sort, defaultSort = null, onSortChange, selected, defaultSelected = [], onSelectedChange }) {
  const { yerel } = useDil();
  const [sira, setSira] = useDeger(sort, defaultSort, onSortChange);
  const [secili, setSecili] = useDeger(selected, defaultSelected, onSelectedChange);
  const yon = sira?.direction === "descending" ? -1 : 1;
  const dizili = sira
    ? [...rows].sort((a, b) => {
        const x = a[sira.column], y = b[sira.column];
        return (typeof x === "number" ? x - y : String(x).localeCompare(String(y), yerel)) * yon;
      })
    : rows;
  return (
    <T aria-label={label} className="tablo" selectionMode="multiple" selectedKeys={secili} onSelectionChange={(k) => setSecili(k === "all" ? rows.map((r) => r.id) : [...k])} sortDescriptor={sira ?? undefined} onSortChange={setSira}>
      <TableHeader>
        <Column><SecimKutusu /></Column>
        {columns.map((c, i) => <Column key={c.id} id={c.id} isRowHeader={i === 0} allowsSorting={c.sortable}>{({ sortDirection }) => <>{c.label} {sortDirection && <span aria-hidden="true">{sortDirection === "ascending" ? "▲" : "▼"}</span>}</>}</Column>)}
      </TableHeader>
      <TableBody>
        {dizili.map((r) => <Row key={r.id} id={r.id}><Cell><SecimKutusu /></Cell>{columns.map((c) => <Cell key={c.id}>{r[c.id]}</Cell>)}</Row>)}
      </TableBody>
    </T>
  );
}
