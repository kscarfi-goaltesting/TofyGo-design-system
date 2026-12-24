import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir kart olur.',
  when: ['Yetişkin birkaç kaydı aynı sütunlara bakarak karşılaştırır: kelime listeleri, haftalar.', 'Satırlar sıralanır ya da birkaçı birlikte seçilir.'],
  whenNot: [
    { text: 'Tek bir kaydın bilgileri gösterilecekse', use: 'DescriptionList' },
    { text: 'Satırda yalnızca bir ad ve bir ok varsa', use: 'ListItem' },
    { text: 'Çocukların başarısı sıralanacaksa. Hiçbir ekranda sıralama ve kıyas yoktur' },
    { text: 'Çocuk ekranında. Sütunlu bilgi çocuğa göre değildir', use: 'Card' },
  ],
  anatomy: {
    story: 'Selecting',
    width: 360,
    parts: [
      { name: 'Ad', selector: '.tg-table__caption', text: 'Tablonun neyi gösterdiği.' },
      { name: 'Seçilen sayısı', selector: '.tg-table__count', text: 'Seçim varken görünür ve duyurulur.' },
      { name: 'Seçme kutusu', selector: '.tg-table__card .tg-table__select', text: 'Satırın adıyla okunur.' },
      { name: 'Kart', selector: '.tg-table__card', text: 'Dar kapta bir satır. Başlığı `primary` sütunudur.' },
      { name: 'Sütun adı ve değer', selector: '.tg-table__fact', text: 'Geniş kapta aynı veri sütunlarda durur.' },
    ],
  },
  rules: [
    { id: 'numbers-end', wide: true, do: 'Sayılar sütunun sonuna yaslı.', dont: 'Sayılar yazı gibi başa yaslı.', why: 'Basamaklar alt alta gelince büyük sayı bakar bakmaz ayrılır.' },
    { id: 'no-ranking', wide: true, do: 'Tablo konuları gösteriyor.', dont: 'Tablo öğrencileri sıraya diziyor.', why: 'TofyGo hiçbir ekranda çocukları birbiriyle kıyaslamaz.' },
    { id: 'more-than-one', wide: true, do: 'Tek kayıt ad ve değer olarak yazılı.', dont: 'Tek satır için başlıklı tablo kurulmuş.', why: 'Karşılaştırılacak ikinci satır yoksa sütun başlığı yalnızca kalabalıktır.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: '600 px altında her satır bir karttır. Sütun adı değerin yanında yazar.' },
    { topic: 'Sıralama', text: 'Geniş kapta başlığa basılır. Dar kapta sütun listeden, yön yanındaki butondan seçilir. Satırları uygulama sıralar.' },
    { topic: 'Seçme', text: '`selected` verilince kutular gelir. Başka sayfada seçilen satırlar korunur.' },
    { topic: 'Yüklenirken', text: 'Satır yoksa dört yer tutucu durur. Satır varsa yenisi gelene kadar yerinde kalır.' },
    { topic: 'Boşken', text: '`empty` görünür. Verilmezse "No rows yet." yazar.' },
    { topic: 'Uzun metin', text: 'Hücredeki yazı alt satıra iner, kesilmez. Tablo yana kaymaz.' },
  ],
  motion: { moments: [] },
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
    says: ['Word lists, table, 5 rows, 4 columns', 'Sort by Words, button', 'Words, descending order', 'Select Animals, checkbox, checked'],
    notes: [
      'Geniş kapta gerçek `table`, dar kapta liste ve ad değer çiftleri çizilir. İkisi de kendi rolüyle okunur.',
      'Native ekran okuyucusu tablo gezinmesi sunmaz: hücreler sırayla okunur.',
    ],
  },
  related: ['DescriptionList', 'ListItem', 'Pagination', 'EmptyState', 'Checkbox'],
} satisfies ComponentDoc;
