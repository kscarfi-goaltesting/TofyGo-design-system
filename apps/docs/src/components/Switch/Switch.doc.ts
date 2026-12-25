import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir özelliği açar ya da kapatır ve hemen uygular.',
  when: ['Ayar dokunulduğu anda uygulanıyorsa: ses, müzik, hatırlatma.', 'İki hâl "açık" ve "kapalı" diye söylenebiliyorsa.'],
  whenNot: [
    { text: 'Seçim ancak kaydedince uygulanıyorsa', use: 'Checkbox' },
    { text: 'İki hâlin adı "açık" ve "kapalı" değilse', use: 'SegmentedControl' },
    { text: 'Bir şey silinecek ya da satın alınacaksa', use: 'Button' },
  ],
  anatomy: {
    story: 'WithDescription',
    parts: [
      { name: 'Ad', selector: '.ds-choice__label', text: 'Açılan şeyin adı. Açıkken de kapalıyken de aynıdır.' },
      { name: 'Açıklama', selector: '.ds-choice__description', text: 'İsteğe bağlı. Açınca ne olacağını söyler.' },
      { name: 'Anahtar', selector: '.ds-switch', text: 'Kapalıyken yalnızca kenarı var, açıkken dolar.' },
      { name: 'Topuz', selector: '.ds-switch__knob', text: 'Açılınca sağa geçer ve içine onay gelir.' },
    ],
  },
  rules: [
    { id: 'name-the-thing', do: 'Ad, açılan şeyi söylüyor.', dont: 'Ad bir emir.', why: '"Turn on sound" yazan bir anahtar açıkken ne demek? Kişi sesin açık olup olmadığını anlayamaz.' },
    { id: 'works-now', do: 'Anahtar dokununca uygulanıyor.', dont: 'Anahtarın altında "Save" butonu var.', why: 'Anahtar gerçek hayatta ışığı hemen yakar. Kaydet butonu bu beklentiyi bozar.' },
    { id: 'no-pressure', do: 'Hatırlatma kapalı geliyor, ebeveyn açıyor.', dont: 'Hatırlatma çocuğa açtırılıyor.', why: 'Bildirim izni çocuğun kararı değildir. Marka çocuğa geri dönmesi için baskı yapmaz.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: 'Satırın tamamı basılır. Anahtar sonda, ad başta durur.' },
    { topic: 'Uzun ad', text: 'Alt satıra iner, anahtar ilk satırın hizasında kalır.' },
    { topic: 'Hata hâli', text: 'İş yarıda kalırsa uygulama değeri geri alır ve nedenini `Toast` ile söyler.' },
    { topic: 'Boy', text: 'Verilmezse `md`. Anahtar 40, 48 ya da 56 px geniştir.' },
    { topic: 'Dar kap', text: 'Ad kalan yere sarılır. Anahtar sonda kalır ve ezilmez.' },
    { topic: 'Boş hâl', text: 'Yoktur: anahtar ya açıktır ya kapalı. Kararsız bir soru için `RadioGroup` kullanılır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılıp kapanınca', what: 'Topuz öbür uca kayar ve oturur. Zemin dolar, onay belirir.', tokens: ['motion.toggle', 'motion.state', 'motion.check'] },
      { when: 'Basınca', what: 'Satır 2 px iner.', tokens: ['motion.press-in', 'motion.press-out'] },
    ],
  },
  writing: {
    rules: ['Ad bir isimdir: "Sound", "Weekly report".', 'Açıklama açık hâlini anlatır.'],
    examples: [
      { audience: 'child', good: 'Sound', bad: 'Turn on sound' },
      { audience: 'adult', good: 'Weekly report', bad: 'Enable email notifications' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Anahtara gelir. Halka bütün satırı çevreler.' },
      { keys: 'Boşluk', does: 'Açar ya da kapatır.' },
    ],
    says: ['Sound, switch, on', 'Reminders, switch, off. One message a day, at 17:30.'],
    notes: ['Renk görmeyen biri de topuzun yerinden ve içindeki onaydan anlar.', 'Açılma ve kapanma sesi farklıdır.'],
  },
  related: ['Checkbox', 'SegmentedControl', 'ThemeSwitch', 'ListItem'],
} satisfies ComponentDoc;
