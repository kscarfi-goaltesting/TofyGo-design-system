import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir listeden birden çok seçim; seçilenler tek satırda ilk adla ve kalanın sayısıyla özetlenir.',
  when: ['Beş ya da daha çok seçenekten birkaçı seçilecekse: sınıflar, günler, iller.', 'Seçim bir formun parçasıysa ve yer darsa.', 'Aynı iş birden çok yere birden uygulanacaksa: ödevi üç sınıfa vermek.'],
  whenNot: [
    { text: 'Beşten az seçenek varsa', use: 'CheckboxGroup' },
    { text: 'Yalnızca biri seçilecekse', use: 'Select' },
    { text: 'Kişi listede olmayan bir kelime ekleyecekse', use: 'TagInput' },
    { text: 'Seçim bir listeyi hemen süzecekse', use: 'FilterBar' },
  ],
  anatomy: {
    story: 'Chosen',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Neyin seçildiği, çoğul bir ad. Hep görünür.' },
      { name: 'İlk seçim', selector: '.ds-option-value__text', text: 'Listedeki sıraya göre ilk seçilenin adı. Yer yetmezse sonu kısalır.' },
      { name: 'Kalanın sayısı', selector: '.ds-pick-field__count', text: 'Adı yazmayan seçimlerin sayısı. Hep görünür.' },
      { name: 'Ok', selector: '.ds-select__arrow', text: 'Bir liste açılacağını anlatır, açıkken yukarı döner.' },
    ],
  },
  rules: [
    { id: 'show-few', do: 'Üç seçenek göz önünde duruyor.', dont: 'Üç seçenek listenin arkasında.', why: 'Liste iki dokunuş daha ister ve seçilenleri saklar. Az seçenek açıkta daha çabuk seçilir.' },
    { id: 'say-limit', audience: 'adult', do: 'Sınır listenin altında baştan yazıyor.', dont: 'Sınır ancak aşıldıktan sonra söyleniyor.', why: 'Kişi kaç seçim hakkı olduğunu bilerek seçer. Sonradan gelen uyarı seçtiğini geri aldırır.' },
    { id: 'plural-label', do: 'Etiket ve yer tutucu birden çok seçileceğini söylüyor.', dont: 'Etiket tek bir gün istiyor gibi.', why: 'Kapalı alan tek seçimli listeyle aynı görünür. Farkı sözcükler anlatır.' },
    { id: 'no-all-row', audience: 'adult', do: 'Bütün okul ayrı bir anahtar.', dont: '“All classes” satırı ötekilerle birlikte seçili.', why: '“Hepsi” ile bir sınıf birlikte seçilince ne olacağı belirsizdir. Hepsi ayrı bir karardır.' },
  ],
  behavior: [
    { topic: 'Seçim', text: 'Bir satıra basmak listeyi kapatmaz ve seçim hemen uygulanır. Sıra, basılan sıra değil listenin sırasıdır.' },
    { topic: 'Dar kap', text: 'Alan bulunduğu kabı doldurur, ilk ad kısalır, sayı görünür kalır. Pencere 600 pikselden darsa liste alttan gelir ve altında tek “Tamam” butonu durur.' },
    { topic: 'Uzun metin', text: 'Kutuda ilk ad tek satırda kısalır, alan uzamaz. Listede hiçbir ad kesilmez, alt satıra iner.' },
    { topic: 'Arama', text: 'On ikiden çok seçenekte üstte arama alanı gelir; `searchable` bunu açar ya da kapatır. Arama yalnızca listeyi süzer, seçilenlere dokunmaz.' },
    { topic: 'Sınır', text: '`max` verilince cümle listenin altında baştan yazar. Dolunca kalan satırlar kapanır, cümle okunur; seçilenler yine bırakılabilir.' },
    { topic: 'Salt okunur', text: 'Seçimlerin hepsi yan yana yazılır, sığmayan alt satıra iner. Yazı seçilir ve kopyalanır. Ok kalkar, liste açılmaz.' },
    { topic: 'Listede olmayan seçim', text: '`value` içindeki bir değer o an listede yoksa atılmaz ve başta kalır. “Temizle” onu da siler. Seçili ama kapalı bir seçenek silinmez.' },
    { topic: 'Boş hâl', text: 'Seçim yokken `placeholder` görünür. Aramadan sonuç çıkmazsa ne yapılacağı yazar. Hiç seçenek yoksa alan açılmaz; nedenini `description` ile söyleyin.' },
    { topic: 'Hata hâli', text: 'Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kenar, ikon ve `message` birlikte gelir. Seçim silinmez.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Liste açılınca', what: 'Alandan büyüyerek açılır, ok yukarı döner.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Dar pencerede', what: 'Panel ekranın altından gelir.', tokens: ['motion.sheet', 'motion.fade'] },
      { when: 'Seçince', what: 'Tik kutuya basılır, liste yerinde kalır.', tokens: ['motion.check'] },
      { when: 'Hareket azaltılınca', what: 'Liste ve tik yer değiştirmeden belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Etiket çoğul bir addır: "Classes".', 'Yer tutucu birden çok seçilebildiğini söyler: "Pick one or more".', 'Seçenekler aynı biçimdedir ve ayırt eden kelime baştadır: kutuda sonu kısalır.'],
    examples: [
      { audience: 'child', good: 'Listening days', bad: 'Select all that apply' },
      { audience: 'adult', good: 'Pick a class to send the homework.', bad: 'Invalid selection' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter, Boşluk ya da aşağı ok', does: 'Listeyi açar, ilk seçili satırdan başlar. Yukarı ok son satırdan açar.' },
      { keys: 'Yukarı ve aşağı ok, Home, End', does: 'Satırlarda gezer, kapalı satırı atlar.' },
      { keys: 'Boşluk ya da Enter', does: 'Satırı seçer ya da bırakır, liste açık kalır. Arama alanındayken yalnızca Enter.' },
      { keys: 'Bir harf', does: 'Arama yoksa o harfle başlayan satıra gider. "ı" ile "i" ayrılır, "isik" yazan da "Işık" satırını bulur.' },
      { keys: 'Tab', does: 'Aramadan listeye, sonra “Temizle” ve “Tamam” butonlarına geçer.' },
      { keys: 'Esc', does: 'Önce aranan yazıyı siler, sonra listeyi kapatır. Seçim kalır, odak alana döner.' },
    ],
    says: ['Listening days, Monday, 2 more, pop-up button', 'Listening days, list, multi-selectable, 3 picked', 'Wednesday, selected', 'You can pick up to 3.'],
    notes: ['Kutudaki “+2” okunmaz, yerine “2 more” okunur.', 'Native’de her satır bir onay kutusudur ve liste alttan gelen paneldedir.', 'Web’de `name` verilirse her seçim formla ayrı bir değer olarak gönderilir.'],
  },
  related: ['Select', 'CheckboxGroup', 'TagInput', 'FilterBar'],
} satisfies ComponentDoc;
