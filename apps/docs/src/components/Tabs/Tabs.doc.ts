import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.',
  when: ['Bölümler aynı konunun farklı yanlarıdır: damgalar, kelimeler, günler.', 'Okuyan bölümler arasında gidip gelir.', 'Her seferinde bir bölüm yeter.'],
  whenNot: [
    { text: 'Uygulamanın ana ekranları arasında geçilecekse', use: 'NavigationBar' },
    { text: 'Aynı içeriğin görünüşü değişecekse', use: 'SegmentedControl' },
    { text: 'Bölümler karşılaştırılacaksa', use: 'Grid' },
    { text: 'Adımlar sırayla yapılacaksa', use: 'Stepper' },
  ],
  anatomy: {
    story: 'WithIcons',
    parts: [
      { name: 'Sekme', selector: '[data-selected] .tg-tabs__label', text: 'Bir ya da iki kelimelik ad.' },
      { name: 'İkon', selector: '.tg-tabs__icon', text: 'İsteğe bağlı. Varsa bütün sekmelerde vardır.' },
      { name: 'İşaret', selector: '.tg-tabs__mark', text: 'Seçili sekmenin altına kayar.' },
      { name: 'Panel', selector: '.tg-tabs__panel', text: 'Seçili bölümün içeriği.' },
    ],
  },
  rules: [
    { id: 'same-level', do: 'Üçü de pasaportun parçası.', dont: 'Pasaportun yanında ayarlar duruyor.', why: 'Sekme aynı şeyin başka bir yanını açar. Başka bir yere giden şey gezinme çubuğundadır.' },
    { id: 'short-names', do: 'Sekmeler tek kelime.', dont: 'Sekmeler cümle gibi.', why: 'Uzun ad satırı kaydırır, sağdaki sekme görünmez olur.' },
    { id: 'no-hidden-work', audience: 'adult', do: 'Ana buton panelin altında, her sekmede yerinde.', dont: 'Kaydet butonu yalnızca son sekmede.', why: 'Görünmeyen sekmedeki iş yapılmadan kalır. Herkesi ilgilendiren iş sekmenin dışındadır.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Sığmayan sekme gizlenmez, satır parmakla kayar. Seçilen sekme ortaya gelir.' },
    { topic: 'Paneller', text: 'Bir panel ilk açılışta kurulur. Sonra gizlenir ama yazılan ve seçilenler durur.' },
    { topic: 'Odak', text: 'Panel değişince odak sekmede kalır, içeriğe atlamaz.' },
    { topic: 'Boylar', text: '`sm`, `md` ve `lg`, aynı boydaki butonla aynı yüksekliktedir.' },
    { topic: 'Uzun metin', text: 'Sekmenin adı bölünmez, satır kayar. Panelin yazısı alt satıra iner ve sayfa uzar.' },
    { topic: 'Boş hâl', text: 'Bir sekme her zaman seçilidir. İçeriği olmayan panele `EmptyState` konur, sekme kalkmaz.' },
    { topic: 'Hata hâli', text: 'Sekmenin hata hâli yoktur. Yüklenemeyen panelin içine `Alert` konur, öbür sekmeler çalışır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Sekme değişince', what: 'İşaret yeni sekmeye kayar, yazı koyulaşır, içerik belirir.', tokens: ['motion.slide', 'motion.fade'] },
      { when: 'Basınca', what: 'Sekme bir ton koyulaşır.', tokens: ['motion.press-in', 'motion.trace'] },
      { when: 'Azaltılmış harekette', what: 'İşaret kaymaz, yeni yerinde belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Bir addır, fiil değil: "Words".', 'En çok iki kelime.', 'Sayı gerekiyorsa içerikte yazar.'],
    examples: [
      { audience: 'child', good: 'Stamps', bad: 'See all my stamps' },
      { audience: 'adult', good: 'Bu hafta', bad: 'Son yedi günün sonuçları' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Seçili sekmeye, oradan panele geçer.' },
      { keys: 'Sol ve sağ ok', does: 'Komşu sekmeyi seçer, kapalı olanı atlar.' },
      { keys: 'Home ve End', does: 'İlk ve son sekmeyi seçer.' },
    ],
    says: ['My passport, tab list', 'Words, tab, selected, 2 of 3', 'Words, tab panel'],
    notes: ['Panelde basılacak bir şey yoksa panelin kendisi odak alır.'],
  },
  related: ['SegmentedControl', 'NavigationBar', 'Accordion', 'Stepper'],
} satisfies ComponentDoc;
