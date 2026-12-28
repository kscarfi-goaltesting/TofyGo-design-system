import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Kelimeyi dinle, sonra söyle. Duyulmayan söz yanlış sayılmaz.',
  tone: 'play',
  device: 'phone',
  tryIt: [
    'Mikrofona basın: Tofy yanına gelir ve dinler. Birkaç saniye sonra yeniden basın. Buradaki mikrofon örnektir, sesinizi dinlemez.',
    'Örnek ilk iki denemede duymaz. Önce kelime yeniden çalar, sonra kartın içinde parçalarına ayrılır.',
    'Yavaş ses çalarken karta bakın: duyulan parça sarıdır.',
    'Üçüncü denemede duyulur. Tofy mikrofonun yanından çekilir, çubukla birlikte alttan gelir.',
    'Cihazı masaüstüne alın. Kelime solda, mikrofon sağda durur; Tofy ikisinin arasında dinler.',
  ],
  why: [
    { topic: 'Duyulmamak yanlış değildir', text: 'Mikrofonun duymadığı söz sarı ya da kırmızı olmaz. Çocuğa “Let’s say it once more.” denir, deneme sayılmaz.' },
    { topic: 'Yardım basamak basamak artar', text: 'Önce örnek yeniden çalar, sonra yavaş çalar ve kelime parçalanır, sonra başka bir yol önerilir.' },
    { topic: 'Tofy dinler, cevabı göstermez', text: 'Çocuk konuşurken birinin onu dinlediğini görür. Dinleyen yüz doğruyu da yanlışı da söylemez, mikrofon da yerinden oynamaz.' },
    { topic: 'Heceler baktığı yerde', text: 'Kelime kartın içinde parçalarına ayrılır. Çocuk gözünü çizimden ayırmadan hangi heceyi duyduğunu görür.' },
    { topic: 'Dokun, konuş, dokun', text: 'Parmağı basılı tutmak gerekmez. Küçük el, tek parmakla ve oturduğu yerden konuşur.' },
    { topic: 'Mikrofon başparmağın yanında', text: 'Telefonda mikrofon ekranın alt yarısındadır. Kelime ve çizim konuşurken görünür kalır.' },
    { topic: 'İzin yerinde istenir', text: 'Mikrofon izni ekran açılınca değil, çocuk ilk kez bastığında istenir. İzin yoksa görev dinlemeyle sürer.' },
  ],
} satisfies ScreenDoc;
