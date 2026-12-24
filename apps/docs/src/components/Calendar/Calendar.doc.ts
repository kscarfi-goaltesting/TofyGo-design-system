import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ayın günlerini gösterir ve bir gün seçtirir.',
  when: ['Gün, haftadaki yeriyle birlikte düşünülür: bir sonraki salı, ayın ilk haftası.', 'Bazı günler seçilemez ve hangileri olduğu baştan görülmelidir.', 'Ekranda yer vardır ve takvim hep açık durur.'],
  whenNot: [
    { text: 'Formda tek bir tarih isteniyorsa', use: 'DatePicker' },
    { text: 'Çocuğun yola çıktığı günler gösterilecekse', use: 'VisitedDays' },
    { text: 'Günün saati seçilecekse', use: 'TimePicker' },
    { text: '"Bu hafta" ve "geçen hafta" gibi birkaç hazır seçenek yetiyorsa', use: 'SegmentedControl' },
  ],
  anatomy: {
    story: 'Default',
    width: 360,
    parts: [
      { name: 'Ay adı', selector: '.tg-calendar__title', text: 'Gösterilen ay ve yıl.' },
      { name: 'Oklar', selector: '.tg-calendar__head .tg-icon-button', text: 'Önceki ve sonraki ay. Sınıra gelince kapanır.' },
      { name: 'Seçili gün', selector: '.tg-calendar__day[data-selected]', text: 'Dolu Passport yastık.' },
      { name: 'Bugün', selector: '.tg-calendar__day[data-today]', text: 'Çerçevesi ve altında kelimesi vardır.' },
      { name: 'Cümle', selector: '.tg-calendar__about', text: 'Gün seçilemiyorsa nedeni, dar kapta seçilen günün tam adı.' },
    ],
  },
  rules: [
    { id: 'limits', do: 'Seçilebilecek günler `min` ve `max` ile verilmiş.', dont: 'Her gün açık, uymayanı form sonradan söylüyor.', why: 'Kapalı gün baştan görülürse kimse boşuna seçip geri dönmez.' },
    { id: 'form-field', do: 'Formda tek satırlık DatePicker duruyor.', dont: 'Form satırının yerinde koca bir takvim açık.', why: 'Tarihi bilen kişi yazmak ister. Açık takvim öbür alanları ekranın dışına iter.' },
    { id: 'clear-label', do: 'Ad, günün ne günü olduğunu söylüyor: "Report day".', dont: 'Ad yalnızca "Date".', why: 'Ekran okuyucu ızgaraya girerken bu adı söyler. "Date" hiçbir şey anlatmaz.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Yedi gün 384 px ister. Daha dar kapta gün, ay ve yıl ayrı ayrı seçilir. Yıl seçilince aya, ay seçilince güne geçilir.' },
    { topic: 'Değer ne zaman değişir', text: 'Yalnızca bir güne basınca. Ay ya da yıl değiştirmek takvimi çevirir, seçimi bozmaz.' },
    { topic: 'Kapalı günler', text: '`min` ve `max` dışındaki gün basılmaz. `isUnavailable` olan günün üstüne gelinir ve nedeni altta yazar.' },
    { topic: 'Değer yokken', text: 'Takvim bugünün ayında açılır. Bugün sınırın dışındaysa en yakın güne gider.' },
    { topic: 'Hafta', text: 'Her dilde pazartesi başlar.' },
    { topic: 'Saat dilimi', text: 'Gün `2026-12-23` yazısıyla taşınır. Başka ülkede açılınca bir gün kaymaz.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Ay değişince', what: 'Yeni ay gidilen yandan kayarak gelir.', tokens: ['motion.open', 'motion.fade'] },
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
      { keys: 'Tab', does: 'Önce oklara, sonra ızgarada tek güne gelir.' },
      { keys: 'Ok tuşları', does: 'Günden güne geçer. Geniş kapta ayın sonundan sonraki aya devam eder.' },
      { keys: 'Page Up ve Page Down', does: 'Geniş kapta ayı değiştirir. Shift ile yılı değiştirir.' },
      { keys: 'Home ve End', does: 'Geniş kapta ayın, dar kapta ızgaranın ilk ve son gününe gider.' },
      { keys: 'Enter ya da Boşluk', does: 'Günü seçer.' },
    ],
    says: ['Report day, group', 'December 2026, heading', 'Thursday, December 24, 2026, Today, button'],
    notes: ['Her gün haftanın günüyle birlikte okunur.', 'Seçilemeyen günün üstü çizilidir; yalnızca renkle anlatılmaz.'],
  },
  related: ['DatePicker', 'TimePicker', 'VisitedDays', 'SegmentedControl'],
} satisfies ComponentDoc;
