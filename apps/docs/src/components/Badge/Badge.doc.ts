import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir şeyin durumunu ya da türünü bir iki kelimeyle söyleyen, dokunulmayan küçük etiket.',
  when: ['Bir kartın ya da satırın durumunu söylemek için: "Done", "New".', 'Bir içeriğin türünü yazmak için: "Reading", "12 pages".', 'Örnek veriyi gerçek veriden ayırmak için: "Example".'],
  whenNot: [
    { text: 'Dokunulacak ya da seçilecekse', use: 'Chip' },
    { text: 'Yalnızca yeni bir şey olduğunu gösterecekse', use: 'Indicator' },
    { text: 'Çocuğun cevabına karşılık verecekse', use: 'FeedbackBar' },
    { text: 'Açıklaması bir cümle tutuyorsa', use: 'Alert' },
  ],
  anatomy: {
    story: 'WithIcon',
    parts: [
      { name: 'Zemin', selector: '.ds-badge', text: 'Yumuşak bir renk ve bir ton koyu kenar. Tek satırda uçları tam yuvarlaktır.' },
      { name: 'İkon', selector: '.ds-icon', text: 'İsteğe bağlı. Durumu renge bakmadan da ayırt ettirir.' },
      { name: 'Yazı', selector: '.ds-badge__label', text: 'Bir ya da iki kelime. Anlamı hep o taşır.' },
    ],
  },
  rules: [
    { id: 'say-it', do: 'Kelime durumu söylüyor.', dont: 'Yeşil zemin bittiğini anlatsın diye bekleniyor.', why: 'Renk körü bir çocuk açık yeşil ile açık sarıyı ayıramaz. Ekran okuyucu da rengi hiç söylemez.' },
    { id: 'one-strong', do: 'Yalnızca yeni olan dolu renkte.', dont: 'Üç etiket birden dolu renkte.', why: 'Dolu zemin gözü çağırır. Üçü birden çağırınca göz hiçbirine gitmez.' },
    { id: 'two-words', do: 'Etiket iki kelime, açıklama altında.', dont: 'Etiketin içinde bir cümle var.', why: 'Etiket göz ucuyla okunur. Cümle, başlığın yerini daraltır ve kart iki kez okunur.' },
    { id: 'kind-status', do: 'Yarım kalan iş "Not yet" diyor.', dont: 'Yarım kalan iş uyarı gibi duruyor.', why: 'Kırmızı ve ünlem yetişkine hata bildirir. Çocuk onu görünce yanlış bir şey yaptığını sanır.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Yan yana dizide daralmaz, yanındaki başlık alt satıra iner. Kabından geniş olamaz.' },
    { topic: 'Uzun metin', text: 'Kelimeler alt satıra iner, ortadan bölünmez. Köşe büyümez, yazıya binmez.' },
    { topic: 'Vurgu', text: '`strong` dolu zemindir. `inverse` hep doludur ve resmin üstü içindir.' },
    { topic: 'Koyu mod', text: 'Yeşil ve sarı rozet açık kalır, uzaktan da seçilir. Öbür `subtle` zeminler koyulaşır.' },
    { topic: 'Aynı sarı', text: '`accent` ile `not-yet` aynı sarıdır. Soru ekranında sarı "henüz değil" demektir, orada `accent` kullanılmaz.' },
    { topic: 'Boş hâl', text: 'Yoktur: söyleyecek bir durum yoksa etiket konmaz.' },
    { topic: 'Hata hâli', text: 'Etiket hatayı kendisi anlatmaz. Çocukta `not-yet`, yetişkinde `danger` tonu ikon ve kelimeyle gelir, renk tek başına kalmaz.' },
  ],
  motion: {
    story: 'Counting',
    moments: [
      { when: 'Yazısı yerinde değişince', what: 'Yeni yazı küçükten büyüyüp oturur. Etiketin kendisi durur.', tokens: ['motion.check'] },
    ],
  },
  writing: {
    rules: ['Bir ya da iki kelime.', 'Fiille başlamaz: bir iş değil, bir durum söyler.', 'Yalnızca ilk harfi büyüktür, sonunda nokta olmaz.', 'Eksik kalanı "eksik" diye adlandırmaz.'],
    examples: [
      { audience: 'child', good: 'Done', bad: 'COMPLETED!' },
      { audience: 'child', good: 'Not yet', bad: 'Missing' },
      { audience: 'adult', good: 'Invited', bad: 'Invitation has been sent' },
      { audience: 'adult', good: 'Example', bad: 'Demo data' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Done', 'At the ferry port, heading level 3. Done'],
    notes: ['Rolü yoktur, çevresindeki yazıyla birlikte okunur. Klavyeyle üstüne gelinmez.', 'İkon süstür ve okunmaz. Anlamı kelime söyler.', 'Durum ekrandayken değişiyorsa ayrıca duyurulmalıdır. Badge kendisi duyuru yapmaz.'],
  },
  related: ['Chip', 'Indicator', 'Alert', 'ListItem'],
} satisfies ComponentDoc;
