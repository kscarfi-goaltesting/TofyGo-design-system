// Açık katmanın dışına basınca Radix ve React Aria'nın modal olmayan katmanı kapanır, ama aynı basışın click olayı sürer; alttaki düğme de basılır.
// Bu ek o click'i yutar. İç içe açılmış Radix katmanına basmak "dışarı" sayılmaz.
import { useEffect } from "react";
export function useDisariKapat(acik, kapat, icinde) {
  useEffect(() => {
    if (!acik) return;
    const bas = (e) => {
      if (icinde.some((r) => r.current?.contains(e.target)) || e.target.closest?.("[data-radix-popper-content-wrapper]")) return;
      const yut = (c) => { c.preventDefault(); c.stopPropagation(); kapat(); };
      document.addEventListener("click", yut, { capture: true, once: true });
      document.addEventListener("pointerdown", () => document.removeEventListener("click", yut, true), { capture: true, once: true });
    };
    document.addEventListener("pointerdown", bas, true);
    return () => document.removeEventListener("pointerdown", bas, true);
  }, [acik]);
}
