import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik.',
  when: ['Okuyan bütün bölümleri değil, birini arıyorsa: sorular ve yanıtlar.', 'Bölümlerin adları tek başına anlaşılıyorsa.', 'Uzun bir ayar sayfası bölümlere ayrılacaksa.'],
  whenNot: [
    { text: 'Tek bir parça açılacaksa', use: 'Collapsible' },
    { text: 'Bölümler arasında sık sık gidip gelinecekse', use: 'Tabs' },
    { text: 'Herkes hepsini okuyacaksa', use: 'Heading' },
    { text: 'Satıra basınca başka ekrana gidilecekse', use: 'ListItem' },
  ],
  anatomy: {
    story: 'WithIcons',
    parts: [
      { name: 'İkon', selector: '.ds-accordion__icon', text: 'İsteğe bağlı. Varsa bütün bölümlerde vardır.' },
      { name: 'Bölümün adı', selector: '.ds-accordion__title', text: 'Bir soru ya da ad. Aynı zamanda sayfanın başlığıdır.' },
      { name: 'Ok', selector: '.ds-section__arrow', text: 'Bölüm açılınca yukarı döner.' },
      { name: 'İçerik', selector: '.ds-section__panel:not([hidden]) .ds-accordion__content', text: 'Satırın altında açılır, altındakileri iter.' },
    ],
  },
  rules: [
    { id: 'clear-names', do: 'Başlık sorunun kendisi.', dont: 'Başlıklar "Part 1", "Part 2".', why: 'Başlık içeriği tahmin ettirmezse okuyan her bölümü tek tek açar.' },
    { id: 'not-steps', do: 'Yapılacak işler ekranda sırayla duruyor.', dont: 'Yapılacak işler kapalı bölümlerde.', why: 'Kapalı bölüm atlanır. Sırayla yapılan iş görünür olmalı.' },
    { id: 'flat', do: 'Bölümün içinde yalnızca içerik var.', dont: 'Bölümün içinde bir Accordion daha var.', why: 'İç içe açılan kutularda okuyan nerede olduğunu yitirir.' },
  ],
  behavior: [
    { topic: 'Kaç bölüm', text: 'Bir bölüm açılınca öbürü kapanır. `multiple` ile hepsi açık kalabilir.' },
    { topic: 'Uzun başlık', text: 'Kesilmez, ok yerinde kalır ve yazı alt satıra iner. Kelime bölünmez, sığana kadar küçülür.' },
    { topic: 'Arama', text: 'Kapalı yazı tarayıcının sayfada aramasıyla bulunur ve bölümü kendiliğinden açılır.' },
    { topic: 'Kapanınca', text: 'İçine yazılan silinmez, yeniden açılınca yerindedir. Formda hatalı alan kapalı bölümdeyse form bölümü kendisi açar.' },
    { topic: 'Başlık düzeyi', text: 'Bölüm adları web’de gerçek başlıktır. `level` sayfanın başlık sırasına göre verilir.' },
    { topic: 'Boylar', text: 'Çocuk ekranında `lg`, yetişkin ekranında `md`. Satır yüksekliği aynı boydaki butonla aynıdır.' },
    { topic: 'Dar kap', text: 'Kabını doldurur. Başlık kalan yere sarılır, ok sonda kalır.' },
    { topic: 'Boş hâl', text: 'Yoktur: içeriği olmayan bölüm listeye konmaz.' },
    { topic: 'Hata hâli', text: 'Bölümün hata hâli yoktur. Gelemeyen içeriğin yerine bölümün içine `Alert` konur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Bölüm açılınca', what: 'Ok döner, içerik belirir. Yükseklik canlanmaz.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Basınca', what: 'Satır bir ton koyulaşır, yerinden oynamaz.', tokens: ['motion.press-in', 'motion.trace'] },
      { when: 'Azaltılmış harekette', what: 'Ok doğrudan döner, içerik yine belirir.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Başlık okuyanın sorusudur: "How do I get a stamp?"', 'Yanıt ilk cümlededir.', 'Başlıklar aynı kalıptadır: hepsi soru ya da hepsi ad.'],
    examples: [
      { audience: 'child', good: 'How do I get a stamp?', bad: 'Stamp rules and conditions' },
      { audience: 'adult', good: 'Ses kaydı nerede durur?', bad: 'Gizlilik ve diğer konular hakkında' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sıradaki bölüme ya da açık bölümün içeriğine geçer.' },
      { keys: 'Enter ya da Boşluk', does: 'Bölümü açar ve kapatır.' },
    ],
    says: ['How do I get a stamp?, heading level 3, button, expanded', 'Can I stop early?, button, collapsed'],
    notes: ['Kapalı bölümün içindekilere Tab ile girilmez.', 'Kapatılmış bölümün butonu odak alır ve "dimmed" diye okunur.'],
  },
  related: ['Collapsible', 'Tabs', 'ListItem', 'Heading'],
} satisfies ComponentDoc;
