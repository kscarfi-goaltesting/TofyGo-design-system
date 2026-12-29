import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.',
  when: ['Altı ile yirmi arasında seçenek varsa ve hepsi birden görünmek zorunda değilse.', 'Seçim bir formun parçasıysa: şehir, sınıf, seviye.', 'Çoğu kişi hazır gelen değeri değiştirmeyecekse.'],
  whenNot: [
    { text: 'Beş ya da daha az seçenek varsa', use: 'RadioGroup' },
    { text: 'Liste uzunsa ve aranan ad biliniyorsa', use: 'Combobox' },
    { text: 'Butona basınca bir iş yapılacaksa', use: 'DropdownMenu' },
    { text: 'Çocuk bir soruyu cevaplayacaksa', use: 'AnswerGroup' },
  ],
  anatomy: {
    story: 'Chosen',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Neyin seçildiği. Hep görünür.' },
      { name: 'Değer', selector: '.ds-option-value', text: 'Seçili olan ya da ne yapılacağını söyleyen yer tutucu.' },
      { name: 'Ok', selector: '.ds-select__arrow', text: 'Bir liste açılacağını anlatır, açıkken yukarı döner.' },
    ],
  },
  rules: [
    { id: 'show-few', do: 'İki seçenek göz önünde duruyor.', dont: 'İki seçenek listenin arkasında.', why: 'Liste bir dokunuş daha ister ve seçenekleri saklar. Az seçenek açıkta daha çabuk seçilir.' },
    { id: 'order', audience: 'adult', do: 'Sınıflar bilinen sırada.', dont: 'Sınıflar eklendikleri sırada.', why: 'Kişi listeyi okumaz, aradığının yerine bakar. Sıra bilinmiyorsa her satırı okumak zorunda kalır.' },
    { id: 'say-next', do: 'Yer tutucu ve mesaj ne yapılacağını söylüyor.', dont: 'Yer tutucu etiketi yineliyor, mesaj yalnızca eksiği söylüyor.', why: 'Boş alan bir hata değil, sıradaki adımdır. Cümle o adımı söylemeli.' },
    { id: 'not-for-answers', do: 'Şıklar soruyla birlikte görünüyor.', dont: 'Şıklar açılan listede.', why: 'Çocuk şıkları karşılaştırarak düşünür. Liste kapanınca hepsi gözden kaybolur.' },
  ],
  behavior: [
    { topic: 'Dar pencere', text: 'Liste ekranın altından gelir. Başlığı ve kapatma butonu vardır, aşağı çekince kapanır.' },
    { topic: 'Uzun liste', text: 'Liste kayar ve seçili satır görünür açılır. Elliden çok seçenek `Combobox` ister; geliştirme sırasında konsol bunu söyler.' },
    { topic: 'Uzun ad', text: 'Kesilmez: hem kutuda hem listede alt satıra iner, kutu da onunla uzar.' },
    { topic: 'Salt okunur', text: 'Değer bir yazı olur: seçilir ve kopyalanır. Ok kalkar, liste açılmaz.' },
    { topic: 'Geri alma', text: 'Seçim boşaltılamaz. Boş kalabilecekse "No class" gibi bir seçenek ekleyin.' },
    { topic: 'Boş hâl', text: 'Seçim yokken `placeholder` görünür, verilmezse “Pick one” yazar. Seçenek yoksa alan konmaz.' },
    { topic: 'Hata hâli', text: 'Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kenar, ikon ve `message` birlikte gelir. Seçim silinmez.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Liste açılınca', what: 'Alandan büyüyerek açılır, ok yukarı döner.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Dar pencerede', what: 'Panel ekranın altından gelir.', tokens: ['motion.sheet', 'motion.fade'] },
      { when: 'Seçince', what: 'Tik satıra basılır, liste geri çekilir.', tokens: ['motion.check', 'motion.close'] },
    ],
  },
  writing: {
    rules: ['Etiket bir addır: "City".', 'Yer tutucu eylemi söyler: "Pick a city".', 'Seçenekler aynı biçimdedir: hepsi ad ya da hepsi cümle.'],
    examples: [
      { audience: 'child', good: 'Pick a city', bad: 'Please select an option' },
      { audience: 'adult', good: 'Class 4B', bad: 'Class 4B (selected)' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter, Boşluk ya da aşağı ok', does: 'Listeyi açar, seçili satırdan başlar.' },
      { keys: 'Yukarı ve aşağı ok', does: 'Satırlarda gezer, kapalı satırı atlar.' },
      { keys: 'Bir harf', does: 'O harfle başlayan satıra gider. "ı" ile "i" ayrılır, "isik" yazan da "Işık" satırını bulur.' },
      { keys: 'Enter', does: 'Satırı seçer ve kapatır.' },
      { keys: 'Esc', does: 'Değiştirmeden kapatır.' },
    ],
    says: ['City, Istanbul, pop-up button', 'City, list, London, 2 of 6', 'Istanbul, selected'],
    notes: ['Liste açıkken arkadaki sayfa okunmaz. Kapanınca imleç alana döner.', 'Native’de ok tuşu yoktur: okuyucu satırları sırayla gezer, çift dokununca seçer.', 'Web’de `name` verilirse değer formla birlikte gönderilir.'],
  },
  related: ['Combobox', 'RadioGroup', 'SegmentedControl', 'DropdownMenu'],
} satisfies ComponentDoc;
