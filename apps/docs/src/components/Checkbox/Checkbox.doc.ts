import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Tek bir evet ya da hayır sorar: kutu işaretliyse evet, boşsa hayır.',
  when: ['Kaydedince ya da gönderince uygulanan tek bir seçim için.', 'Bir koşulu ya da izni kişinin kendi dokunuşuyla almak için.', 'Bir listenin tamamını tek dokunuşla seçtirmek için.'],
  whenNot: [
    { text: 'Dokunduğu anda uygulanıyorsa', use: 'Switch' },
    { text: 'Birkaç kutu aynı soruya birlikte cevap veriyorsa', use: 'CheckboxGroup' },
    { text: 'Seçeneklerden yalnızca biri seçilebiliyorsa', use: 'RadioGroup' },
    { text: 'Bir sorunun şıkkıysa', use: 'AnswerGroup' },
  ],
  anatomy: {
    story: 'WithDescription',
    parts: [
      { name: 'Kutu', selector: '.ds-choice-box', text: 'Boşken yalnızca kenarı var. İşaretlenince dolar ve onay gelir.' },
      { name: 'Ad', selector: '.ds-choice__label', text: 'İşaretlenince ne olacağını söyler.' },
      { name: 'Açıklama', selector: '.ds-choice__description', text: 'İsteğe bağlı. Nedeni ya da sonucu anlatır.' },
    ],
  },
  rules: [
    { id: 'positive-label', audience: 'adult', do: 'Ad, işaretlenince ne olacağını söylüyor.', dont: 'Ad olumsuz kurulmuş.', why: 'Olumsuz cümlede işaret "evet, gelmesin" demek olur. Okuyan durup düşünür ve çoğu zaman ters kutuyu seçer.' },
    { id: 'starts-empty', audience: 'adult', do: 'İzin kutusu boş geliyor.', dont: 'İzin kutusu işaretli geliyor.', why: 'İzin, kişinin kendi dokunuşudur. Önceden işaretlenmiş kutu Avrupa veri koruma kurallarında izin sayılmaz.' },
    { id: 'one-question', audience: 'adult', do: 'Her kutu tek şey soruyor.', dont: 'Bir kutu iki şeyi birden soruyor.', why: 'Kişi rapora evet, habere hayır demek isteyebilir. Tek kutu bu cevaba yer bırakmaz.' },
    { id: 'say-what-is-missing', do: 'Buton açık, eksik kutunun altında ne yapılacağı yazıyor.', dont: 'Buton kapalı, nedeni yazmıyor.', why: 'Kapalı buton neyin beklendiğini söylemez. Uzun bir formda kişi boş kutuyu gözüyle arar.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: 'Satırın tamamı basılır, yalnızca kutu değil. Satır her boyda en az 48 px yüksektir.' },
    { topic: 'Uzun metin', text: 'Ad ve açıklama alt satıra iner. Kutu ilk satırın hizasında kalır.' },
    { topic: 'Geniş kap', text: 'Yazı en çok 680 px yer kaplar. Satır geniş ekranda uzayıp gitmez.' },
    { topic: 'Yarım işaret', text: '`indeterminate` verilince onay yerine çizgi durur: listenin bir kısmı seçilidir. Dokununca `onChange(true)` gelir, çizgiyi ekran kaldırır.' },
    { topic: 'Gizli ad', text: '`hideLabel` adı ekrandan kaldırır, ekran okuyucu yine okur. Tablo satırındaki kutu böyledir.' },
    { topic: 'Hata hâli', text: 'Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kutunun kenarı ve `message` birlikte gelir. İkonu kutunun, cümlesi adın hizasındadır.' },
    { topic: 'Kapalıyken', text: 'Yazı okunur kalır. Web’de Tab kapalı kutuyu atlar, native’de ekran okuyucu onu kapalı diye okur.' },
    { topic: 'Boy', text: 'Verilmezse `md`. Kutu 24, 28 ya da 32 px olur.' },
    { topic: 'Dar kap', text: 'Yazı kalan yere sarılır, kutu ezilmez.' },
    { topic: 'Boş hâl', text: 'Boş kutu “hayır” demektir, eksik cevap değildir. Bir cevap şartsa `required` ve bir `message` verin.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Basınca', what: 'Satır 2 px iner, arkasına yumuşak bir ton gelir.', tokens: ['motion.press-in', 'offset.press'] },
      { when: 'İşaretlenince', what: 'Kutu dolar. Onay damga gibi eğik gelir, düz oturur. Yetişkin ekranında eğim yoktur.', tokens: ['motion.state', 'motion.check', 'tilt.mark'] },
      { when: 'İşaret kalkınca', what: 'Onay ve dolgu birlikte solar.', tokens: ['motion.fade', 'motion.state'] },
      { when: 'Sonuç gelince', what: 'Cümle adın altından iner ve belirir. Düzelince geldiği yere döner.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Bırakınca', what: 'Satır yerine döner. Ton biraz geç silinir, iz bırakır.', tokens: ['motion.press-out', 'motion.trace'] },
    ],
  },
  writing: {
    rules: ['İşaretlenince ne olacağını söyler: "Email me a weekly report".', 'Olumlu kurulur: "not" ve "don’t" geçmez.', 'Adın sonunda nokta olmaz. Açıklama tam cümledir, nokta alır.', 'Eksik kutunun cümlesi ne yapılacağını söyler, suçlamaz.'],
    examples: [
      { audience: 'child', good: 'Show the words too', bad: 'Don’t hide the words' },
      { audience: 'child', good: 'I read it out loud', bad: 'Reading completed' },
      { audience: 'adult', good: 'Email me a weekly report', bad: 'Reports' },
      { audience: 'adult', good: 'Tick this box to go on.', bad: 'This field is required.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Kutuya gelir. Halka bütün satırı çevreler.' },
      { keys: 'Boşluk', does: 'İşaretler ya da işareti kaldırır. Satır dokunuştaki gibi iner.' },
    ],
    says: ['Show the words too, checkbox, not checked', 'Show the words too, checkbox, checked', 'Whole class, checkbox, mixed', 'I agree to the terms, checkbox, not checked. Tick this box to go on.'],
    notes: ['Boş, işaretli ve yarım kutu renkle değil biçimle ayrılır: boş kutu, onay, çizgi.', 'Sonradan gelen `message` kendiliğinden okunur.', 'Web’de gerçek bir onay kutusu vardır. Form gönderilince `name` ve `value` gider.'],
  },
  related: ['CheckboxGroup', 'Switch', 'RadioGroup', 'Fieldset'],
} satisfies ComponentDoc;
