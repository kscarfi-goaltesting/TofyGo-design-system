import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ayın günlerini gösterir ve bir gün seçtirir.',
  when: ['Gün, haftadaki yeriyle birlikte düşünülür: bir sonraki salı, ayın ilk haftası.', 'Bazı günler seçilemez ve hangileri olduğu baştan görülmelidir.', 'Ekranda yer vardır ve takvim hep açık durur.'],
  whenNot: [
    { text: 'Formda tek bir tarih isteniyorsa', use: 'DatePicker' },
    { text: 'İki gün arasındaki aralık seçilecekse', use: 'DateRangePicker' },
    { text: 'Çocuğun yola çıktığı günler gösterilecekse', use: 'VisitedDays' },
    { text: 'Günün saati seçilecekse', use: 'TimePicker' },
    { text: '"Bu hafta" ve "geçen hafta" gibi birkaç hazır seçenek yetiyorsa', use: 'SegmentedControl' },
  ],
  anatomy: {
    story: 'Default',
    width: 440,
    parts: [
      { name: 'Ay ve yıl', selector: '.ds-calendar__switches', text: 'Gösterilen ay ve yıl, iki ayrı buton. Basınca seçenekleri günlerin yerinde açılır.' },
      { name: 'Oklar', selector: '.ds-calendar__head .ds-icon-button', text: 'Önceki ve sonraki ay. Sınıra gelince kapanır.' },
      { name: 'Hafta günü', selector: '.ds-calendar__weekday', text: 'Her sütunun başında durur. Hafta pazartesi başlar.' },
      { name: 'Seçili gün', selector: '.ds-calendar__day[data-selected]', text: 'Dolu Passport yastık.' },
      { name: 'Bugün', selector: '.ds-calendar__today', text: 'İnce bir çerçevesi ve sayının altında bir noktası vardır.' },
    ],
  },
  rules: [
    { id: 'limits', do: 'Seçilebilecek günler `min` ve `max` ile verilmiş.', dont: 'Her gün açık, uymayanı form sonradan söylüyor.', why: 'Kapalı gün baştan görülürse kimse boşuna seçip geri dönmez.' },
    { id: 'form-field', do: 'Formda tek satırlık DatePicker duruyor.', dont: 'Form satırının yerinde koca bir takvim açık.', why: 'Tarihi bilen kişi yazmak ister. Açık takvim öbür alanları ekranın dışına iter.' },
    { id: 'clear-label', do: 'Ad, günün ne günü olduğunu söylüyor: "Report day".', dont: 'Ad yalnızca "Date".', why: 'Ekran okuyucu ızgaraya girerken bu adı söyler. "Date" hiçbir şey anlatmaz.' },
  ],
  behavior: [
    { topic: 'Ay ve yıl seçmek', text: 'Ay adına basınca on iki ay, yıla basınca yıllar günlerin yerinde açılır. Seçince günlere dönülür. Takvimin boyu değişmez, sınırın dışındaki ay basılmaz.' },
    { topic: 'Dar kap', text: 'Yedi gün 336 px ister. Kap 304 px olunca da sığar: kutular iki yandaki boşluğa en çok 16 px taşar. `lg` kutusu dar yerde `md` kadar küçülür.' },
    { topic: 'Daha dar kap', text: 'Gün, ay ve yıl ayrı ayrı seçilir. Her sayının altında günün adı yazar. Yıl seçilince aya, ay seçilince güne geçilir.' },
    { topic: 'Telefonda', text: 'Takvimi karta koymayın, doğrudan ekrana koyun. Kartın içine yedi gün sığmaz.' },
    { topic: 'Alttaki cümle', text: 'Gün seçilemiyorsa nedeni yazar. Dar kapta seçilen günün tam adı da burada durur.' },
    { topic: 'Değer ne zaman değişir', text: 'Yalnızca bir güne basınca. Ay ya da yıl değiştirmek takvimi çevirir, seçimi bozmaz.' },
    { topic: 'Kapalı günler', text: '`min` ve `max` dışındaki gün basılmaz. `isUnavailable` olan günün üstüne gelinir ve nedeni altta yazar.' },
    { topic: 'Boş hâl', text: 'Gün seçilmemişse takvim bugünün ayında açılır. Bugün sınırın dışındaysa en yakın güne gider.' },
    { topic: 'Hafta', text: 'Her dilde pazartesi başlar.' },
    { topic: 'Saat dilimi', text: 'Gün `2026-12-23` yazısıyla taşınır. Başka ülkede açılınca bir gün kaymaz.' },
    { topic: 'Uzun metin', text: 'Yoktur: gün sayıdır, ay adı tek satıra sığar.' },
    { topic: 'Büyük yazı', text: 'Sayılar ve gün adları kutularına sığdıkları kadar büyür, üst üste binmez. Ay adı iki satıra inebilir.' },
    { topic: 'Hata hâli', text: 'Yoktur: seçilemeyen gün basılmaz. Nedeni takvimin altında yazar.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Ay değişince', what: 'Yeni ay gidilen yandan kayarak gelir.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Ay ya da yıl listesi açılınca', what: 'Günlerin yerinde belirir, butonun oku döner.', tokens: ['motion.fade', 'motion.toggle'] },
      { when: 'Gün seçilince', what: 'Passport zemin hemen dolar.', tokens: ['motion.state', 'motion.press-in'] },
      { when: 'Azaltılmış harekette', what: 'Ay kaymaz, yerinde belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Ad, günün ne günü olduğunu söyler.', 'Ay ve gün adları uygulamanın dilinden gelir, elle yazılmaz.'],
    examples: [{ audience: 'adult', good: 'Report day', bad: 'Please select a date' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Önce oklara, aya ve yıla, sonra ızgarada tek güne gelir.' },
      { keys: 'Enter ya da Boşluk, ay ya da yılda', does: 'Seçenekleri açar, yeniden basınca kapatır.' },
      { keys: 'Ok tuşları', does: 'Günden güne geçer. Geniş kapta ayın sonundan sonraki aya devam eder.' },
      { keys: 'Page Up ve Page Down', does: 'Geniş kapta ayı değiştirir. Shift ile yılı değiştirir.' },
      { keys: 'Home ve End', does: 'Geniş kapta ayın, dar kapta ızgaranın ilk ve son gününe gider.' },
      { keys: 'Enter ya da Boşluk', does: 'Günü seçer.' },
    ],
    says: ['Report day, group', 'Month: December, button, collapsed', 'Year: 2026, button, collapsed', 'Thursday, December 24, 2026, Today, button'],
    notes: [
      '"Bugün" kelimesi hücrede yazmaz, günün adında okunur.',
      'Her gün haftanın günüyle birlikte okunur.',
      'Native’de ok tuşu yoktur: okuyucu günleri sırayla gezer, çift dokununca seçer.',
      'Seçilemeyen günün üstü çizilidir; yalnızca renkle anlatılmaz.',
    ],
  },
  related: ['DatePicker', 'TimePicker', 'VisitedDays', 'SegmentedControl'],
} satisfies ComponentDoc;
