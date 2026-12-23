// Kütüphanenin kaydırmalı tabakası. Bir ek: o, ancak ekranın yarısı kadar inince kapatıyor; kısa tabaka yavaş çekişte hiç kapanmıyor.
// Parmak kalkınca tabakanın üçte biri inmişse kapatırız. Radix yolundaki tutamakla aynı eşik.
import { useContext, useEffect, useRef } from "react";
import { OverlayTriggerStateContext } from "react-aria-components/Dialog";
import { Sheet as S } from "../aria/SheetKaydirmali.jsx";
function Esik() {
  const durum = useContext(OverlayTriggerStateContext), el = useRef(null);
  useEffect(() => {
    const kaydiran = el.current.closest("[data-sheet-scroll]"), icerik = el.current.closest("[data-sheet-content]");
    const birak = () => { const r = icerik.getBoundingClientRect(); if (r.bottom - innerHeight > r.height / 3) durum.close(); };
    kaydiran.addEventListener("touchend", birak, { passive: true });
    return () => kaydiran.removeEventListener("touchend", birak);
  }, [durum]);
  return <span ref={el} hidden />;
}
export const Sheet = ({ children, ...p }) => <S {...p}><Esik />{children}</S>;
