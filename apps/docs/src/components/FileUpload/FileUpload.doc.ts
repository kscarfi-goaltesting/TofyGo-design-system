import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yetişkinin dosya verdiği alan: seçer ya da bırakır, her dosya bir satır olur.',
  when: ['Öğretmen kelime listesi ya da sınıf listesi yükler.', 'Dosyanın türü ve boyu baştan bellidir.'],
  whenNot: [
    { text: 'Çocuk ekranında. Çocuktan dosya ve fotoğraf istenmez' },
    { text: 'Çocuğun resmi gösterilecekse. Fotoğraf yerine hayvanlı avatar vardır', use: 'Avatar' },
    { text: 'Birkaç satır yazı yetiyorsa', use: 'Textarea' },
  ],
  anatomy: {
    story: 'WithFiles',
    parts: [
      { name: 'Ad', selector: '.ds-field__label', text: 'Hangi dosyanın istendiğini söyler.' },
      { name: 'Dosya yeri', selector: '.ds-file-upload__zone', text: 'Bütün alan basılır ve dosya bırakılır. Kesik çizgi doldurulacak yer demektir.' },
      { name: 'Sınırlar', selector: '.ds-file-upload__limits', text: 'Alınan türler ve en büyük boy.' },
      { name: 'Dosya satırı', selector: '.ds-file-upload__row', text: 'Ad, boy ve durum.' },
      { name: 'İlerleme', selector: '.ds-file-upload__row .ds-progress-bar', text: 'Yükleme sürerken çubuk ve giden boy.' },
      { name: 'Kaldır', selector: '.ds-file-upload__row .ds-icon-button', text: 'Sorusuz kaldırır. Yarıda kalanda yanında yeniden dene durur.' },
    ],
  },
  rules: [
    { id: 'say-limits', do: 'Tür ve en büyük boy alanda yazıyor.', dont: 'Alan neyi aldığını söylemiyor.', why: 'Sınırı seçtikten sonra öğrenen kişi dosyayı iki kez hazırlar.' },
    { id: 'say-next', do: 'Satır ne yapılacağını söylüyor.', dont: 'Satırda hata kodu var.', why: 'Kod kimseye bir sonraki adımı göstermez.' },
    { id: 'say-what', do: 'Ad dosyanın ne olduğunu, açıklama içini söylüyor.', dont: 'Ad yalnızca "Upload".', why: 'Ekran okuyucu yalnızca alanın adını okuduğunda da ne isteneceği bellidir.' },
  ],
  behavior: [
    { topic: 'Seçme', text: 'Bütün alan basılır. Web’de tarayıcının, native’de `openPicker` ile verilen seçici açılır.' },
    { topic: 'Bırakma', text: 'Web’de dosya alana sürüklenebilir. Aynı iş butonla da yapılır.' },
    { topic: 'Hata hâli', text: 'Uymayan dosya uygulamaya gitmez, nedeni alanın altında yazar. Yarıda kalan yükleme satırında kalır ve yeniden denenir.' },
    { topic: 'Tek dosya', text: '`multiple` yoksa dosya gelince yer kapanır, kaldırılınca geri gelir.' },
    { topic: 'Salt okunur', text: 'Dosyalar okunur. Yer kapanır, kaldırma butonu yoktur.' },
    { topic: 'Çocuk ekranı', text: 'Durmaz. Çocuk ekranında çizilirse geliştiriciyi uyarır.' },
    { topic: 'Yükleme', text: 'Yüklemeyi uygulama yapar. Durumu `useFileUpload` tutar ve `files` ile gelir.' },
    { topic: 'Duyuru', text: 'Başlayan, biten ve yarıda kalan her dosya ekran okuyucuya söylenir.' },
    { topic: 'Dar kap', text: 'Alan kabını doldurur. Dosya satırında durum adın altında durur. Ada yer kalmazsa butonlar da alta iner.' },
    { topic: 'Uzun metin', text: 'Uzun dosya adı alt satıra iner, uzantısı kesilmez.' },
    { topic: 'Boş hâl', text: 'Dosya yokken yalnızca seçme alanı durur. Kabul edilen türler ve boy içinde yazar.' },
  ],
  motion: {
    story: 'Uploading',
    moments: [
      { when: 'Dosya alanın üstüne gelince', what: 'Yüzey tek renk olur ve "Drop to add" yazar.', tokens: ['motion.state'] },
      { when: 'Dosya eklenince', what: 'Satır alttan yerine oturur, altındakiler yer açar.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Dosya kaldırılınca', what: 'Satır yerini hemen boşaltır ve aşağı doğru solar.', tokens: ['motion.close'] },
      { when: 'Satırlar yer değiştirince', what: 'Kalanlar eski yerinden yenisine kayar.', tokens: ['motion.slide'] },
      { when: 'Yükleme ilerleyince', what: 'Çubuk uzar, geri gitmez.', tokens: ['motion.progress'] },
    ],
  },
  writing: {
    rules: ['Ad, dosyanın ne olduğunu söyler.', 'Yarıda kalan satır ne yapılacağını söyler.', 'Hata kodu yazılmaz.'],
    examples: [
      { audience: 'adult', good: 'Word list', bad: 'Upload' },
      { audience: 'adult', good: 'This file is over 10 MB. Pick a smaller one.', bad: 'Upload error 413.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Alana, sonra her satırın butonlarına gelir.' },
      { keys: 'Enter ya da Boşluk', does: 'Dosya seçiciyi açar.' },
    ],
    says: ['Word list, One word in each row. CSV, Up to 10 MB', 'words.csv is uploaded.', 'Remove words.csv, button'],
    notes: ['Sürükleme tek yol değildir: klavye ve dokunma aynı işi yapar.', 'Satır kaldırılınca odak sıradaki satıra, satır kalmadıysa alana geçer.'],
  },
  related: ['ProgressBar', 'TextField', 'Textarea', 'Alert'],
} satisfies ComponentDoc;
