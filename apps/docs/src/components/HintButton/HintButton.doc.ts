import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.',
  when: ['Çocuk aynı soruyu iki kez denediyse.', 'Soruda bakılacak bir yer, dinlenecek bir kelime varsa.'],
  whenNot: [
    { text: 'Cevaptan hemen sonra tek cümle söylenecekse', use: 'FeedbackBar' },
    { text: 'Bir alanın ne istediği anlatılacaksa', use: 'Tooltip' },
    { text: 'Konu anlatılacaksa', use: 'LearningImage' },
  ],
  anatomy: {
    story: 'Open',
    parts: [
      { name: 'Buton', selector: '.ds-button', text: 'İpucunu açar ve kapatır. Ana butondan sakindir.' },
      { name: 'Tofy', selector: '.ds-character-stage', text: 'Elini çenesine koyup düşünür. Çocukla birlikte düşündüğünü gösterir.' },
      { name: 'Söz', selector: '.ds-speech-bubble', text: 'En çok iki cümle. Nereye bakılacağını söyler.' },
    ],
  },
  rules: [
    { id: 'no-answer', do: 'Bakılacak yeri söylüyor.', dont: 'Cevabı söylüyor.', why: 'Çocuk cevabı kendisi bulunca öğrenir ve sevinir. İpucu ona bir yol açar.' },
    { id: 'no-price', do: 'İpucu her zaman bedelsiz.', dont: 'Kalan ipucu sayısı yazıyor.', why: 'Sayı görünce çocuk en çok ihtiyaç duyduğu anda ipucunu saklar.' },
    { id: 'quiet', do: 'İpucu butonu ikinci planda.', dont: 'İki ana buton yan yana.', why: 'Ekranın tek ana işi cevaplamaktır. İpucu isteyene görünür, kimseyi çağırmaz.' },
  ],
  behavior: [
    { topic: 'Ne zaman görünür', text: 'İkinci denemeden sonra. `flow.isHintReady` bunu söyler, bileşen deneme saymaz.' },
    { topic: 'Çubukla birlikte', text: 'Çubuktaki "Show a hint" çubuğu kapatır, ipucu `defaultOpen` ile açık gelir. Çocuk denerken ekranda durur.' },
    { topic: 'Alçak ekran', text: 'İpucu ekranın altında kalırsa ekran ona iner. Yatay telefonda Tofy en küçük boyuna iner, ipucu sorunun altına sığar.' },
    { topic: 'Kapatma', text: 'Aynı butonla kapanır, yazısı "Hide the hint" olur. Yeniden açmanın sınırı yoktur.' },
    { topic: 'Boylar', text: '`md` şıkların altında, `lg` tablette. Söz de aynı boya geçer.' },
    { topic: 'Dar kap', text: 'Dar kapta Tofy küçülmez, söz alt satıra iner. En uzun kelime yanına sığmazsa balon Tofy’nin altına geçer.' },
    { topic: 'Uzun metin', text: 'İpucu alt satıra iner ve kutu uzar. Çocuğa en fazla iki kısa cümle verin.' },
    { topic: 'Boş hâl', text: 'Yoktur: ipucu olmayan soruda buton konmaz.' },
    { topic: 'Hata hâli', text: 'Yoktur: ipucu yazıyla birlikte gelir, sonradan inmez.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: "Tofy bir tur düşünür, söz onun yanından kayarak belirir.", tokens: ['motion.appear', 'motion.fade'] },
      { when: 'Kapanınca', what: 'İkisi birlikte silinir.', tokens: ['motion.close'] },
      { when: 'Basınca', what: 'Buton 2 px iner ve tonu koyulaşır.', tokens: ['motion.press-in', 'motion.trace'] },
    ],
  },
  writing: {
    rules: ['İpucu nereye bakılacağını ya da neyin dinleneceğini söyler.', 'Doğru şıktaki kelime ipucunda geçmez.'],
    examples: [
      { audience: 'child', good: 'Look at the sky in the picture.', bad: 'It is not sunny or snowy.' },
      { audience: 'child', good: 'Listen for the word after “because”.', bad: 'Think harder!' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Enter ya da Boşluk', does: 'İpucunu açar ya da kapatır. Odak butonda kalır.' }],
    says: ['Show a hint, button', 'Tofy says: Look at the sky in the picture.', 'Hide the hint, button'],
    notes: ['Bir basışla açılınca ipucu kendiliğinden bir kez okunur.', 'Tofy süstür, okunmaz.'],
  },
  related: ['SpeechBubble', 'FeedbackBar', 'AnswerGroup', 'CharacterStage'],
} satisfies ComponentDoc;
