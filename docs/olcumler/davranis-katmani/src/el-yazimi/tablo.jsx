// Sıralama ve seçim. Onay kutusu dışarıdan gelir: Radix'li sette Radix, karma sette yerel kutu.
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";

export function tabloYap(Checkbox) {
  return function Table({ label, columns, rows, sort, defaultSort = null, onSortChange, selected, defaultSelected = [], onSelectedChange }) {
    const { yerel, m } = useDil();
    const [sira, setSira] = useDeger(sort, defaultSort, onSortChange);
    const [secili, setSecili] = useDeger(selected, defaultSelected, onSelectedChange);
    const yon = sira?.direction === "descending" ? -1 : 1;
    const dizili = sira
      ? [...rows].sort((a, b) => {
          const x = a[sira.column], y = b[sira.column];
          return (typeof x === "number" ? x - y : String(x).localeCompare(String(y), yerel)) * yon;
        })
      : rows;
    const hepsi = rows.length > 0 && secili.length === rows.length;
    return (
      <table aria-label={label} className="tablo">
        <thead>
          <tr>
            <th scope="col">
              <Checkbox ariaLabel={m.tumunuSec} checked={hepsi} indeterminate={!hepsi && secili.length > 0} onCheckedChange={() => setSecili(hepsi ? [] : rows.map((r) => r.id))} />
            </th>
            {columns.map((c) => {
              const aktif = sira?.column === c.id;
              return (
                <th key={c.id} scope="col" aria-sort={aktif ? sira.direction : c.sortable ? "none" : undefined}>
                  {c.sortable ? (
                    <button type="button" className="dugme" onClick={() => setSira({ column: c.id, direction: aktif && sira.direction === "ascending" ? "descending" : "ascending" })}>
                      {c.label} <span aria-hidden="true">{aktif ? (sira.direction === "ascending" ? "▲" : "▼") : ""}</span>
                    </button>
                  ) : c.label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {dizili.map((r) => {
            const secik = secili.includes(r.id);
            return (
              <tr key={r.id} data-secili={secik || undefined}>
                <td><Checkbox ariaLabel={`${m.satirSec}: ${r[columns[0].id]}`} checked={secik} onCheckedChange={(ac) => setSecili(ac ? [...secili, r.id] : secili.filter((k) => k !== r.id))} /></td>
                {columns.map((c, i) => (i === 0 ? <th key={c.id} scope="row">{r[c.id]}</th> : <td key={c.id}>{r[c.id]}</td>))}
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };
}
