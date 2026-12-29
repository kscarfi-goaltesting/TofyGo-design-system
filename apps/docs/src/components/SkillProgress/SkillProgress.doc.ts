import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir şehrin dört becerisini patinin dört parmağıyla gösterir.',
  when: ['Çocuk şehirde hangi becerilerin bittiğini görecekse.', 'Bir beceri bitince.', 'Ebeveyn bir çocuğun şehirdeki yerini görecekse.'],
  whenNot: [
    { text: 'Dersteki soru sayısı gösterilecekse', use: 'LessonProgress' },
    { text: 'Bekleme gösterilecekse', use: 'LoadingState' },
    { text: 'Şehir bittiyse ve pasaportta duracaksa', use: 'Stamp' },
  ],
  anatomy: {
    story: 'Current',
    parts: [
      { name: 'Parmaklar', selector: '.ds-emblem__segment', text: 'Soldan sağa okuma, dinleme, konuşma, yazma. Sıra hiç değişmez.' },
      { name: 'Yastık', selector: '.ds-emblem__base', text: 'Dört parmak dolunca dolar.' },
      { name: 'Sıradaki', selector: '.ds-emblem__segment[data-next]', text: '`current` verilirse o parmak kesik kenarla bekler. Boş damga yeriyle aynı çizgidir.' },
      { name: 'Beceri adları', selector: '.ds-skill-progress__labels', text: 'İsteğe bağlı. Sıradaki belliyse yalnızca onun adı kalındır, değilse bitenlerin adı.' },
    ],
  },
  rules: [
    { id: 'four-skills', do: 'Her parmak bir beceriyi anlatır.', dont: 'Pati beş sorunun ilerlemesini gösteriyor.', why: 'Parmak hep aynı beceriyse çocuk patiye bakıp neyin kaldığını bilir. Başka anlama gelirse o bilgi silinir.' },
    { id: 'no-percent', do: 'Pati tek başına yeter.', dont: 'Patinin altında "50%" yazıyor.', why: 'Yüzde çocuğa kalan işi hatırlatır. Parmaklar aynı şeyi sayısız anlatır.' },
    { id: 'one-next', do: 'Sıradaki parmak kesik kenarla bekliyor, adı kalın.', dont: 'Sıradaki işi patinin altındaki bir cümle anlatıyor.', why: 'Çocuk önce patiye bakar. Yapacağı iş orada görünürse okumadan bulur.' },
    { id: 'labels', do: 'İlk karşılaşmada beceri adları yazılı.', dont: 'Yalnızca pati var, ne olduğu yazmıyor.', why: 'Çocuk hangi parmağın hangi beceri olduğunu ilk seferde bilemez.' },
  ],
  behavior: [
    { topic: 'Geri gitmez', text: 'Dolan parmak boşalmaz. Yeni şehirde `cityId` değişir ve pati baştan başlar.' },
    { topic: 'Sıradaki', text: '`current` biten bir beceriyse yok sayılır: dolu parmak dolu kalır.' },
    { topic: 'Boylar', text: '48 px satırın içinde, 96 px kartta, 160 px ve üstü ekranın ortasında durur. En büyüğü ekran boyunun üçte biridir, en çok 400 px.' },
    { topic: 'İlk açılış', text: 'Önceden biten beceriler hareketsiz ve sessiz gelir. Yalnızca yeni biten parmak oynar.' },
    { topic: 'Dar kap', text: 'Pati kabın genişliğine küçülür. Adlar tek sıraya sığmazsa ikişer iner, hiçbiri tek kalmaz.' },
    { topic: 'Uzun metin', text: 'Becerinin adı alt satıra iner. Patinin boyu değişmez.' },
    { topic: 'Boş hâl', text: 'Hiç beceri bitmemişken dört parmak da açık lila durur. `current` verilirse sıradaki parmak belli olur.' },
    { topic: 'Hata hâli', text: 'Yoktur: yanlış cevap parmağı boşaltmaz.' },
  ],
  motion: {
    story: 'Filling',
    moments: [
      { when: 'Beceri bitince', what: 'Parmak ağır kalkar, hızlı basar ve rengiyle oturur. Kendi notası çalar.', tokens: ['motion.emblem-lift', 'motion.emblem-press', 'motion.emblem-settle'] },
      { when: 'Birden çok beceri birlikte gelince', what: 'Parmaklar 110 ms arayla dolar. Dördü birden markanın ezgisini çalar.', tokens: ['delay.segment'] },
      { when: 'Dördüncü parmaktan sonra', what: 'Yastık da basar ve dolar.', tokens: ['motion.emblem-press'] },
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
    says: ['London. Reading and listening done, speaking and writing next, image'],
    notes: ['Zorunlu renk modunda dolu parmak yazının rengiyle dolar, boş parmak yalnızca kenardır.', 'Pati tek bir çizim olarak okunur, parmaklar tek tek gezilmez.', 'Dolan parmak kendiliğinden duyurulmaz: biten görevin ekranı bunu zaten söyler.'],
  },
  related: ['Stamp', 'LessonProgress', 'LoadingState', 'CityWindow'],
} satisfies ComponentDoc;
