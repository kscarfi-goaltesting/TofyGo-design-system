import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Formda bir gün: elle yazılır ya da takvimden seçilir.',
  when: ['Formda tek bir gün sorulur: rapor günü, ilk ders.', 'Kişi tarihi ezbere bilebilir ya da takvime bakmak isteyebilir.', 'Seçilebilecek günlerin bir sınırı vardır.'],
  whenNot: [
    { text: 'Takvim hep açık duracaksa', use: 'Calendar' },
    { text: 'İki gün arasındaki aralık sorulacaksa', use: 'DateRangePicker' },
    { text: 'Günün saati sorulacaksa', use: 'TimePicker' },
    { text: '"Bu hafta" ve "geçen hafta" gibi hazır seçenekler yetiyorsa', use: 'SegmentedControl' },
    { text: 'Çocuğun gezdiği günler gösterilecekse', use: 'VisitedDays' },
  ],
  anatomy: {
    story: 'Open',
    parts: [
      { name: 'Ad', selector: '.ds-field__label', text: 'Günün ne günü olduğunu söyler.' },
      { name: 'Alan', selector: '.ds-date-picker__box .ds-field__control', text: 'Tarih buraya yazılır. Boşken yazılacak biçimi gösterir.' },
      { name: 'Takvim butonu', selector: '.ds-date-picker__box .ds-field-action', text: 'Takvimi açar.' },
      { name: 'Takvim', selector: '.ds-calendar', text: 'Gün seçilince kapanır.' },
      { name: 'Sil', selector: '.ds-date-picker__panel .ds-button', text: 'Yalnızca boş bırakılabilen alanda.' },
    ],
  },
  rules: [
    { id: 'say-what', do: 'Ad ve açıklama günün neye yaradığını söylüyor.', dont: 'Ad yalnızca "Date".', why: 'Veli neyin tarihini verdiğini alanın çevresinden tahmin etmek zorunda kalmaz.' },
    { id: 'say-limit', do: 'Cümle hangi günden sonrasının olduğunu yazıyor.', dont: 'Cümle yalnızca tarihin geçersiz olduğunu söylüyor.', why: 'Sınırı görmeyen kişi günleri tek tek dener.' },
    { id: 'few-choices', do: 'İki hafta arasında parçalı seçim var.', dont: 'Hafta seçmek için takvim açılıyor.', why: 'İki seçenek için ay ızgarası açmak üç dokunuş fazladır.' },
    { id: 'no-text-field', do: 'Tarih kendi alanında duruyor.', dont: 'Tarih düz yazı alanına yazılıyor.', why: 'Düz yazıda "4 Jan" yazılır ve hangi yıl olduğu bilinmez.' },
  ],
  behavior: [
    { topic: 'Yazınca', text: 'Alan yazarken susar. Alandan çıkınca ya da Enter ile okur. "12232026" da okunur.' },
    { topic: 'Hata hâli', text: 'Okunamayan yazı silinmez, yerinde kalır. Altında ne yazılacağı söylenir ve uygulamaya `null` gider.' },
    { topic: 'Form', text: 'Okunamayan tarihle form gönderilmez. Tarayıcı altta yazan cümleyi söyler ve odağı alana getirir.' },
    { topic: 'Dil', text: 'Türkçede gün önce yazılır: 23.12.2026. İngilizcede ay önce yazılır: 12/23/2026.' },
    { topic: 'Dar pencere', text: 'Takvim alttan gelen panelde açılır. Haftanın yedi günü 360 px telefonda da yan yanadır. 336 px altında gün, ay ve yıl ayrı seçilir.' },
    { topic: 'Sınırlar', text: '`min` ve `max` hem yazılan tarihte hem takvimde geçerlidir.' },
    { topic: 'Genişlik', text: 'Telefonda öbür alanlarla aynı yerde biter. 480 px’ten geniş kapta en çok 280 px olur: tarih kısadır, uzun alan başka bir şey bekletir.' },
    { topic: 'Alçak ekran', text: 'Yatay telefonda takvimin tamamı sığmaz. Panel seçili günü, seçim yoksa bugünü göstererek açılır.' },
    { topic: 'Çocuk bilgisi', text: 'Çocuğun doğum tarihi çocuktan istenmez.' },
    { topic: 'Uzun metin', text: 'Yazılan tarih kısadır, tek satırda kalır. Etiket ve mesaj alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Alanda örnek biçim görünür: MM/DD/YYYY. Uygulamaya `null` gider.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Takvim açılınca', what: 'Panel alandan büyüyerek açılır. Dar pencerede alttan gelir.', tokens: ['motion.open', 'motion.sheet', 'motion.fade'] },
      { when: 'Gün seçilince', what: 'Panel geldiği yere döner, odak butonda kalır.', tokens: ['motion.close'] },
      { when: 'Azaltılmış harekette', what: 'Panel yerinde belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Ad, günün ne günü olduğunu söyler.', 'Biçimi ada yazma, alan zaten gösterir.', 'Sonuç cümlesi hangi günün seçilebileceğini söyler.'],
    examples: [
      { audience: 'adult', good: 'Report day', bad: 'Date (MM/DD/YYYY)' },
      { audience: 'adult', good: 'Choose January 4, 2027 or later.', bad: 'Invalid date.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Önce alana, sonra takvim butonuna gelir.' },
      { keys: 'Enter', does: 'Alanda yazılanı okur, butonda takvimi açar.' },
      { keys: 'Alt ve aşağı ok', does: 'Alandayken takvimi açar. Odak seçili güne geçer.' },
      { keys: 'Esc', does: 'Takvimi kapatır, odak butona döner.' },
    ],
    says: ['Report day, edit text, 12/17/2026', 'Open the calendar: Report day, button', 'Choose January 4, 2027 or later.'],
    notes: ['Takvime hiç girmeden yalnızca yazarak da doldurulur.', 'Web ve native aynı alanı ve aynı takvimi çizer. Klavye kısayolları yalnızca web içindir.'],
  },
  related: ['Calendar', 'TimePicker', 'TextField', 'NumberInput'],
} satisfies ComponentDoc;
