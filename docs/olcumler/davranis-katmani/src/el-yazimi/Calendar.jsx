// Leeward'ın Calendar mantığı, görünümü çıkarılmış ve sınırları olan hâli.
import { useEffect, useRef, useState } from "react";
import { useDeger } from "../ortak/deger.js";
import { useDil } from "../ortak/dil.jsx";
import { ayEkle, gunEkle, metne, tarihe } from "../ortak/tarih.js";

export function Calendar({ label, value, defaultValue = null, onValueChange, min, max, isDateUnavailable }) {
  const { yerel, m } = useDil();
  const [secili, sec] = useDeger(value, defaultValue, onValueChange);
  const bugun = metne(new Date());
  const [odak, setOdak] = useState(() => tarihe(secili ?? bugun));
  const tasi = useRef(false);
  const tablo = useRef(null);
  const haftaBasi = yerel === "tr-TR" ? 1 : 0;
  const kapali = (s) => (min && s < min) || (max && s > max) || (isDateUnavailable?.(s) ?? false);
  const sikistir = (d) => {
    const s = metne(d);
    return min && s < min ? tarihe(min) : max && s > max ? tarihe(max) : d;
  };
  const git = (d) => {
    tasi.current = true;
    setOdak(sikistir(d));
  };
  useEffect(() => {
    if (!tasi.current) return;
    tasi.current = false;
    tablo.current?.querySelector('button[tabindex="0"]')?.focus();
  }, [odak]);

  const ilk = new Date(odak.getFullYear(), odak.getMonth(), 1);
  const bas = gunEkle(ilk, -((ilk.getDay() - haftaBasi + 7) % 7));
  const haftalar = Array.from({ length: 6 }, (_, h) => Array.from({ length: 7 }, (_, g) => gunEkle(bas, h * 7 + g))).filter(
    (hafta, i) => i === 0 || hafta[0].getMonth() === odak.getMonth(),
  );
  const ayAdi = new Intl.DateTimeFormat(yerel, { month: "long", year: "numeric" }).format(odak);
  const sutun = (odak.getDay() - haftaBasi + 7) % 7;
  const tuslar = {
    ArrowLeft: () => gunEkle(odak, -1), ArrowRight: () => gunEkle(odak, 1), ArrowUp: () => gunEkle(odak, -7), ArrowDown: () => gunEkle(odak, 7),
    Home: () => gunEkle(odak, -sutun), End: () => gunEkle(odak, 6 - sutun),
    PageUp: (e) => ayEkle(odak, e.shiftKey ? -12 : -1), PageDown: (e) => ayEkle(odak, e.shiftKey ? 12 : 1),
  };
  const oncekiKapali = min && metne(gunEkle(ilk, -1)) < min;
  const sonrakiKapali = max && metne(ayEkle(ilk, 1)) > max;
  return (
    <div role="group" aria-label={`${label}, ${ayAdi}`} className="takvim">
      <div className="takvim-ust">
        <button type="button" className="dugme" aria-label={m.oncekiAy} disabled={oncekiKapali} onClick={() => setOdak(sikistir(ayEkle(odak, -1)))}>‹</button>
        <h3 aria-live="polite">{ayAdi}</h3>
        <button type="button" className="dugme" aria-label={m.sonrakiAy} disabled={sonrakiKapali} onClick={() => setOdak(sikistir(ayEkle(odak, 1)))}>›</button>
      </div>
      <table role="grid" ref={tablo} aria-label={`${label}, ${ayAdi}`}>
        <thead>
          <tr>
            {haftalar[0].map((d) => (
              <th key={d.getDay()} scope="col" abbr={new Intl.DateTimeFormat(yerel, { weekday: "long" }).format(d)}>
                {new Intl.DateTimeFormat(yerel, { weekday: "short" }).format(d)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {haftalar.map((hafta) => (
            <tr key={metne(hafta[0])}>
              {hafta.map((d) => {
                const s = metne(d);
                const disarida = d.getMonth() !== odak.getMonth();
                const off = kapali(s) || disarida;
                return (
                  <td key={s} role="gridcell" aria-selected={s === secili} aria-disabled={off || undefined}>
                    <button
                      type="button"
                      className="gun"
                      tabIndex={s === metne(odak) ? 0 : -1}
                      aria-label={new Intl.DateTimeFormat(yerel, { dateStyle: "full" }).format(d)}
                      aria-current={s === bugun ? "date" : undefined}
                      aria-disabled={off || undefined}
                      data-secili={s === secili || undefined}
                      onClick={() => {
                        if (off) return;
                        setOdak(d);
                        sec(s);
                      }}
                      onKeyDown={(e) => {
                        const tus = tuslar[e.key];
                        if (!tus) return;
                        e.preventDefault();
                        git(tus(e));
                      }}
                    >
                      {d.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
