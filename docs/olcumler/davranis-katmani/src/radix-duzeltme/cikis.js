// Radix'in Presence parçası yalnızca @keyframes bekler ve yarıda dönünce hareketi baştan oynatır.
// useCikis: katman, o anki hareketi (transition, keyframes ya da WAAPI) bitince sökülür; yeniden açılırsa sökülmez.
import { useLayoutEffect, useRef, useState } from "react";
import { useDurgunArka } from "../ortak/durgunArka.js";
export function useCikis(acik) {
  const [duruyor, setDuruyor] = useState(acik);
  const icerik = useRef(null);
  if (acik && !duruyor) setDuruyor(true);
  useLayoutEffect(() => {
    if (acik || !duruyor) return;
    let gecerli = true;
    Promise.allSettled((icerik.current?.getAnimations() ?? []).map((a) => a.finished)).then(() => gecerli && setDuruyor(false));
    return () => { gecerli = false; };
  }, [acik, duruyor]);
  return [duruyor, icerik];
}
// Kapanan katman hâlâ "dışarı dokunuldu" diye dinler; tetikleyiciye dokunuş onu yeniden kapatmasın.
export const tetikHaric = (tetik) => (e) => { if (tetik.current?.contains(e.detail.originalEvent.target)) e.preventDefault(); };
export const useRadixArka = (acik) => useDurgunArka(acik, "[data-aria-hidden=true]", true);
