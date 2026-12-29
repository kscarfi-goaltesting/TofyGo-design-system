import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir karta ya da sıkı bir satıra döner.',
  when: ['Yetişkin birkaç kaydı aynı sütunlara bakarak karşılaştırır: kelime listeleri, haftalar.', 'Satırlar sıralanır ya da birkaçı birlikte seçilir.'],
  whenNot: [
    { text: 'Tek bir kaydın bilgileri gösterilecekse', use: 'DescriptionList' },
    { text: 'Satırda yalnızca bir ad ve bir ok varsa', use: 'ListItem' },
    { text: 'Çocukların başarısı sıralanacaksa. Hiçbir ekranda sıralama ve kıyas yoktur' },
    { text: 'Çocuk ekranında. Sütunlu bilgi çocuğa göre değildir', use: 'Card' },
  ],
  anatomy: {
    story: 'Selecting',
    width: 680,
    parts: [
      { name: 'Ad', selector: '.ds-table__caption', text: 'Tablonun neyi gösterdiği.' },
      { name: 'Seçilen sayısı', selector: '.ds-table__count', text: 'Seçim varken görünür ve duyurulur.' },
      { name: 'Sütun başlığı', selector: '.ds-table__header:not([aria-sort])', text: 'Değerlerin ne olduğu. Sayı sütununda değer gibi sona yaslanır.' },
      { name: 'Sıralama', selector: '.ds-table__header[data-align="end"] .ds-table__sort', text: 'Basınca satırlar o sütuna göre dizilir. Sıralı sütunun oku mordur.' },
      { name: 'Seçme kutusu', selector: '.ds-table__row .ds-table__select', text: 'Satırın adıyla okunur.' },
      { name: 'Satır', selector: '.ds-table__row[data-selected]', text: 'Bir kayıt. Adı kalın yazılan `primary` sütunudur. Seçilince zemini mora döner.' },
    ],
  },
  rules: [
    { id: 'numbers-end', wide: 'end', do: 'Sayılar sütunun sonuna yaslı.', dont: 'Sayılar yazı gibi başa yaslı.', why: 'Basamaklar alt alta gelince büyük sayı bakar bakmaz ayrılır.' },
    { id: 'no-ranking', wide: true, do: 'Tablo konuları gösteriyor.', dont: 'Tablo öğrencileri sıraya diziyor.', why: 'TofyGo hiçbir ekranda çocukları birbiriyle kıyaslamaz.' },
    { id: 'more-than-one', wide: true, do: 'Tek kayıt ad ve değer olarak yazılı.', dont: 'Tek satır için başlıklı tablo kurulmuş.', why: 'Karşılaştırılacak ikinci satır yoksa sütun başlığı yalnızca kalabalıktır.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: '600 px altında her satır bir karttır. Başlığı `primary` sütunudur, öbür sütunların adı değerin yanında yazar. Seçme ve sıralama kartların üstünde tek satırdır.' },
    { topic: 'Sıkı satır', text: '`narrow="rows"` kalabalık liste içindir. Dar kapta ad üstte, bilgiler altında tek satırdadır ve satır 72 px kalır. Satırın her yeri seçer.' },
    { topic: 'Yapışan başlık', text: '`stickyHeader` ile sayfa kayarken sütun adları üstte kalır. `PageHeader sticky` varsa onun hemen altına yapışır, tablo bitince birlikte gider.' },
    { topic: 'Kısa ekran', text: '600 px’ten kısa ekranda hiçbir şey yapışmaz: yan yatmış telefonda satırlara yer kalmalıdır.' },
    { topic: 'Durum', text: 'Sütunun `mark` işlevi değerin yanına kısa bir etiket koyar: “On its way”. Sıkı satırda etiket adın yanında durur, satır uzamaz.' },
    { topic: 'Boş bilgi', text: '`none` boş hücrede yazacak kelimedir: “None”. Sıkı satırda boş bilgi hiç yazılmaz ve okunmaz.' },
    { topic: 'Sütunların eni', text: '`primary` sütunu iki, öbürleri birer pay alır. Başka bir oran için sütuna `share` verin. En, içerikten gelmediği için satırlar yüklenince başlıklar kaymaz.' },
    { topic: 'Boylar', text: 'Satır 40, 48 ya da 56 px’tir. İçine konan bir Badge satırı uzatmaz.' },
    { topic: 'Sıralama', text: 'Geniş kapta başlığa basılır. Dar kapta sütun listeden, yön yanındaki butondan seçilir. Büyük yazıda bu ikisi alt satıra iner. Sıralanan tek sütun varsa yerlerinde başlığın kendi butonu durur. Satırları uygulama sıralar.' },
    { topic: 'Seçme', text: '`selected` verilince kutular gelir. Hepsini seçen kutu, satırların kutularıyla aynı sütunda en üsttedir. Başka sayfada seçilen satırlar korunur.' },
    { topic: 'Yüklenirken', text: 'Satır yoksa dört yer tutucu durur, gelecek satır ya da kartla aynı boyda. Satır varsa yenisi gelene kadar yerinde kalır.' },
    { topic: 'Boş hâl', text: 'Kayıt yoksa `empty` görünür. Verilmezse “No rows yet.” yazar.' },
    { topic: 'Uzun metin', text: 'Hücredeki yazı alt satıra iner, kesilmez. Tablo yana kaymaz. Sıkı satır da uzun bilgide uzar.' },
    { topic: 'Hata hâli', text: 'Tablonun hata hâli yoktur. Kayıtlar gelemezse tablonun yerine `Alert` ve yeniden deneme butonu konur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Sıralama değişince', what: 'Yeri değişen satır yeni yerinde belirir, öbürleri durur. Satırlar birbirinin üstünden geçmez.', tokens: ['motion.fade'] },
      { when: 'Satır eklenince', what: 'Yeni satır yerinde belirir, öbürleri kayarak ona yer açar.', tokens: ['motion.fade', 'motion.slide'] },
      { when: 'Satırın durumu gelince', what: 'Etiket değerin yanında yerine oturur. Satır uzamaz, öbürleri kıpırdamaz.', tokens: ['motion.fade', 'motion.place'] },
      { when: 'Yükleme bitince', what: 'Yer tutucu, gelen satırların üstünden solar.', tokens: ['motion.close'] },
    ],
  },
  writing: {
    rules: ['Sütun adı bir ya da iki kelimedir.', 'Tablonun adı satırların ne olduğunu söyler.', 'Boş hâl ne yapılacağını söyler.'],
    examples: [
      { audience: 'adult', good: 'Word lists', bad: 'Data table' },
      { audience: 'adult', good: 'No word lists yet.', bad: 'No data found.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sıralama butonları ve seçme kutuları arasında gezer.' },
      { keys: 'Enter ya da Boşluk', does: 'Sütunu sıralar. Yeniden basınca ters çevirir.' },
      { keys: 'Boşluk', does: 'Satırı seçer ya da bırakır.' },
    ],
    says: ['Word lists, table, 5 rows, 4 columns', 'Sort by Words, button', 'Words, descending order', 'Select Animals, checkbox, checked', 'Select Ada, On its way, Last task: The blue boat, checkbox'],
    notes: [
      'Geniş kapta gerçek `table`, dar kapta liste ve ad değer çiftleri çizilir. İkisi de kendi rolüyle okunur.',
      'Dar kapta “Sort by” ve “Select all rows” yazmaz, ama ekran okuyucu ikisini de söyler.',
      'Klavyeyle gelinen satır yapışan başlığın altında kalmaz, sayfa onu açığa çıkarır.',
      'Native ekran okuyucusu tablo gezinmesi sunmaz: hücreler sırayla okunur.',
    ],
  },
  related: ['DescriptionList', 'ListItem', 'Pagination', 'EmptyState', 'Checkbox'],
} satisfies ComponentDoc;
