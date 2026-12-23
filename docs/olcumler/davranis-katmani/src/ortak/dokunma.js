// Parmakla kullanım için iki kütüphanede de eksik olan iki davranış. Bir kez yazılır, ikisi de kullanır.
import { useEffect, useRef, useState } from "react";
// Kaydırıcının üstünden dikey kaydırma sayfanındır (touch-action: pan-y). Tarayıcı parmağı devralınca değer eski yerine döner.
export function useKaydirmaPayi(deger, ayarla) {
  const once = useRef(deger);
  return { onPointerDownCapture: () => { once.current = deger; }, onPointerCancel: () => ayarla(once.current) };
}
// İpucu dokununca açılır; aynı yere yeniden ya da başka yere dokununca kapanır.
export function useDokununcaAc() {
  const [acik, setAcik] = useState(false);
  const dokunus = useRef(null), el = useRef(null);
  useEffect(() => {
    if (!acik) return;
    const kapat = (e) => { if (!el.current?.contains(e.target)) setAcik(false); };
    document.addEventListener("pointerdown", kapat);
    return () => document.removeEventListener("pointerdown", kapat);
  }, [acik]);
  return [acik, setAcik, {
    onPointerDown: (e) => { el.current = e.currentTarget; dokunus.current = e.pointerType === "touch" ? { acik } : null; },
    onClick: () => { const d = dokunus.current; dokunus.current = null; if (d) queueMicrotask(() => setAcik(!d.acik)); }, // kütüphane tıklamada kapatır, ondan sonra
  }];
}
