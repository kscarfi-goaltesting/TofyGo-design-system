import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Kelimeyi dinle, sonra söyle. Duyulmayan söz yanlış sayılmaz.',
  tone: 'play',
  device: 'phone',
  tryIt: [
    'Mikrofona basın, birkaç saniye sonra yeniden basın. Buradaki mikrofon örnektir, sesinizi dinlemez.',
    'Örnek ilk iki denemede duymaz. Önce kelime yeniden çalar, sonra parçalara ayrılır.',
    'Üçüncü denemede duyulur. Çubuk alttan gelir ve sıradaki kelimeye geçirir.',
    'Cihazı masaüstüne alın. Kelime solda, mikrofon sağda durur.',
  ],
  why: [
    { topic: 'Duyulmamak yanlış değildir', text: 'Mikrofonun duymadığı söz sarı ya da kırmızı olmaz. Çocuğa “Let’s say it once more.” denir, deneme sayılmaz.' },
    { topic: 'Yardım basamak basamak artar', text: 'Önce örnek yeniden çalar, sonra yavaş çalar ve kelime parçalanır, sonra başka bir yol önerilir.' },
    { topic: 'Dokun, konuş, dokun', text: 'Parmağı basılı tutmak gerekmez. Küçük el, tek parmakla ve oturduğu yerden konuşur.' },
    { topic: 'Mikrofon başparmağın yanında', text: 'Telefonda mikrofon ekranın alt yarısındadır. Kelime ve çizim konuşurken görünür kalır.' },
    { topic: 'İzin yerinde istenir', text: 'Mikrofon izni ekran açılınca değil, çocuk ilk kez bastığında istenir. İzin yoksa görev dinlemeyle sürer.' },
  ],
} satisfies ScreenDoc;
