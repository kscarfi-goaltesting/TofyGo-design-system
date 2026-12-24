import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir şehrin dört becerisini patinin dört parmağıyla gösterir.',
  when: ['Çocuk şehirde hangi becerilerin bittiğini görecekse.', 'Bir beceri bitince.', 'Ebeveyn bir çocuğun şehirdeki yerini görecekse.'],
  whenNot: [
    { text: 'Dersteki soru sayısı gösterilecekse', use: 'LessonProgress' },
    { text: 'Bekleme gösterilecekse', use: 'LoadingPaws' },
    { text: 'Şehir bittiyse ve pasaportta duracaksa', use: 'Stamp' },
  ],
  anatomy: {
    story: 'WithLabels',
    parts: [
      { name: 'Parmaklar', selector: '.tg-paw__toe', text: 'Soldan sağa okuma, dinleme, konuşma, yazma. Sıra hiç değişmez.' },
      { name: 'Yastık', selector: '.tg-paw__pad', text: 'Dört parmak dolunca dolar.' },
      { name: 'Beceri adları', selector: '.tg-paw-progress__labels', text: 'İsteğe bağlı. Bitenin adı kalın yazılır.' },
    ],
  },
  rules: [
    { id: 'four-skills', do: 'Her parmak bir beceriyi anlatır.', dont: 'Pati beş sorunun ilerlemesini gösteriyor.', why: 'Parmak hep aynı beceriyse çocuk patiye bakıp neyin kaldığını bilir. Başka anlama gelirse o bilgi silinir.' },
    { id: 'no-percent', do: 'Pati tek başına yeter.', dont: 'Patinin altında "50%" yazıyor.', why: 'Yüzde çocuğa kalan işi hatırlatır. Parmaklar aynı şeyi sayısız anlatır.' },
    { id: 'labels', do: 'İlk karşılaşmada beceri adları yazılı.', dont: 'Yalnızca pati var, ne olduğu yazmıyor.', why: 'Çocuk hangi parmağın hangi beceri olduğunu ilk seferde bilemez.' },
  ],
  behavior: [
    { topic: 'Geri gitmez', text: 'Dolan parmak boşalmaz. Yeni şehirde `cityId` değişir ve pati baştan başlar.' },
    { topic: 'Boylar', text: '48 px satırın içinde, 96 px kartta, 160 ve 280 px ekranın ortasında durur.' },
    { topic: 'İlk açılış', text: 'Önceden biten beceriler hareketsiz ve sessiz gelir. Yalnızca yeni biten parmak oynar.' },
    { topic: 'Dar kap', text: 'Pati kabın genişliğine küçülür, adlar alt satıra iner.' },
  ],
  motion: {
    story: 'Filling',
    moments: [
      { when: 'Beceri bitince', what: 'Parmak ağır kalkar, hızlı basar ve rengiyle oturur. Kendi notası çalar.', tokens: ['motion.paw-lift', 'motion.paw-press', 'motion.paw-settle'] },
      { when: 'Birden çok beceri birlikte gelince', what: 'Parmaklar 110 ms arayla dolar. Dördü birden markanın ezgisini çalar.', tokens: ['delay.toe'] },
      { when: 'Dördüncü parmaktan sonra', what: 'Yastık da basar ve dolar.', tokens: ['motion.paw-press'] },
      { when: 'Ekrana dokununca', what: 'Dolum hemen biter, kalan notalar çalmaz.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Beceri adları: Reading, Listening, Speaking, Writing. Başka ad yazılmaz.', 'Kalan beceri için "next" denir.'],
    examples: [
      { audience: 'child', good: 'Reading done, listening next.', bad: '25% complete' },
      { audience: 'adult', good: 'London: reading and listening done', bad: 'London: 2/4' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['London. Reading and listening done, speaking and writing next., image'],
    notes: ['Pati tek bir çizim olarak okunur, parmaklar tek tek gezilmez.', 'Dolan parmak kendiliğinden duyurulmaz: biten görevin ekranı bunu zaten söyler.'],
  },
  related: ['Stamp', 'LessonProgress', 'LoadingPaws', 'CityWindow'],
} satisfies ComponentDoc;
