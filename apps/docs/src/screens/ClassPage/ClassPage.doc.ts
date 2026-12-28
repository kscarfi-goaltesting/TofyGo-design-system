import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Öğretmenin tek sınıfı: çocuklar, görevler, dosyalar ve geçmiş.',
  tone: 'calm',
  device: 'desktop',
  tryIt: [
    '“Filters” butonuna basın, “Writing” seçin. Görev butonu yalnızca o çocukları sayar.',
    'Bir satırın üç noktasından “Take out of the class” seçin. Sorulmadan çıkar, bildirim onu geri getirir.',
    '“Tasks” sekmesinde ileri bir gün seçin ve görev verin. Görev o günle listeye girer.',
    '“Who finished” butonunun yanındaki sayı yeni cevaplardır. Basıp bakınca gider.',
    '“Files” sekmesinde bir dosyayı kaldırın, bildirimden geri getirin.',
    'Cihazı telefona alın, bir çocuğa basın. Kartı açılır, alttaki buton onun adını söyler.',
  ],
  why: [
    { topic: 'Ada göre dizilir', text: 'Puan, sıra ve yüzde yoktur. Süzgeç başarıyı değil, beceriyi ve son gelişi sorar.' },
    { topic: 'Buton kime gideceğini yazar', text: 'Arama ve süzgeç, görevi kimin alacağını da seçer. Öğretmen sayıyı ya da adı basmadan önce görür.' },
    { topic: 'Liste ve kart yan yana', text: 'Satıra basınca sayfa değişmez, yandaki kart değişir. Liste altışar satırdır, açılan kart ekrandan çıkmaz.' },
    { topic: 'Geri alınan iş sorulmaz', text: 'Çocuğu çıkarmak ve dosyayı kaldırmak hemen olur. Bildirim geri getirir, uyarı penceresi gerekmez.' },
    { topic: 'Gün listeyi ikiye böler', text: 'Seçilen gün ve sonrası bir kartta, öncesi öbüründedir. Görevi bulmak için günler tek tek açılmaz.' },
    { topic: 'Yeni sınıfta davet sayfadadır', text: 'Henüz kimse yoksa tek iş çocukları çağırmaktır. QR kodu bir butonun arkasında durmaz.' },
    { topic: 'Telefonda', text: 'Takvim tek satırlık alana iner, görevler ilk bakışta görünür. Uygulamada satır sola kaydırılınca iki iş çıkar; aynıları üç noktadadır.' },
  ],
} satisfies ScreenDoc;
