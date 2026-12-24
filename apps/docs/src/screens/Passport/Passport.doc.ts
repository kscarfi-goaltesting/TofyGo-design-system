import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Çocuğun üç sayfası: bugünkü şehir, pasaport ve yolculuk.',
  tone: 'paper',
  device: 'phone',
  tryIt: ['Tokyo’nun boş yerine basın. Bugünkü şehir açılır.', 'Damgalı bir şehre basın. Yoldaki yeri gösterilir.', '“Today” sayfasında pati penceresine basın ve şehre girin.', 'Cihazı masaüstüne alın. Alt çubuk yan menüye dönüşür.'],
  why: [
    { topic: 'Kazanılan silinmez', text: 'Damga, gün ve yol geri alınmaz. Boş yer “eksik” diye adlandırılmaz, sıradaki şehirdir.' },
    { topic: 'Günler seri değildir', text: '“23 days on the road” yalnızca artar. Gelinmeyen gün bir şey kaybettirmez ve söylenmez.' },
    { topic: 'Dört parmak, dört beceri', text: 'Sıra değişmez: reading, listening, speaking, writing. Çocuk patinin neresinde olduğunu ezberler.' },
    { topic: 'Tek içerik, iki düzen', text: 'Gezinme aynı veriyi kullanır. Pencere 840 px’ten darsa altta, genişse yanda durur.' },
  ],
} satisfies ScreenDoc;
