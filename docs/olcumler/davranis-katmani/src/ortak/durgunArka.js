// Arka plan aria-hidden ile gizlenip düğmeleri odaklanır kalınca axe aria-hidden-focus verir. inert ikisini birden çözer.
// Kütüphane işareti koyduktan sonraki karede çalışır. hemenAc: Radix işareti çıkış bitene kadar tutar, kapanır kapanmaz kaldırırız.
import { useEffect } from "react";
export function useDurgunArka(acik, isaretli, hemenAc = false) {
  useEffect(() => {
    if (!acik) return;
    let l = [];
    const k = requestAnimationFrame(() => { l = [...document.querySelectorAll(isaretli)].filter((e) => !e.inert); for (const e of l) e.inert = true; });
    return () => { cancelAnimationFrame(k); for (const e of l) { e.inert = false; if (hemenAc) e.removeAttribute("aria-hidden"); } };
  }, [acik]);
}
