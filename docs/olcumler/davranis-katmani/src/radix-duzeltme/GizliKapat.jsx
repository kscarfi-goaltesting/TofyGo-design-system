import { useDil } from "../ortak/dil.jsx";
// Ekran okuyucuyla dokunan kullanıcı Escape'e basamaz; listenin ardında görünmeyen bir Kapat düğmesi bulur.
// aria-live özniteliği bu düğmeyi Radix'in arka plan gizlemesinden muaf tutar (aria-hidden paketi bu öznitelikli ögelere dokunmaz).
export function GizliKapat({ kapat }) {
  const { m } = useDil();
  return <span aria-live="off"><button type="button" className="gizli" tabIndex={-1} onClick={kapat}>{m.kapat}</button></span>;
}
