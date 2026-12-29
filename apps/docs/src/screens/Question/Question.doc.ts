import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Bir görevin soruları: dinle, seç, gerekirse ipucu al, sürdür.',
  tone: 'brand',
  device: 'phone',
  tryIt: ['Yanlış bir şıkka basın. Doğru şık açılmaz, çubuk yeniden dinlemeyi önerir.', 'Yanlış basmayı sürdürün: “Show a hint” ipucunu açar, en son cevap gelir.', 'Klavyeyle gezin: Tab ile gruba girin, oklarla dolaşın, Enter ile seçin.', 'Üç soruyu bitirin ve kutlamaya dokunun. Hareket sonuna gider, çocuk beklemez.'],
  why: [
    { topic: 'Bekleyen ekran sakindir', text: 'Cevap verilmeden önce Tofy görünmez, ses çalmıyorken hiçbir şey kıpırdamaz. Tofy yalnızca geri bildirim çubuğunda ve ipucunda durur.' },
    { topic: 'Kim, nerede konuşuyor', text: 'Sahne konuşmanın geçtiği şehri, sağdaki komşu konuşanı gösterir. Ses çalarken komşu öne çıkar. İkisi de cevabı ele vermez.' },
    { topic: 'Sahne yerinde kalır', text: 'Soru değişir, cevap gelir, sahne durur. Çocuk aynı konuşmanın sürdüğünü görür.' },
    { topic: 'Soru şıkların hemen üstünde', text: 'Soru telefonda 28, geniş ekranda 36 px yazılır. Göz sorudan şıklara tek adımda iner.' },
    { topic: 'Şıklar hep ekranda', text: 'Telefonda sahne sorudan ve şıklardan kalan yeri alır, yer azalınca dinle butonunun yanında bir şeride iner. Yazı iki katına çıkınca resim çekilir, dinle butonu kalır. Yatay telefonda resim yoktur, şıklar sorunun sağına geçer.' },
    { topic: 'İpucu çocuk denerken durur', text: 'Çubuktaki “Show a hint” ipucunu telefonda şıkların, yatay telefonda sorunun, masaüstünde sahnenin altına açar. Çocuk yeniden dinlerken ve seçerken onu görür.' },
    { topic: 'Ekranda tek Tofy', text: 'Çubuk açılınca ipucu gider. Göz tek bir Tofy’nin sözünde kalır.' },
    { topic: 'Yol görünür', text: 'Üstteki çubuk her soruyla uzar, yanında kaçıncı soruda olunduğu yazar. Yüzde yazmaz.' },
    { topic: 'Yanlış diye bir şey yok', text: 'İlk denemede doğru şık açılmaz. Sıra hep aynıdır: yeniden dinle, ipucu, cevap.' },
    { topic: 'Süre yok', text: 'Geri sayım, can ve puan kaybı bulunmaz. Kapatınca “Emin misin?” diye sorulmaz.' },
    { topic: 'Yerler sabit', text: 'Geri bildirimin yeri baştan ayrılır: çubuk açılınca şıklar yerinden oynamaz, ekran kaymaz. Çocuk basacağı yeri yeniden aramaz.' },
    { topic: 'Geniş ekran boş kalmaz', text: 'Tablette sahne, soru ve şıklar ortada durur. Masaüstünde sahne solda büyür, soru ile şıkları sağındadır.' },
  ],
} satisfies ScreenDoc;
