import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.',
  when: ['Ayarlar gibi, her satırı bir sayfaya giden listelerde.', 'Kısa bir listeden bir şey seçtirmek için.', 'Bir bilgiyi adı ve değeriyle göstermek için.'],
  whenNot: [
    { text: 'Resimle anlatılan az sayıda seçenek varsa', use: 'Card' },
    { text: 'Sorunun cevabıysa', use: 'AnswerOption' },
    { text: 'Bir ayar açılıp kapanıyorsa', use: 'Switch' },
    { text: 'Satırlar sütun sütun karşılaştırılıyorsa', use: 'Table' },
    { text: 'Yalnızca ad ve değer çiftleri okunuyorsa', use: 'DescriptionList' },
  ],
  anatomy: {
    story: 'Settings',
    parts: [
      { name: 'Satır', selector: '.ds-list-item__row', text: 'Tamamı dokunulur. Basılı ton yazının iki yanından 12 px taşar.' },
      { name: 'İkon', selector: '.ds-list-item__leading', text: 'İsteğe bağlı. Yumuşak bir yastığın üstünde durur.' },
      { name: 'Ad', selector: '.ds-list-item__title', text: 'Satırın adı. Altına kısa bir açıklama gelebilir.' },
      { name: 'Sondaki bilgi', selector: '.ds-list-item__trailing', text: 'Şu anki değer ya da sayı. Dokunulmaz.' },
      { name: 'Ok', selector: '.ds-list-item__arrow', text: 'Dokunulan satırda kendiliğinden gelir. Seçilen satırda yerini onay işareti alır.' },
    ],
  },
  rules: [
    { id: 'one-target', do: 'Satırın tamamı tek bir yere gidiyor.', dont: 'Satırın içinde bir de buton var.', why: 'Küçük parmak satırla butonu ayıramaz. Ekran okuyucu da iç içe iki kontrolün hangisine bastığını söyleyemez.' },
    { id: 'short-name', do: 'Ad kısa, ayrıntı açıklamada.', dont: 'Bütün cümle adın içinde.', why: 'Liste yukarıdan aşağıya gözle taranır. Kalın harfli uzun cümleler taranamaz, tek tek okunur.' },
    { id: 'value-at-end', do: 'Sonda şu anki değer yazıyor.', dont: 'Sonda ne yapılacağı yazıyor.', why: 'Değer, satıra girmeden cevabı verir. "Tap to change" her satırda aynıdır ve oku tekrar eder.' },
    { id: 'no-ranking', do: 'Satır, yapılan işi anlatıyor.', dont: 'Satırlar puana göre sıralanmış.', why: 'Çocuklar birbirleriyle karşılaştırılmaz. Sıra numarası, çoğu çocuğa geride kaldığını söyler.' },
  ],
  behavior: [
    { topic: 'Boy', text: 'Tek satırda 40, 48 ve 56 px. Basılan satır en az 48 px olur. Verilmezse kitle belirler: çocukta 56, yetişkinde 48. Açıklama gelince satır uzar.' },
    { topic: 'Uzun metin', text: 'Ad ve açıklama alt satıra iner, kesilmez. Ad ile sondaki bilgi tek satıra sığmazsa bilgi her boyda alta geçer.' },
    { topic: 'Hizalama', text: 'Yazı, kabın başlığıyla aynı hizada başlar. Kabın iki yanında en az 12 px boşluk olmalı, basılı ton oraya taşar.' },
    { topic: 'Seçim', text: '`selected` verilen satır seçilebilir. Seçili olan ton, çerçeve ve onay işaretiyle ayrılır; renk tek başına kalmaz.' },
    { topic: 'Kapalıyken', text: 'Okunur ve klavyeyle gelinir ama basılmaz. Ne zaman açılacağı açıklamada yazar, kilit çizilmez.' },
    { topic: 'Bağlantı olan satır', text: 'Web\'de `href` verilince satır bağlantı olur. Dışarı çıkan adres yeni sekmede açılır, çocuk ekranında ise basılmaz.' },
    { topic: 'Süs çizgisi', text: '`divided` satırların arasına çizgi koyar, yüksekliği değiştirmez. Açıklamalı satırlarda boşluk yeter, çizgi gerekmez.' },
    { topic: 'Dar kap', text: 'Satır kabını doldurur. Sondaki bilgi sığmazsa yazının altına geçer. En uzun kelime de sığmazsa yazı ikonun altına iner.' },
    { topic: 'Boş hâl', text: 'Açıklama, ikon ve sondaki bilgi istenirse gelir, verilmeyenin yeri kalmaz. Boş listeyi `EmptyState` anlatır.' },
    { topic: 'Hata hâli', text: 'Satırın hata hâli yoktur. Sorunu açıklama satırında bir cümle ya da bir `Badge` söyler.' },
  ],
  motion: {
    story: 'Selectable',
    moments: [
      { when: 'Basınca', what: 'Satırın arkasında bir ton belirir. Satır yerinden oynamaz, liste kıpırdamaz.', tokens: ['motion.press-in'] },
      { when: 'Bırakınca', what: 'Ton yavaşça silinir, iz bırakır.', tokens: ['motion.trace'] },
      { when: 'Seçilince', what: 'Çerçeve belirir, onay işareti damga gibi hafif eğik gelip düz oturur.', tokens: ['motion.fade', 'motion.check'] },
    ],
  },
  writing: {
    rules: ['Ad en fazla üç kelime, sonunda nokta yok.', 'Açıklama tek kısa cümle.', 'Sondaki bilgi değerdir: "English", "Off", "12".', 'Kapalı satır neyin eksik olduğunu değil, ne zaman açılacağını söyler.'],
    examples: [
      { audience: 'child', good: 'Find the pairs.', bad: 'Can you beat the other kids?' },
      { audience: 'child', good: 'Opens after your first stamp.', bad: 'Locked. You need 1 stamp.' },
      { audience: 'adult', good: 'Reminders', bad: 'Tap here to change your reminder settings' },
      { audience: 'adult', good: 'Finished London, yesterday', bad: '3rd place, 320 points' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sıradaki satıra gelir. Yalnızca okunan satırı atlar.' },
      { keys: 'Enter, Boşluk', does: 'Basar. Bağlantı olan satırda yalnızca Enter.' },
    ],
    says: ['Settings, list, 3 items', 'Language English, button', 'Memory Game Find the pairs, button, selected'],
    notes: ['Listeye `label` verin: ekran okuyucu listenin adını ve kaç satır olduğunu söyler.', 'Basılan satırın sonuna buton ya da `Switch` konmaz. Satır tek öğe okunur, ekran okuyucu içindeki butona ulaşamaz.', 'Basılan satır en az 48 px yüksektir: satırlar aralıksız dizilir, komşu satıra yanlışlıkla basılmaz.'],
  },
  related: ['ChildRow', 'ActivityRow', 'DescriptionList', 'Card', 'Switch'],
} satisfies ComponentDoc;
