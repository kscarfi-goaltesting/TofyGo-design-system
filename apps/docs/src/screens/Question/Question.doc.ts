import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Bir görevin soruları: dinle, seç, gerekirse ipucu al, sürdür.',
  tone: 'passport',
  device: 'phone',
  tryIt: ['Yanlış bir şıkka basın. Doğru şık açılmaz, çubuk yeniden dinlemeyi önerir.', 'Yanlış basmayı sürdürün: önce ipucu, en son cevap gelir.', 'Klavyeyle gezin: Tab ile gruba girin, oklarla dolaşın, Enter ile seçin.', 'Üç soruyu bitirin ve kutlamaya dokunun. Hareket sonuna gider, çocuk beklemez.'],
  why: [
    { topic: 'Bekleyen ekran sakindir', text: 'Cevap verilmeden önce Tofy görünmez, hiçbir şey kıpırdamaz. Tofy yalnızca geri bildirim çubuğunda ve ipucunda durur.' },
    { topic: 'Ekranda tek Tofy', text: 'Çubuk açılınca ipucu kendiliğinden kapanır. İki ayı yan yana gelmez, çocuk hangisine bakacağını bilir.' },
    { topic: 'Yol görünür', text: 'Biten her soru üstteki çubukta bir pati izi bırakır. Kalan sorular sayılabilir, yüzde yazmaz.' },
    { topic: 'Yanlış diye bir şey yok', text: 'İlk denemede doğru şık açılmaz. Sıra hep aynıdır: yeniden dinle, ipucu, cevap.' },
    { topic: 'Süre yok', text: 'Geri sayım, can ve puan kaybı bulunmaz. Kapatınca “Emin misin?” diye sorulmaz.' },
    { topic: 'Yerler sabit', text: 'Geri bildirim altta açılır, şıklar yerinden oynamaz. Çocuk basacağı yeri yeniden aramaz.' },
  ],
} satisfies ScreenDoc;
