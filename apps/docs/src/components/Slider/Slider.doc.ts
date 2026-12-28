import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir aralıktan yaklaşık bir değeri kaydırarak seçtiren şerit.',
  when: ['Kesin sayı önemli değildir, etkisi hemen duyulur ya da görülür: ses düzeyi.', 'Değer az sayıda sıralı adımdan biridir: 5, 10, 15 dakika.'],
  whenNot: [
    { text: 'Kesin bir sayı gerekiyorsa', use: 'NumberInput' },
    { text: 'İki ile beş ayrı seçenek varsa', use: 'SegmentedControl' },
    { text: 'Bir aralığın iki ucu seçilecekse', use: 'RangeSlider' },
    { text: 'Yalnızca ilerleme gösterilecekse', use: 'ProgressBar' },
  ],
  anatomy: {
    story: 'Steps',
    parts: [
      { name: 'Etiket', selector: '.ds-slider__label', text: 'Neyin ayarlandığı.' },
      { name: 'Değer', selector: '.ds-slider__value', text: 'Birimiyle birlikte yazar. Parmak şeridi örtse de görünür.' },
      { name: 'Topuz', selector: '.ds-slider__thumb', text: 'Parmağı izler, bırakınca en yakın adıma oturur.' },
      { name: 'Adım', selector: '.ds-slider__notch', text: 'On ya da daha az adımda her birinin yeri görünür.' },
    ],
  },
  rules: [
    { id: 'show-the-unit', do: 'Değer birimiyle yazıyor.', dont: 'Yalnızca bir sayı yazıyor.', why: '"10" dakika mı, kelime mi, belli olmaz. Birim ekran okuyucuya da söylenir.' },
    { id: 'not-exact', audience: 'adult', do: 'Sınıf mevcudu için sayı alanı kullanılıyor.', dont: 'Doğum yılı şeritle seçiliyor.', why: 'Yüz adımlık bir şeritte tek yılı tutturmak parmakla çok zordur.' },
    { id: 'direction', do: 'Sağa gidince değer artıyor.', dont: 'Sağa gidince değer azalıyor.', why: 'Sağ her zaman daha çoktur. Ters dönen şerit her kullanışta yanıltır.' },
  ],
  behavior: [
    { topic: 'Basınca', text: 'Şeridin neresine basılırsa topuz oraya gelir. Topuzdan tutunca sıçramaz.' },
    { topic: 'Sayfayı kaydırmak', text: 'Parmak yukarı ya da aşağı giderse sayfa kayar, değer değişmez.' },
    { topic: 'Bildirim', text: '`onChange` her adımda, `onChangeEnd` parmak ya da tuş kalkınca bir kez çağrılır. Kayıt ikincide yapılır.' },
    { topic: 'Adım', text: '`max`, adımın tam katı olmalı. Değilse son tam adımda durulur ve geliştirme sırasında konsol söyler.' },
    { topic: 'Boylar', text: 'Şeridin yüksekliği aynı boydaki butonla birdir. Dokunma alanı her boyda en az 48 px.' },
    { topic: 'Kapalıyken', text: 'Seçilen kısım soluk da olsa şeritten ayrılır, değer okunur. Topuz iki temada da parlamaz.' },
    { topic: 'Dar kap', text: 'Şerit kabını doldurur ve onunla kısalır. Topuz ve dokunma alanı küçülmez.' },
    { topic: 'Uzun metin', text: 'Uzun ad alt satıra iner. Değer sağ altta tek satırda kalır.' },
    { topic: 'Boş hâl', text: 'Yoktur: şeritte her zaman bir değer vardır. Verilmezse en küçük değerden başlar.' },
    { topic: 'Hata hâli', text: 'Yoktur: şerit sınırın dışına çıkamaz, yanlış değer seçilemez.' },
  ],
  motion: {
    story: 'Steps',
    moments: [
      { when: 'Tutunca', what: 'Topuz büyür ve bir ton koyulaşır.', tokens: ['motion.press-in', 'scale.lifted'] },
      { when: 'Bırakınca', what: 'Topuz en yakın adıma oturur.', tokens: ['motion.place', 'motion.press-out'] },
      { when: 'Şeride ya da tuşa basınca', what: 'Topuz yeni yerine kayar.', tokens: ['motion.slide'] },
      { when: 'Azaltılmış harekette', what: 'Topuz parmağı izler, bırakınca doğrudan yerine geçer.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Etiket bir addır: "Volume".', 'Değer birimiyle yazılır: "10 minutes".', 'Az adımda sayı yerine kelime de olur: "Slow".'],
    examples: [
      { audience: 'child', good: 'How fast?', bad: 'Playback rate' },
      { audience: 'adult', good: 'Günlük süre: 10 dakika', bad: 'Süre: 10' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Ok tuşları', does: 'Bir adım artırır ya da azaltır.' },
      { keys: 'Page Up ve Page Down', does: 'Daha büyük adımla ilerler.' },
      { keys: 'Home ve End', does: 'En küçük ve en büyük değere gider.' },
    ],
    says: ['Volume, slider, 60%', 'Daily goal, adjustable, 10 minutes'],
    notes: ['Web’de gerçek bir `input type="range"` alanıdır, formla birlikte gönderilir.', 'Native’de ok tuşu yoktur: ekran okuyucu yukarı ve aşağı kaydırarak değiştirir. Çok adımlı şeritte her kaydırış yolun yirmide biridir.'],
  },
  related: ['RangeSlider', 'NumberInput', 'SegmentedControl', 'ProgressBar'],
} satisfies ComponentDoc;
