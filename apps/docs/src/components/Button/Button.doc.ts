import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.',
  when: ['Ekrandaki ana işi başlatmak için.', 'Ana işin yanında ikinci bir yol sunmak için.', 'Bir formu göndermek için.'],
  whenNot: [
    { text: 'Yalnızca başka bir sayfaya götürüyorsa', use: 'Link' },
    { text: 'Yazıya yer yoksa ve ikon tek başına anlaşılıyorsa', use: 'IconButton' },
    { text: 'Sorunun cevabıysa', use: 'AnswerOption' },
    { text: 'Birkaç seçenekten biri seçiliyorsa', use: 'SegmentedControl' },
  ],
  anatomy: {
    story: 'Secondary',
    parts: [
      { name: 'Zemin', selector: '.ds-button', text: 'Rengi önemi anlatır. Köşesi yuvarlak biçimde yüksekliğin üçte biri, hap biçimde yarısı kadardır.' },
      { name: 'İkon', selector: '.ds-icon', text: 'İsteğe bağlı. Yazıyı destekler, yerine geçmez.' },
      { name: 'Yazı', selector: '.ds-button__label', text: 'Fiille başlar. En fazla üç kelime.' },
    ],
  },
  rules: [
    { id: 'one-primary', do: 'Ekranda tek ana buton var.', dont: 'İki ana buton yan yana duruyor.', why: 'Çocuk nereye basacağını iki saniyede görmeli. İki dolu mor buton onu seçim yapmaya zorlar.' },
    { id: 'verb-first', do: 'Yazı ne olacağını söylüyor.', dont: 'Yazı yalnızca onay veriyor.', why: '"Yes" ya da "OK" tek başına okununca anlamsızdır. Ekran okuyucu butonu çevresinden ayrı okur.' },
    { id: 'keep-enabled', audience: 'adult', do: 'Buton açık, eksik olan alanın altında yazıyor.', dont: 'Buton kapalı, nedeni yazmıyor.', why: 'Kapalı buton neyin beklendiğini söylemez. Çocuk ekranın bozulduğunu sanır.' },
    { id: 'accent-on-dark', do: 'Sarı buton koyu yüzeyde.', dont: 'Sarı buton açık yüzeyde.', why: 'Street Light gece ışığıdır. Açık zeminde hem kaybolur hem ana butonla yarışır.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Genişliği yazısı kadardır ve kabını aşmaz. `fullWidth` verilirse kabı doldurur.' },
    { topic: 'Uzun metin', text: 'Yazı ikinci satıra iner, kesilmez. Buton yüksekliği birlikte uzar. Yan yana iki butonun dizisine `wrap` verin: büyük yazıda alt alta geçerler.' },
    { topic: 'İş sürerken', text: 'Yazının yerine dört parmak gelir. Butonun eni ve boyu değişmez, ikinci dokunuş sayılmaz, odak kaybolmaz.' },
    { topic: 'Kapalıyken', text: 'Yazı okunur kalır. Klavyeyle gelinir ama basılmaz.' },
    { topic: 'Boy', text: 'Verilmezse kitle belirler: çocukta 56 px, yetişkinde 48 px. Dokunma alanı her boyda en az 48 px. `xs` ve `danger` çocuk ekranında geliştiriciyi uyarır.' },
    { topic: 'Boş hâl', text: 'Yoktur: yazısız buton olmaz. Yalnızca ikon görünecekse `IconButton` kullanılır.' },
    { topic: 'Hata hâli', text: 'Buton hatayı göstermez, iş yarıda kalınca yeniden basılır hâle döner. Nedenini `Alert` ya da `Toast` söyler.' },
  ],
  motion: {
    story: 'Primary',
    moments: [
      { when: 'Basınca', what: '2 px iner, zemin bir ton koyulaşır.', tokens: ['motion.press-in', 'offset.press'] },
      { when: 'Bırakınca', what: 'Yerine döner. Koyu ton biraz geç silinir, iz bırakır.', tokens: ['motion.press-out', 'motion.trace'] },
      { when: 'İş başlayınca', what: 'Yazı yerini dört parmağa bırakır, parmaklar sırayla dolar.', tokens: ['motion.fade', 'motion.loading'] },
    ],
  },
  writing: {
    rules: ['Fiille başlar, en fazla üç kelime.', 'Ne olacağını söyler: "Continue", "Pick a city".', 'Sonunda nokta ya da ünlem olmaz.', 'Çocuğu acele ettirmez, suçlamaz.'],
    examples: [
      { audience: 'child', good: 'Listen again', bad: 'Try harder!' },
      { audience: 'child', good: 'Pick a city', bad: 'OK' },
      { audience: 'adult', good: 'Save changes', bad: 'Submit' },
      { audience: 'adult', good: 'Delete account', bad: 'Yes, I am sure' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Butona gelir. Kapalı butona da gelir, nedeni okunabilsin diye.' },
      { keys: 'Enter, Boşluk', does: 'Basar. Dokunuşla aynı hareket ve aynı ses.' },
    ],
    says: ['Continue, button', 'Continue, button, dimmed', 'Saving…, button, busy'],
    notes: ['Sadece `icon` ile çizilen buton yoktur, onun için IconButton kullanılır.', 'Görünen yazı yetmiyorsa `accessibilityLabel` verin. Görünen yazı bu adın içinde geçmeli.'],
  },
  related: ['IconButton', 'Link', 'ActionBar', 'AnswerOption'],
} satisfies ComponentDoc;
