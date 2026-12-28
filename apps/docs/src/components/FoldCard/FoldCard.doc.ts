import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İşi bitince tek satıra katlanan ve istenince yeniden açılan kart.',
  when: ['Kaydedilen form yerini sıradaki işe bırakıyorsa: katılma kodu, davet, gönderme.', 'Doldurulan bölüm bitti, özeti ekranda kalacak ve istenince yeniden açılacaksa.'],
  whenNot: [
    { text: 'İçerik isteğe bağlı bir ayrıntıysa', use: 'Collapsible' },
    { text: 'Birden çok bölüm alt alta geliyorsa', use: 'Accordion' },
    { text: 'İş ekran ekran ilerliyorsa', use: 'Stepper' },
    { text: 'Kayıttan sonra başka bir iş gelmiyorsa', use: 'Form' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Özet', selector: '.ds-fold-card__summary', text: 'Kişinin seçtikleri. İlk söz koyudur, ötekiler nokta ile ayrılır: "First words · Autumn term".' },
      { name: 'Buton', selector: '.ds-fold-card__row .ds-button', text: '"Change" kartı açar. Ekran okuyucu neyin değişeceğini de duyar.' },
      { name: 'Alttaki', selector: '.ds-fold-card__below', text: 'Sıradaki iş. Kartın kenarına tutunur, kart katlanırken onunla yukarı gelir.' },
    ],
  },
  rules: [
    { id: 'say-the-choice', do: 'Özet kişinin seçtiğini söylüyor.', dont: 'Özet yalnızca kaydedildiğini söylüyor.', why: 'Kişi yanlış bir şey seçip seçmediğine kartı açmadan bakar. "Saved" neyin kaydedildiğini söylemez.' },
    { id: 'two-or-three', do: 'Özette iki söz var.', dont: 'Formun bütün alanları özette.', why: 'Kart yer açmak için katlanır. Üç satıra inen özet o yeri geri alır.' },
    { id: 'next-first', do: 'Katlı kartın altında sıradaki iş var.', dont: 'Katlı kartın altında silme butonu var.', why: 'Katlı hâl her gün görülür, silme yılda bir gerekir. O da kart açılınca altında durur.' },
  ],
  behavior: [
    { topic: 'Açık ve katlı', text: 'Hâli `open` ile ekran verir. Kayıt bitince `open` kapanır, "Change" ise `onOpenChange` ile haber verir.' },
    { topic: 'İçerik', text: 'Katlanan içerik sayfada kalır, içine yazılan silinmez. Temiz bir form isteniyorsa ona yeni bir `key` verilir.' },
    { topic: 'Alttaki', text: '`below` kartın her iki hâlinde ayrı bir şey gösterebilir. Eskisi solar, yenisi onun ardından belirir.' },
    { topic: 'Kaydırma', text: 'Uzun formun sonunda katlanan kart yukarıda kalmaz: sayfa da onunla kayar, satır görünür.' },
    { topic: 'Dar kap', text: 'Özetin sözleri alt alta iner. İki satırlık özette satırın boyu değişmez. Yer yine yetmezse "Change" alta iner.' },
    { topic: 'Uzun metin', text: 'Özet kesilmez, sarar ve satır uzar. En fazla üç kısa söz verilir.' },
    { topic: 'Boş hâl', text: 'Boş bırakılan alan özete girmez. Özeti olmayan kart katlanmaz, açık durur.' },
    { topic: 'Hata hâli', text: 'Kaydedilemeyen kart katlanmaz. Hatayı içindeki `Form` gösterir.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Katlanınca ve açılınca', what: 'Kartın boyu yeni yüzüne kayar, altındaki onunla gelir. Giden yüz solar, gelen onun ardından belirir.', tokens: ['motion.fold', 'motion.fade'] },
      { when: 'Alttaki değişince', what: 'Eskisi olduğu yerde solar, yenisi onun ardından belirir.', tokens: ['motion.close', 'motion.fade'] },
      { when: 'Azaltılmış harekette', what: 'Boy hemen değişir, gelen yüz 150 ms içinde belirir.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Özet seçilen değerleri yazar, alanların adını yazmaz.', 'En önemli değer başa gelir.', '`label` kartın neyi anlattığını söyler: "Class 4B".'],
    examples: [
      { audience: 'adult', good: 'First words · Autumn term', bad: 'Level: First words, Term: Autumn term' },
      { audience: 'adult', good: 'The school trip · Friday', bad: 'Saved successfully' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Katlıyken "Change" butonuna, açıkken içeriğin ilk alanına gelir.' },
      { keys: 'Enter ya da Boşluk', does: '"Change" üzerinde kartı açar.' },
    ],
    says: ['Note for families, group, The school trip Friday', 'Change Note for families, button'],
    notes: [
      'Odak saklanan yüzde kaldıysa görünen yüze geçer. Okuyucu kartın adını ve özetini duyar.',
      'Sonucu ekran ayrıca söyler: "Class 4B is ready." Bunun için `VisuallyHidden` içinde `live` kullanılır.',
      'Saklanan yüz okunmaz ve odak almaz.',
    ],
  },
  related: ['Collapsible', 'Accordion', 'Form', 'Card'],
} satisfies ComponentDoc;
