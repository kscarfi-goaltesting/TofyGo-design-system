import { useLayoutEffect, useRef } from "react";
import { Dialog } from "./Dialog.jsx";
// Tutamaktan aşağı sürükleyince kapanır: yüksekliğin üçte biri ya da saniyede 300 px hız yeter, yoksa yerine döner. Kapat düğmesi hep durur.
function Tutamak({ acik, kapat }) {
  const el = useRef(null), d = useRef(null);
  const yaz = (y) => { el.current.parentElement.style.transform = y ? `translateY(${y}px)` : ""; };
  useLayoutEffect(() => { if (acik) yaz(0); }, [acik]);
  const birak = (e, kapanabilir) => {
    const v = d.current; d.current = null;
    if (!v) return;
    const hizli = e.timeStamp - v.t < 100 && v.hiz > 0.3;
    if (kapanabilir && (hizli || v.y > el.current.parentElement.offsetHeight / 3)) kapat(); else yaz(0);
  };
  return (
    <div ref={el} className="tutamak"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); d.current = { bas: e.clientY, y: 0, hiz: 0, t: e.timeStamp }; }}
      onPointerMove={(e) => { const v = d.current; if (!v) return; const y = Math.max(0, e.clientY - v.bas); v.hiz = (y - v.y) / Math.max(1, e.timeStamp - v.t); v.y = y; v.t = e.timeStamp; yaz(y); }}
      onPointerUp={(e) => birak(e, true)} onPointerCancel={(e) => birak(e, false)} />
  );
}
export const Sheet = (p) => <Dialog {...p} className="cekmece" ust={(acik, kapat) => <Tutamak acik={acik} kapat={kapat} />} />;
