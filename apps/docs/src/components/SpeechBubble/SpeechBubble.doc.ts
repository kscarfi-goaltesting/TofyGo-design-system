import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: "Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu.",
  when: ['Tofy çocuğa bir şey söylerken: karşılama, ipucu, sıradaki adım.', 'Ailenin ilk kurulum ekranında Tofy ile tanışırken.'],
  whenNot: [
    { text: 'Cevabın sonucu söylenecekse', use: 'FeedbackBar' },
    { text: 'Bir haber ya da uyarı verilecekse', use: 'Banner' },
    { text: 'Sözü Tofy söylemiyorsa', use: 'Text' },
  ],
  anatomy: {
    parts: [{ name: 'Söz', selector: '.ds-speech-bubble', text: "Paper renginde kutu. Kuyruğu yoktur, Tofy'nin 16 px yanında durduğu için sahibi bellidir." }],
  },
  rules: [
    { id: 'two-sentences', do: 'İki kısa cümle.', dont: 'Dört cümlelik açıklama.', why: 'Tofy uzun konuşursa çocuk sözü değil resmi izler. Uzun bilgi metinde durur.' },
    { id: 'next-to-character', do: "Balon Tofy'nin hemen yanında.", dont: 'Balon Tofy\'den uzakta.', why: 'Kuyruk olmadığı için sözün sahibini yalnızca yakınlık anlatır.' },
    { id: 'only-character', do: 'Rapor bilgisi düz yazıyla.', dont: 'Rapor bilgisi balonda.', why: 'Balon bir karakterin sesidir. Bilgi balona girince kimin söylediği belirsizleşir.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '`md` en çok 280 px, `lg` en çok 360 px. Kısa sözde kutu yazı kadar kalır.' },
    { topic: "Tofy'nin yeri", text: "`side` Tofy'nin durduğu yandır: solda, sağda ya da altta. Balon o yandan çıkar." },
    { topic: 'Aradaki boşluk', text: "`CharacterStage` karesinin yanlarında saydam pay vardır. `sm` Tofy yanında `Stack` boşluksuz yazılır, göze 16 px kalır." },
    { topic: 'Dar kap', text: 'Söz alt satıra iner. Tofy küçülmez, balon daralır.' },
    { topic: 'Yetişkin ekranı', text: 'Yalnızca karşılama ve kurulumda kullanılır. Ayarlarda ve raporda kullanılmaz.' },
    { topic: 'Uzun metin', text: 'Söz alt satıra iner ve balon uzar. Tofy en fazla iki kısa cümle söyler.' },
    { topic: 'Boş hâl', text: 'Yoktur: söyleyecek sözü yoksa balon çizilmez.' },
    { topic: 'Hata hâli', text: 'Tofy suçlamaz: yanlışta “Not yet” der ve yolu gösterir. Teknik hatayı Tofy anlatmaz.' },
  ],
  motion: {
    story: 'WithCharacter',
    moments: [{ when: 'Söz gelince', what: "Balon Tofy'nin yanından kısa bir yol kayarak belirir.", tokens: ['motion.appear', 'motion.fade'] }],
  },
  writing: {
    rules: ['En fazla iki cümle, cümle başına sekiz kelime.', 'Tofy emir vermez, birlikte yapmayı önerir.', 'Dil ekranınkinden farklıysa `lang` verilir.'],
    examples: [
      { audience: 'child', good: 'Ready for Istanbul?', bad: 'You must finish this city now!' },
      { audience: 'adult', good: 'Hi! I travel with your child.', bad: 'Welcome to our learning platform' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Tofy says: Ready for Istanbul?'],
    notes: ['"Tofy says" yazısı görünmez, okuyucu sözün sahibini bununla öğrenir.', "Yanındaki Tofy'ye boş `alt` verilir, aynı şey iki kez anlatılmaz."],
  },
  related: ['CharacterStage', 'HintButton', 'FeedbackBar'],
} satisfies ComponentDoc;
