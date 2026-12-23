// Listede yazarak seçme, iki kütüphanede de aynı. Önce Türkçe küçük harfle birebir, bulunmazsa aksansız eşleşme:
// "is" İstanbul'u, "ış" Işık'ı, İngilizce klavyeden "isik" yine Işık'ı bulur.
import { useEffect, useRef } from "react";
import { katla } from "./katla.js";
const tr = (s) => s.toLocaleLowerCase("tr");
export function bul(etiketler, yazi, sonra = -1) {
  const sira = etiketler.map((_, i) => (sonra + 1 + i) % etiketler.length);
  return sira.find((i) => tr(etiketler[i]).startsWith(tr(yazi))) ?? sira.find((i) => katla(etiketler[i]).startsWith(katla(yazi))) ?? -1;
}
const bos = () => ({ yazi: "", zaman: -Infinity, son: -1 });
export function useYazarakSec(etiketler, sec, acik) {
  const d = useRef(bos());
  useEffect(() => { d.current = bos(); }, [acik]); // liste açılıp kapanınca yarım kalan arama silinir
  return (e) => {
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
    const a = d.current;
    const yeni = e.timeStamp - a.zaman > 1000;
    if (e.key === " " && yeni) return; // boşluk: aç ya da seç
    e.preventDefault(); e.stopPropagation();
    a.yazi = yeni ? e.key : a.yazi + e.key;
    a.zaman = e.timeStamp;
    const ayni = [...a.yazi].every((h) => h === a.yazi[0]); // aynı harf yinelenince sıradaki
    const i = bul(etiketler, ayni ? a.yazi[0] : a.yazi, ayni ? a.son : -1);
    if (i >= 0) { a.son = i; sec(i, e); }
  };
}
