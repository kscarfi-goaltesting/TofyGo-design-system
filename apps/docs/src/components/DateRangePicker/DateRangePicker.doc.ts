import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yetişkinin formunda iki gün arası: elle yazılır, takvimden ya da hazır aralıklardan seçilir.',
  when: ['Bir raporun, listenin ya da iznin hangi günleri kapsadığı sorulur.', 'Başlangıç ve bitiş birlikte anlamlıdır ve kişi araya kaç gün girdiğini merak eder.', 'Sık istenen aralıklar vardır ama başka günler de seçilebilmelidir.'],
  whenNot: [
    { text: 'Tek bir gün sorulacaksa', use: 'DatePicker' },
    { text: '"Bu hafta" ve "geçen hafta" yetiyorsa', use: 'SegmentedControl' },
    { text: 'Takvim hep açık duracaksa', use: 'Calendar' },
    { text: 'Çocuğun gezdiği günler gösterilecekse', use: 'VisitedDays' },
  ],
  anatomy: {
    story: 'Open',
    parts: [
      { name: 'Ad', selector: '.ds-field__label', text: 'Günlerin neyin günleri olduğunu söyler.' },
      { name: 'İki uç', selector: '.ds-date-range-picker__ends', text: 'Tek kutuda iki giriş. Aradaki söz dilden gelir: "to", "ile … arası".' },
      { name: 'Takvim butonu', selector: '.ds-date-range-picker__box .ds-field-action', text: 'Paneli açar.' },
      { name: 'Hazır aralıklar', selector: '.ds-date-range-picker__presets', text: 'Basınca aralık seçilir ve panel kapanır. Dar pencerede yan yanadır, sığmayan alt satıra iner.' },
      { name: 'Aylar', selector: '.ds-date-range-picker__calendar', text: 'İki uç dolu, araları kesintisiz bir şerittir.' },
      { name: 'Durum', selector: '.ds-panel-foot', text: 'Sırada ne olduğu ya da kaç gün seçildiği. Yanında silme butonu.' },
    ],
  },
  rules: [
    { id: 'name-days', do: 'Ad, günlerin neyi kapsadığını söylüyor.', dont: 'Ad yalnızca "Dates".', why: 'Kişi hangi günleri verdiğini alanın çevresinden tahmin etmek zorunda kalmaz.' },
    { id: 'one-field', do: 'Başlangıç ve bitiş tek alanda.', dont: 'Aralık için iki ayrı gün alanı.', why: 'İki ayrı takvim aradaki günleri ve gün sayısını göstermez. Ters sıra da ancak sonradan fark edilir.' },
    { id: 'say-limit', do: 'Cümle en çok kaç gün seçilebileceğini yazıyor.', dont: 'Cümle yalnızca aralığın olmadığını söylüyor.', why: 'Sınırı bilmeyen kişi aralığı tek tek kısaltarak dener.' },
    { id: 'few-presets', wide: 'fit', do: 'Üç hazır aralık, adları kısa.', dont: 'Birbirine benzeyen yedi hazır aralık.', why: 'Hazır aralık takvimden çabuk olmak içindir. Uzun liste okunurken takvimden seçmek biter.' },
  ],
  behavior: [
    { topic: 'Seçim', text: 'İlk basış başlangıçtır, ikincisi bitiş. İkinci gün daha erkense uçlar yer değiştirir. Aynı güne iki kez basmak tek gün seçer.' },
    { topic: 'Yarım seçim', text: '`onChange` yalnızca iki gün de seçilince çalışır. Panel ikinci günden önce kapanırsa eski aralık kalır.' },
    { topic: 'Ön izleme', text: 'Web’de ilk günden sonra şerit imlece ya da odağa kadar uzar. Yalnızca seçilen uç doludur.' },
    { topic: 'Panel', text: 'Aralık takvimden seçilince panel açık kalır ve gün sayısı yazar. Hazır aralık seçilince kapanır.' },
    { topic: 'Yazınca', text: 'Web’de iki uç da yazılır, "12232026" da okunur. Uçlar arasında geçerken susar, alandan çıkınca ya da Enter ile okur. Native’de alan bir butondur.' },
    { topic: 'Hata hâli', text: 'Eksik, okunamayan ya da ters aralık silinmez. Altında ne yapılacağı yazar ve uygulamaya `null` gider.' },
    { topic: 'Sınırlar', text: '`min` ve `max` yazılan günde, takvimde ve hazır aralıklarda geçerlidir. Sınırı aşan hazır aralık kapanır.' },
    { topic: 'Seçilemeyen gün', text: 'Uç olamaz ama aralığın içinde kalabilir. Orada üstü çizilmez, yalnızca soluktur. Basınca nedeni yazar.' },
    { topic: 'Dar kap', text: 'Kutu daralınca iki uç küçük yazıyla tek satırda kalır; 264 px’ten darda ikincisi alt satıra iner. 600 px altında panel alttan gelir, tek ay ve en altta "Tamam" vardır. Yedi gün sığmazsa günler sığdığı kadar dizilir.' },
    { topic: 'Alçak ekran', text: 'Panel sığmazsa seçili aralığın ilk gününü göstererek açılır. Seçim yoksa bugünü gösterir.' },
    { topic: 'Geniş pencere', text: 'İki ay 840 px’ten sonra yan yana durur. Hazır aralık varsa web’de bu 1280 px’tir. Yazısını büyüten kişiye tek ay kalır.' },
    { topic: 'Uzun metin', text: 'Ad, açıklama ve mesaj alt satıra iner. Tarihler kısalmaz.' },
    { topic: 'Boş hâl', text: 'Web’de iki ucun biçimi görünür: MM/DD/YYYY. Panelde "Pick the first day." yazar.' },
    { topic: 'Form', text: 'Web’de `name` verilirse değer tek yazıdır: 2026-12-01/2026-12-23. Yarım yazıyla form gönderilmez.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Panel açılınca', what: 'Alandan büyüyerek açılır. Dar pencerede alttan gelir.', tokens: ['motion.open', 'motion.sheet', 'motion.fade'] },
      { when: 'Ay değişince', what: 'Yeni ay geldiği yandan kayar.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Uç seçilince', what: 'Günün zemini dolar. Şerit beklemeden çizilir, parmağın gerisinde kalmaz.', tokens: ['motion.state'] },
      { when: 'Hareket azaltılınca', what: 'Panel ve ay yerinde belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Ad çoğuldur ve günlerin neyi kapsadığını söyler: "Report days".', 'Hazır aralığın adı en çok üç kelimedir ve bugüne göre söylenir.', 'Sonuç cümlesi ne yapılacağını söyler, yalnızca sınırı değil.'],
    examples: [
      { audience: 'adult', good: 'Report days', bad: 'Date range (from - to)' },
      { audience: 'adult', good: 'Pick 31 days or fewer.', bad: 'Range exceeds the maximum.' },
      { audience: 'adult', good: 'Last week', bad: 'Previous 7 calendar days' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'İlk güne, son güne, sonra takvim butonuna gelir.' },
      { keys: 'Enter', does: 'Yazılanı okur. Butonda paneli açar, odak seçili ilk güne geçer.' },
      { keys: 'Alt ve aşağı ok', does: 'Yazarken paneli açar.' },
      { keys: 'Ok tuşları', does: 'Günlerde gezer. Home haftanın başına, End sonuna gider.' },
      { keys: 'Page Up, Page Down', does: 'Bir ay geri ya da ileri gider. Shift ile bir yıl.' },
      { keys: 'Enter ya da Boşluk, takvimde', does: 'İlk günü seçer ve odağı bir gün ilerletir, ikinci basışta aralığı kapatır.' },
      { keys: 'Esc', does: 'Paneli kapatır, odak butona döner.' },
    ],
    says: ['Report days First day, 12/01/2026', 'Tuesday, December 1, 2026 selected', 'Now pick the last day.', '23 days'],
    notes: ['Renk tek başına anlam taşımaz: seçilen uçlar dolu ve kalın yazılıdır, aralığın kaç gün olduğu altta yazar.', 'Native’de seçilen uçların adına "First day" ve "Last day" eklenir.', 'Çocuktan tarih istenmez: çocuk ekranında çizilirse geliştiriciye uyarı yazar.'],
  },
  related: ['DatePicker', 'Calendar', 'FilterBar', 'SegmentedControl'],
} satisfies ComponentDoc;
