import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Sorunun ya da metnin büyük görseli ve altındaki tek cümle.',
  when: ['Soru bir görsele bakılarak cevaplanacaksa.', 'Okunan metindeki bir şeyi göstermek kolaylaştırıyorsa.'],
  whenNot: [
    { text: 'Bir iş adım adım anlatılacaksa', use: 'ProcessFrames' },
    { text: 'Tek kelime öğretiliyorsa', use: 'WordCard' },
    { text: 'Görselde bir şey aranacaksa', use: 'HiddenObject' },
    { text: 'Sayfanın süsü ise', use: 'Image' },
  ],
  anatomy: {
    parts: [
      { name: 'Görsel', selector: '.tg-image', text: 'Köşesi 24 px. Yeri yüklenmeden önce ayrılır.' },
      { name: 'Cümle', selector: '.tg-learning-image__caption', text: 'Görselin altında gerçek yazıdır. Resmin içine yazılmaz.' },
    ],
  },
  rules: [
    { id: 'alt-keeps-answer', do: 'Anlatım ipucu veriyor, kelimeyi söylemiyor.', dont: 'Anlatım cevabın kendisi.', why: 'Okuyucu kullanan çocuk soruyu herkes gibi düşünerek çözer.' },
    { id: 'one-sentence', do: 'Görselin altında tek cümle var.', dont: 'Bir paragraf var.', why: 'Göz görsel ile yazı arasında gidip gelir. Uzun metin bu yolu koparır.' },
    { id: 'one-picture', do: 'Görsel tek başına.', dont: 'Yanında Tofy bir yeri gösteriyor.', why: 'Tofy derste bir şey öğretmez, çocuğun yanında durur. İşaret etmesi cevabı ele verir.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '`md` en çok 280 px, `lg` en çok 560 px genişler. Dar kapta ikisi de kabı doldurur.' },
    { topic: 'Kaynak', text: 'Uygulamanın görseli `source` ile gelir. TofyGo çizimi için `word` ya da `scene` verilir.' },
    { topic: 'Oran', text: 'Verilmezse 4:3, sahnede 16:9. Kelime çizimi kırpılmaz, beyaz zeminde ortalanır.' },
    { topic: 'Hata hâli', text: 'Görsel gelmezse aynı yerde açık lila zemin ve anlatım yazar. Ekran kaymaz, soru cevaplanabilir kalır.' },
    { topic: 'Dar kap', text: 'Kabını doldurur ve oranını korur. Altındaki cümle alt satıra iner.' },
    { topic: 'Uzun metin', text: 'Yalnızca `caption` görünür, uzunsa alt satıra iner. Tek cümle yeğlenir.' },
    { topic: 'Boş hâl', text: '`caption` verilmezse yeri kalmaz. Görsel gelene kadar çerçevenin yeri ayrılmıştır.' },
  ],
  motion: { moments: [{ when: 'Görsel yüklenince', what: 'Ayrılan yerde belirir. Yerinden oynamaz.', tokens: ['motion.fade'] }] },
  writing: {
    rules: ['Cümle en fazla sekiz kelime.', 'Soruda görselin altına cümle yazılmaz, cevap oradan okunmasın.', 'Anlatım ne görüldüğünü söyler, sorulan kelimeyi söylemez.'],
    examples: [
      { audience: 'child', good: 'The sun warms the air inside.', bad: 'Figure 2: Greenhouse effect' },
      { audience: 'child', good: 'Ants live in rooms under the ground.', bad: 'Click to enlarge the picture' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['A glass house full of plants, image', 'The sun warms the air inside.'],
    notes: ['Görsel ile cümle bir bütündür (`figure`). Cümle ayrıca okunur.'],
  },
  related: ['QuestionHeader', 'ProcessFrames', 'Image', 'WordCard'],
} satisfies ComponentDoc;
