// Boşlukları kapatan el yazımı bileşenlerin metinleri. React Aria kendi metnini kendi getirir.
import { createContext, use } from "react";

const metinler = {
  tr: {
    kapat: "Kapat", bildirimler: "Bildirimler", azalt: "Azalt", artir: "Artır", kaldir: (ad) => `${ad} etiketini kaldır`,
    dosyaKaldir: (ad) => `${ad} dosyasını kaldır`, dosyaSec: "Dosya seç", birak: "ya da buraya bırak", sonucYok: "Sonuç yok",
    sonuc: (n) => `${n} sonuç`, oncekiAy: "Önceki ay", sonrakiAy: "Sonraki ay", tarihSec: "Tarih seç", tarihBicimi: "GG.AA.YYYY",
    gecersizTarih: "Tarihi GG.AA.YYYY olarak yaz.", saat: "Saat", dakika: "Dakika", tumunuSec: "Tümünü seç", satirSec: "Satırı seç",
    liste: "Listeyi aç", eklendi: (ad) => `${ad} eklendi`, kaldirildi: (ad) => `${ad} kaldırıldı`, enAz: "En az", enCok: "En çok",
  },
  en: {
    kapat: "Close", bildirimler: "Notifications", azalt: "Decrease", artir: "Increase", kaldir: (ad) => `Remove ${ad}`,
    dosyaKaldir: (ad) => `Remove ${ad}`, dosyaSec: "Choose file", birak: "or drop it here", sonucYok: "No results",
    sonuc: (n) => (n === 1 ? "1 result" : `${n} results`), oncekiAy: "Previous month", sonrakiAy: "Next month", tarihSec: "Choose date",
    tarihBicimi: "MM/DD/YYYY", gecersizTarih: "Enter the date as MM/DD/YYYY.", saat: "Hour", dakika: "Minute", tumunuSec: "Select all",
    satirSec: "Select row", liste: "Open list", eklendi: (ad) => `${ad} added`, kaldirildi: (ad) => `${ad} removed`, enAz: "Minimum", enCok: "Maximum",
  },
};

export const DilBaglami = createContext("tr");
export function useDil() {
  const dil = use(DilBaglami);
  return { dil, yerel: dil === "tr" ? "tr-TR" : "en-US", m: metinler[dil] };
}
