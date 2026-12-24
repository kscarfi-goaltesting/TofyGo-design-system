import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Öğretmenin paneli: sınıf listesi, sınıfın ortak ihtiyacı ve görev verme.',
  tone: 'lilac',
  device: 'desktop',
  tryIt: ['Birkaç çocuk seçin. Butondaki sayı değişir.', 'Görevi verin. Sonuç bildirimle söylenir, liste yerinde kalır.', '“Report” sayfasını açın. Rapor tek bir ders önerisiyle biter.', 'Cihazı telefona alın. Tablo kartlara dönüşür, görev butonu ve menü alta iner.'],
  why: [
    { topic: 'Yalnızca ada göre dizilir', text: 'Puan sütunu ve puana göre sıralama yoktur. Çocuklar birbiriyle karşılaştırılmaz.' },
    { topic: 'Buton ne yapacağını söyler', text: '“Give a task to 3 children” kimi etkileyeceğini açıkça yazar. Telefonda ekranın dibinde durur, liste kayarken de görünür.' },
    { topic: 'Rapor derse dönüşür', text: 'En çok yardım istenen soru türü önce gelir. Altında tek öneri ve tek buton durur.' },
    { topic: 'İyi haber de rapordur', text: 'Yeşil kart, sınıfta iyi giden şeyi söyler. Rapor yalnızca eksikleri saymaz.' },
  ],
} satisfies ScreenDoc;
