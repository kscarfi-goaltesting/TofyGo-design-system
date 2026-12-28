import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Soru cümlesi ve onu okuyan dinle butonu.',
  when: ['Şıklı, eşlemeli ya da yazmalı her sorunun başında.', 'Oyunda çocuğa ne yapacağı bir cümleyle söylenirken.'],
  whenNot: [
    { text: 'Ekranın ya da bölümün adı yazılacaksa', use: 'Heading' },
    { text: 'Yalnızca bir kelime çalınacaksa', use: 'AudioButton' },
    { text: 'Konuşmanın geçtiği yer ve konuşan da görünecekse', use: 'SceneCard' },
    { text: 'Uzun bir konuşma dinletilecekse', use: 'AudioPlayer' },
  ],
  anatomy: {
    parts: [
      { name: 'Dinle butonu', selector: '.ds-audio-button', text: 'Cümleyi okur. Çalarken çevresinde izi açılır. Ses verilmezse çizilmez.' },
      { name: 'Soru', selector: '.ds-question-header__text', text: 'Ekranın başlığıdır, kalın ve Atkinson. Telefonda 28 px, 600 px ve daha geniş kapta 36 px.' },
    ],
  },
  rules: [
    { id: 'short', do: 'Dört kelimelik soru.', dont: 'İki satırı aşan yönerge.', why: 'Çocuk okurken başını unutmaz. Uzun cümle dil değil sabır ölçer.' },
    { id: 'no-character', do: 'Soru tek başına duruyor.', dont: 'Sorunun yanında Tofy var.', why: 'Tofy cevaptan önce görünürse çocuk şıkka değil ona bakar.' },
    { id: 'font', do: 'Soru Atkinson ile yazılmış.', dont: 'Soru başlık yazısıyla yazılmış.', why: 'Atkinson birbirine benzeyen harfleri ayırır. Okumayı öğrenen çocuk soruyu bu yazıyla okur.' },
    { id: 'listen-again', do: 'Çocuk istediği kadar dinler.', dont: 'Kalan dinleme sayısı yazıyor.', why: 'Sayaç dinlemeyi pahalı gösterir. Yeniden dinlemek öğrenmenin kendisidir.' },
  ],
  behavior: [
    { topic: 'Ses', text: '`audio` dosyanın yeridir, bileşen kendisi çalar. Telefonda `require` de olur.' },
    { topic: 'Çubukla aynı ses', text: 'Çubuktaki "Listen" aynı sesi çalacaksa `audio` yerine `useAudio` sonucu verilir. İki buton tek sesi paylaşır.' },
    { topic: 'Kendi çalıcınız', text: 'Sesi başka bir çalıcı çalıyorsa `onListen` ve `playing` verilir.' },
    { topic: 'Uzun soru', text: 'Cümle alt satıra iner, buton ortada kalır. Satırlar dengeli bölünür, tek başına sığmayan kelime bölünmez, küçülür.' },
    { topic: 'Sorunun sırası', text: '`position` ekranda görünmez, okuyucu sorudan önce söyler. Görünen sıra LessonProgress içindedir.' },
    { topic: 'Yeniden dinleme', text: 'Çalarken basınca cümle baştan başlar. Sınırı ve sayacı yoktur.' },
    { topic: 'Dar kap', text: 'Buton solda kalır, cümle yanındaki yere sarılır. Büyük yazıda o yer yetmezse cümle butonun altına iner.' },
    { topic: 'Boş hâl', text: 'Ses verilmezse buton çizilmez ve cümle başa gelir. Soru cümlesi her zaman vardır.' },
    { topic: 'Hata hâli', text: 'Ses gelmezse buton bunu söyler ve dokununca yeniden dener. Soru yazıyla okunur kalır.' },
  ],
  motion: {
    story: 'NextQuestion',
    moments: [
      { when: 'Yeni soru gelince', what: 'Cümle alttan yükselir ve belirir. Dinle butonu yerinde kalır.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Ekranla birlikte gelince', what: 'Ayrıca oynamaz; girişi ScreenTransition yapar.', tokens: [] },
    ],
  },
  writing: {
    rules: ['En fazla sekiz kelime ve tek cümle.', 'Soru doğrudan sorulur: "Look and choose" gibi yönergeyle başlamaz.'],
    examples: [
      { audience: 'child', good: 'What is the talk about?', bad: 'Listen carefully and select the main idea of the talk.' },
      { audience: 'child', good: 'Where is the cat?', bad: 'Can you find the correct answer?' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Enter ya da Boşluk', does: 'Dinle butonundayken soruyu okur.' }],
    says: ['Question 6 of 10. What is the talk about?, heading level 1', 'Listen to the question, button'],
    notes: ['Ekranın birinci düzey başlığıdır. Ekran değişince ScreenTransition odağı buraya getirir.', 'Buton solda görünür ama sorudan sonra okunur.'],
  },
  related: ['SceneCard', 'AnswerGroup', 'AudioButton', 'LearningImage', 'LessonProgress', 'HintButton'],
} satisfies ComponentDoc;
