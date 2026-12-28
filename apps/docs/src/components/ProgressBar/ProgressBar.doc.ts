import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.',
  when: ['Haftanın kelimesi, dosyanın yüklenmesi gibi sayılabilen bir iş sürerken.', 'Süresi belli olmayan ama birkaç saniyeden uzun süren işte: `value={null}`.'],
  whenNot: [
    { text: 'Görevin içindeki soru sayısı gösterilecekse', use: 'LessonProgress' },
    { text: 'Okuma, dinleme, konuşma ve yazma gösterilecekse', use: 'SkillProgress' },
    { text: 'Bekleme kısaysa', use: 'Spinner' },
    { text: 'Kurulumun adımları gösterilecekse', use: 'Stepper' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Ad', selector: '.ds-progress-bar__label', text: 'Neyin ilerlediğini söyler.' },
      { name: 'Sayı', selector: '.ds-progress-bar__value', text: 'Çubuğun söylediğini yazıyla söyler. Bitince yanına işaret gelir.' },
      { name: 'Çubuk', selector: '.ds-progress-bar__track', text: 'Kalınlığı 8, 12 ya da 20 px.' },
    ],
  },
  rules: [
    { id: 'count', do: 'Çocuk sayabildiği bir şey görüyor.', dont: 'Çocuğa yüzde yazılmış.', why: 'Sekiz yaşında bir çocuk %60’ı bilmez, on kelimenin altısını bilir.' },
    { id: 'one-thing', do: 'Çubuk tek bir işi gösteriyor.', dont: 'Bir çubukta üç ayrı iş var.', why: 'Farklı işler tek sayıda toplanınca sayının ne anlattığı kaybolur.' },
    { id: 'no-debt', do: 'Biten sayı yazıyor.', dont: 'Eksik kalan yazıyor.', why: 'Kalan borcu saymak çocuğu geride hissettirir. Çubuk yapılanı gösterir.' },
  ],
  behavior: [
    { topic: 'Sınır', text: 'Değer `max` sayısını aşarsa çubuk dolu kalır, taşmaz.' },
    { topic: 'Süresi bilinmeyen', text: 'Sayı yerine "In progress" yazar, parça gidip gelir.' },
    { topic: 'Uzun ad', text: 'Alt satıra iner, sayı sağ altta kalır.' },
    { topic: 'Gizli ad', text: '`hideLabel` ile sayı çubuğun yanına geçer, onay işareti çizilmez: dolu çubuk ve sayı yeter. Ekran okuyucu adı yine söyler.' },
    { topic: 'Dar kap', text: 'Çubuk kapla kısalır, sayı bölünmez. Adın ya da çubuğun yanında yer yoksa sayı alta iner.' },
    { topic: 'Boş hâl', text: 'Sıfırda çubuk boş görünür ve sayı yazar. Süresi bilinmeyen işte `value={null}` verilir. `max` henüz gelmediyse çubuk boş durur.' },
    { topic: 'Hata hâli', text: '`status="danger"` ile çubuk geldiği yerde durur ve kırmızıya döner, `message` ne yapılacağını söyler. `message` verilmezse geliştirme modunda uyarır: renk tek başına kalmaz. Yalnızca yetişkin ekranında. Çocuk ekranında çubuk yerinde kalır, nedenini `Alert` söyler.' },
  ],
  motion: {
    story: 'Filling',
    moments: [
      { when: 'Değer artınca', what: 'Çubuk sağa kayar. Kabı kıpırdamaz.', tokens: ['motion.progress'] },
      { when: 'Dolunca', what: 'Sayının yanında yeşil işaret oturur.', tokens: ['motion.check'] },
      { when: 'İş durunca', what: 'Çubuk yerinden oynamaz. Rengi hemen değişir, altına cümlesi gelir.', tokens: [] },
      { when: 'Süre bilinmiyorsa', what: 'Parça gidip gelir. Azaltılmış harekette başta durur.', tokens: ['motion.loading'] },
    ],
  },
  writing: {
    rules: ['Ad işin adıdır, "Progress" değildir.', 'Yüzde yalnızca yetişkin ekranında `valueLabel` ile yazılır.'],
    examples: [
      { audience: 'child', good: 'Words this week', bad: 'Progress: 60%' },
      { audience: 'adult', good: 'Uploading class list', bad: 'Please wait' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Words this week, progress bar, 6 of 10', 'Saving your drawing, progress bar, In progress'],
    notes: ['Dolu ve boş kısım arasında en az 3:1 kontrast vardır.', 'Değer değişince kendiliğinden okunmaz. Bitince haber gerekiyorsa `Toast` kullanılır.'],
  },
  related: ['LessonProgress', 'SkillProgress', 'Spinner', 'Stepper'],
} satisfies ComponentDoc;
