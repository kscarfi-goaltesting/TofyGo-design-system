import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Çocuğun üç sayfası: bugünkü şehir, pasaport ve yolculuk.',
  tone: 'record',
  device: 'phone',
  tryIt: ['Son damganın basılmasını izleyin. Çevresinde ıslak mürekkep kalır.', 'Damgalı bir şehre basın. Yoldaki yeri gösterilir.', '“Today” sayfasında “Open Tokyo” butonuna basın ve şehre girin.', 'Cihazı masaüstüne alın. Alt çubuk yan menüye dönüşür.'],
  why: [
    { topic: 'Damgalar önce gelir', text: 'Telefonda dört damga ve “Open Tokyo” butonu ilk ekrana sığar. Gelinen günler altta durur, çocuk ne yapacağını aramaz.' },
    { topic: 'Kazanılan silinmez', text: 'Damga, gün ve yol geri alınmaz. Boş yer “eksik” diye adlandırılmaz, sıradaki şehirdir.' },
    { topic: 'Günler seri değildir', text: '“23 days on the road” yalnızca artar. Gelinmeyen gün bir şey kaybettirmez ve söylenmez.' },
    { topic: 'Dört parmak, dört beceri', text: 'Sıra değişmez: reading, listening, speaking, writing. Sıradaki parmak kesik kenarla bekler, çocuk ne yapacağını oradan bulur.' },
    { topic: 'Telefonda şehrin sahnesi', text: 'Pati penceresi 480 px altında şehir gösteremez. Telefonda yerine şehrin sahnesi, geniş ekranda pencerenin kendisi durur.' },
    { topic: 'Tek içerik, iki düzen', text: 'Gezinme aynı veriyi kullanır. Pencere 840 px’ten darsa altta, genişse yanda durur.' },
  ],
} satisfies ScreenDoc;
