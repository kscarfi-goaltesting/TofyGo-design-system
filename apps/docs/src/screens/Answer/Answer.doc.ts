import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Cevap anının iki hâli yan yana: doğru ve henüz değil.',
  tone: 'success',
  device: 'phone',
  views: [
    { story: 'Correct', label: 'Doğru' },
    { story: 'NotYet', label: 'Henüz değil' },
  ],
  tryIt: ['Baştan başlatın ve sırayı izleyin: renk, işaret, cümle, en son Tofy.', 'Üst çubuktan renk görüşünü değiştirin. Tik, dönen ok ve yazı ayırt etmeye yeter.', 'Azaltılmış hareketi açıp baştan başlatın. Son kare hemen belirir.'],
  why: [
    { topic: 'İki anın ağırlığı eşit', text: 'Doğruda konfeti, henüz değilde kırmızı ve titreme yoktur. İkisi de aynı çubukla, aynı yerde olur.' },
    { topic: 'Tofy çubuğun arkasından bakar', text: 'Tofy şıkların yanında durmaz, cevaptan sonra çubuğun üstünden uzanır. İki cevapta da aynı yerdedir, yalnızca yüzü değişir. Seçilen kartın resmini ve kelimesini örtmez.' },
    { topic: 'Basınca ekran kaymaz', text: 'Çubuğun yeri baştan ayrılır. Telefonda sahne dinle butonunun yanında bir şeride iner, kart çizimleri kalan yeri doldurur: dört kart çubuk açıkken de görünür. Kısa ve yatay telefonda sahne çekilir, dinle butonu sorunun yanına geçer.' },
    { topic: 'Sahne yerinde kalır', text: 'Soruyu soran komşu ve şehir cevaptan sonra da durur. Tofy sahneye girmez, yalnızca çubukta gelir.' },
    { topic: 'Renk tek başına konuşmaz', text: 'Yeşilin yanında tik ve “Yes”, sarının yanında dönen ok ve “Not yet” durur.' },
    { topic: 'Buton bekletmez', text: 'Hareket sürerken de basılabilir. Klavye kullanan çocukta odak kendiliğinden butona geçer.' },
    { topic: 'Cümle yolu gösterir', text: '“Not yet. Listen once more.” hem durumu hem yapılacak işi söyler. Çocuğa “wrong” denmez.' },
  ],
} satisfies ScreenDoc;
