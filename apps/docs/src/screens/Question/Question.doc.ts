import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Bir görevin soruları: dinle, seç, gerekirse ipucu al, sürdür.',
  tone: 'brand',
  device: 'phone',
  tryIt: ['Yanlış bir şıkka basın. Doğru şık açılmaz, çubuk yeniden dinlemeyi önerir.', 'Yanlış basmayı sürdürün: “Show a hint” ipucunu açar, en son cevap gelir.', 'Klavyeyle gezin: Tab ile gruba girin, oklarla dolaşın, Enter ile seçin.', 'Üç soruyu bitirin ve kutlamaya dokunun. Hareket sonuna gider, çocuk beklemez.'],
  why: [
    { topic: 'Bekleyen ekran sakindir', text: 'Cevap verilmeden önce Tofy görünmez, hiçbir şey kıpırdamaz. Tofy yalnızca geri bildirim çubuğunda ve ipucunda durur.' },
    { topic: 'Dersin şehri pencerede', text: 'Dev izin parmaklarından bir günün dört şehri görünür, dersin şehri aralarındadır. Pencere kıpırdamaz ve cevabı ele vermez.' },
    { topic: 'İpucu çocuk denerken durur', text: 'Çubuktaki “Show a hint” ipucunu telefonda şıkların, masaüstünde sorunun altına açar. Çocuk yeniden dinlerken ve seçerken onu görür.' },
    { topic: 'Ekranda tek Tofy', text: 'Çubuk açılınca ipucu gider. İpucu açıkken pencere düz ize döner, göz Tofy’nin sözünde kalır.' },
    { topic: 'Yol görünür', text: 'Biten her soru üstteki çubukta bir pati izi bırakır. Kalan sorular sayılabilir, yüzde yazmaz.' },
    { topic: 'Yanlış diye bir şey yok', text: 'İlk denemede doğru şık açılmaz. Sıra hep aynıdır: yeniden dinle, ipucu, cevap.' },
    { topic: 'Süre yok', text: 'Geri sayım, can ve puan kaybı bulunmaz. Kapatınca “Emin misin?” diye sorulmaz.' },
    { topic: 'Yerler sabit', text: 'Geri bildirim altta açılır, şıklar yerinden oynamaz. Çocuk basacağı yeri yeniden aramaz.' },
    { topic: 'Geniş ekran boş kalmaz', text: 'Tablette soru ile şıklar ortada durur. Masaüstünde soru solda, şıklar sağdadır; şehir pencereleri sorunun altına geçer.' },
  ],
} satisfies ScreenDoc;
