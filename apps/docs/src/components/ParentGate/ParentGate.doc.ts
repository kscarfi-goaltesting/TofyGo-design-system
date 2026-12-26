import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.',
  when: ['Mağazanın, dış bağlantının ve ayarların önünde.', 'Çocuk ekranında duran ama yetişkinin yapacağı bir işten önce.'],
  whenNot: [
    { text: 'Yetişkin zaten kendi ekranındaysa ve yalnızca onay isteniyorsa', use: 'Dialog' },
    { text: 'Hesaba kodla giriliyorsa', use: 'PinInput' },
    { text: 'Çocuğa sayı sorusu soruluyorsa', use: 'NumberPad' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'Başlık', selector: '.ds-overlay__title', text: 'Çocuğa ne yapacağını söyler: bir yetişkine sor.' },
      { name: 'Açıklama', selector: '.ds-overlay__body', text: 'Kapının arkasında ne olduğu, tek cümle.' },
      { name: 'Soru', selector: '.ds-parent-gate__ask', text: 'Çarpım tablosunda olmayan iki sayı. Her açılışta değişir.' },
      { name: 'Tuşlar', selector: '.ds-number-pad__keys', text: 'Üç sütun rakam, silme ve onay.' },
      { name: 'Kapatma butonu', selector: '.ds-overlay__close', text: 'Çocuk buradan tek dokunuşla geri döner.' },
    ],
  },
  rules: [
    { id: 'no-lock', do: 'Kime sorulacağı yazıyor.', dont: '"Locked" yazıyor.', why: 'Kilit çocuğa bir şeyin ondan saklandığını söyler. Yetişkine sormak ise yapabileceği bir iştir.' },
    { id: 'new-question', do: 'Tutmayınca yeni soru geliyor.', dont: 'Tutmayınca kalan deneme sayılıyor.', why: 'Kapıdaki kişi çoğu zaman acelesi olan bir ebeveyndir. Bekletmek onu durdurur, çocuğu durdurmaz.' },
    { id: 'plain-gate', do: 'Kapı sade.', dont: 'Kapıda Tofy var.', why: 'Kapı bir oyuna benzerse çocuk onu çözmeye çalışır. Sıkıcı olması işini yapmasını sağlar.' },
  ],
  behavior: [
    { topic: 'Açılınca', text: 'Web’de odak yanıt alanındadır, yetişkin hemen yazar. Ekran klavyesi açılmaz, tuşlar ekrandadır.' },
    { topic: 'Doğru cevap', text: 'Pencere kapanır, `onPass` çalışır. Odak kapıyı açan butona döner.' },
    { topic: 'Hata hâli', text: 'Tutmayan cevapta ceza, bekletme ve deneme sınırı yoktur. Sade bir cümle ve yeni bir soru gelir.' },
    { topic: 'Dar pencere', text: 'Ekranın altına yaslanır, tuşlar başparmağın yetiştiği yerde durur.' },
    { topic: 'Alçak ekran', text: 'Yatay telefonda pencerenin içi kayar. Yeni soru gelince pencere ona geri döner, yetişkin soruyu aramaz.' },
    { topic: 'Güvenlik', text: 'Bu bir şifre değildir, küçük çocuğu durduran bir eşiktir. Satın alma ayrıca mağazanın kendi onayını ister.' },
    { topic: 'Test', text: '`createQuestion` sabit bir soru verir. Ürün ekranında verilmez.' },
    { topic: 'Uzun metin', text: 'Açıklama alt satıra iner. Pencere sığmazsa içi kayar, başlık yerinde kalır.' },
    { topic: 'Boş hâl', text: 'Sayı yazılmadan onay tuşu kapalıdır. `description` verilmezse hazır cümle yazar.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Pencere onu açan butonun yönünden büyür. Dar ekranda alttan gelir.', tokens: ['motion.open', 'motion.sheet', 'motion.fade'] },
      { when: 'Tuşa basınca', what: 'Tuş koyulaşır, bırakınca izi yavaşça silinir.', tokens: ['motion.press-in', 'motion.trace'] },
    ],
  },
  writing: {
    rules: ['Başlık çocuğa, açıklama yetişkine de hitap eder.', '"Locked", "Forbidden", "Wrong" yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Ask a grown-up', bad: 'Locked' },
      { audience: 'child', good: 'Not yet. Here is a new question.', bad: 'Wrong answer. 2 tries left.' },
      { audience: 'adult', good: 'Settings are for grown-ups.', bad: 'Access denied' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Kapatma, sayı alanı ve tuşlar arasında gezer. Pencereden çıkmaz.' },
      { keys: '0-9, Backspace', does: 'Alanda ya da tuşların üstündeyken yazar ve siler.' },
      { keys: 'Enter', does: 'Alandayken cevabı onaylar.' },
      { keys: 'Esc', does: 'Kapatır ve geri döner.' },
    ],
    says: ['Ask a grown-up, dialog, Settings are for grown-ups.', 'Answer, edit text', 'Not yet. Here is a new question. What is 15 × 4?'],
    notes: ['Native’de ekran okuyucu önce başlığa gelir, soru sonra okunur.', 'Yeni soru gelince ekran okuyucu cümleyi ve soruyu birlikte söyler.'],
  },
  related: ['Dialog', 'NumberPad', 'PinInput', 'Sheet'],
} satisfies ComponentDoc;
