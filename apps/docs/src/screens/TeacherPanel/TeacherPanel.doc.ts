import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Öğretmenin paneli: sınıf listesi, kimin nerede yardım istediği, görev verme ve basılacak sayfalar.',
  tone: 'calm',
  device: 'desktop',
  views: [
    { story: 'Default', label: 'Altı çocuk' },
    { story: 'FullClass', label: 'Yirmi sekiz çocuk' },
  ],
  tryIt: [
    'Birkaç çocuk seçin. Butondaki sayı değişir. Kalabalık sınıfta sayfayı kaydırınca seçim üstteki şeritte yazar.',
    'Görev penceresinde bir kelimeye dokunun. Seçimden çıkar ve kart sayısı azalır.',
    'Görevi verin. Çocuğun satırında görevin adı ve “On its way” görünür.',
    '“Report” sayfasında bir çubuğa basın. O soruda yardım isteyenler son hikâyeleriyle gelir, kelime sorusunda kelimeleri de yazar.',
    '“To print” sayfasında yazdırın. Kart “Sent to the printer” der, buton “Print again” olur.',
    'Cihazı telefona alın. Satırlar sıkışır, adlar çubuğun altında açılır, görev butonu ekranın dibine iner.',
  ],
  why: [
    { topic: 'Yalnızca ada göre dizilir', text: 'Puan sütunu ve puana göre sıralama yoktur. Çocuklar birbiriyle karşılaştırılmaz.' },
    { topic: 'Buton ne yapacağını söyler', text: '“Give a task to 3 children” kimi etkileyeceğini açıkça yazar. Telefonda ekranın dibinde durur, liste kayarken de görünür.' },
    { topic: 'Kalabalık sınıf', text: 'Yirmi sekiz çocukta sayfa uzar. Sınıfın adı, seçim ve görev butonu üstte kalır, seçmek için geri çıkılmaz.' },
    { topic: 'Görev kelimelerle gelir', text: 'Pencere, seçilen çocukların takıldığı kelimelerle açılır. En çok on kelime görünür, ortak olanlar öndedir. Öğretmen istemediğini tek dokunuşla çıkarır.' },
    { topic: 'Çubuktan çocuğa', text: 'Sayının arkasında kimin olduğu bir basış uzaktadır. Adlar alfabe sırasındadır, yanlarında son hikâyeleri yazar. Kelime sorusunda çocuğun takıldığı kelimeler de durur; sayı ve puan yazmaz.' },
    { topic: 'Rapor derse dönüşür', text: 'Her soru türü tek bir ders önerisiyle ve o çocuklara görev butonuyla biter.' },
    { topic: 'Kâğıdı basmadan görmek', text: 'Her kartta basılacak ilk sayfa durur. Kelime kartları o haftanın kelimelerinden kendiliğinden çıkar.' },
    { topic: 'Her basışın cevabı yerinde', text: 'Verilen görev satırda, basılan sayfa kendi kartında söylenir. Kişi ikinci kez basmaz.' },
    { topic: 'Yeni sınıf', text: 'Henüz kimse katılmadıysa görev butonu görünmez. Listenin yerinde kare kod, sınıfın kodu ve onu kopyalayan buton durur.' },
    { topic: 'İyi haber de rapordur', text: 'Yeşil şerit, sınıfta iyi giden şeyi söyler. Rapor yalnızca eksikleri saymaz.' },
  ],
} satisfies ScreenDoc;
