import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.',
  when: ['Beceriler, soru türleri ya da günler gibi birkaç şeyin sayısı karşılaştırılırken.', 'Raporda en çok neye bakılacağı bir bakışta görünsün diye.'],
  whenNot: [
    { text: 'Çocuğun dört becerisi gösteriliyorsa', use: 'SkillProgress' },
    { text: 'Tek bir işin ne kadarı bittiği gösteriliyorsa', use: 'ProgressBar' },
    { text: 'Sekizden çok satır varsa', use: 'Table' },
    { text: 'Satırlar yalnızca bir listeyi açıyorsa, sayıları karşılaştırılmıyorsa', use: 'Accordion' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Neyin sayısı', selector: '.ds-report-bars__caption', text: 'Çubukların neyi saydığını söyler. Birim burada yazar.' },
      { name: 'Ad', selector: '.ds-report-bars__label', text: 'Dar kapta çubuğun üstünde, geniş kapta solundadır.' },
      { name: 'Çubuk', selector: '.ds-report-bars__bar', text: 'En uzunu belirgin mor, kalanı daha sakin bir tondadır.' },
      { name: 'Sayı', selector: '.ds-report-bars__value', text: 'Çubuğun ya da son karenin yanında yazar. Bu yüzden eksen ve ızgara gerekmez.' },
    ],
  },
  rules: [
    { id: 'no-verdict', do: 'Yalnızca en uzun çubuk koyu.', dont: 'Çubukların arasında "best" ve "worst" yazıyor.', why: 'Koyu çubuk göze nereye bakacağını söyler. Yargı kelimesi sayının kendisini gölgeler.' },
    { id: 'say-what', do: 'Neyin sayıldığı yazıyor.', dont: 'Yalnızca "Results" yazıyor.', why: 'On bir ne kadar iyi? Sayılan şey yazmıyorsa ebeveyn sayıyı not sanır.' },
    { id: 'no-children', do: 'Satırlar soru türleri.', dont: 'Satırlar çocukların adları.', why: 'Çocuk adıyla çizilen çubuk bir sıralamadır. Kimse sınıfın sonuncusu olarak görünmemeli.' },
  ],
  behavior: [
    { topic: 'Ölçek', text: 'En büyük sayı bütün yeri kaplar. `max` verilirse çubuklar ona göre uzar.' },
    { topic: 'Sayılan kareler', text: '`marks="count"` her işi küçük bir kareyle gösterir. Boş kareler ölçeği söyler. Beşinciden sonra aralık açılır, göz beşerli sayar.' },
    { topic: 'Ne zaman kare', text: 'On ve altındaki tam sayılarda. Ölçek ondan büyükse ya da sayı kesirliyse satır yine çubukla çizilir.' },
    { topic: 'Amblemli çizim', text: '`marks="emblem"` kare yerine markanın amblemini basar. Amblem imzadır, sayı birimi değildir. Yeni ekranda `count` seçilir.' },
    { topic: 'Basılan satır', text: '`selected` verilince satırın tamamı bir butondur. Seçili satırın zemini ve kalın yazısı onu ayırır, koyu çubuk da ona geçer.' },
    { topic: 'Ayrıntı', text: 'Yandaki kartta duruyorsa biri hep seçilidir. Yanda yer yoksa `detail` ayrıntıyı satırın altında açar, yeniden basınca kapanır.' },
    { topic: 'Eşitlik', text: 'En büyük sayı iki satırda varsa ikisi de koyu olur.' },
    { topic: 'Boş hâl', text: 'Satır yoksa “The bars start after the first lesson.” yazar. Sıfır olan satırda çubuk çizilmez, yalnızca 0 yazar.' },
    { topic: 'Küçük değer', text: 'Sıfırdan büyük en küçük sayının çubuğu 8 px olur. Sıfırla karışmaz.' },
    { topic: 'Sıra', text: 'Satırlar verildiği sırada çizilir. Çoktan aza sıralamak uygulamanın işidir.' },
    { topic: 'Uzun ad', text: 'Alt satıra iner, kesilmez. Çubuklar yine aynı yerden başlar ve aynı ölçekte kalır.' },
    { topic: 'Boylar', text: '`md` kartın içindir. `lg` çubukları ve aralarını büyütür, sayfanın ana raporunda kullanılır.' },
    { topic: 'Dar kap', text: 'Çubuklar kapla kısalır, oranları korunur. Kareler birlikte küçülür. Sayı bölünmez.' },
    { topic: 'Geniş kap', text: '480 px’ten sonra ad 200 px’lik sütunda, çubuk hemen yanında durur. Kap genişledikçe yalnızca çubuk uzar.' },
    { topic: 'Hata hâli', text: 'Yoktur. Sayılar gelemezse çubukların yerine `Alert` konur.' },
  ],
  retired: { marks: { emblem: 'count' } },
  motion: {
    story: 'Default',
    moments: [
      { when: 'İlk açılışta', what: 'Çubuklar 60 ms arayla soldan kayarak bir kez uzar. Azaltılmış harekette yerinde belirir.', tokens: ['motion.progress', 'motion.fade', 'delay.bar'] },
      { when: '`marks` ile açılışta', what: 'Kareler ya da amblemler soldan sağa birer birer gelir.', tokens: ['motion.place', 'motion.fade', 'delay.bar'] },
      { when: 'Satır açılınca', what: 'Ayrıntı yerinde belirir, yükseklik canlanmaz. Üstünde kapanan satır basılanı yerinden oynatmaz.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Başlık sayılan şeyi ve kimin olduğunu söyler.', 'Sayı kısa yazılır: "25 min". Kayıp ve yüzde düşüşü yazılmaz.'],
    examples: [
      { audience: 'adult', good: 'Minutes this week, Deniz', bad: 'Performance' },
      { audience: 'adult', good: 'Question types to look at again, Class 4B', bad: 'Weakest areas' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Basılan satırlar arasında gezer. Basılmayan çubuklarda durmaz.' },
      { keys: 'Enter ya da Boşluk', does: 'Satırı seçer ya da ayrıntısını açar.' },
    ],
    says: ['Minutes this week, table', 'Reading, 25 min', 'Words in context, 5, toggle button, pressed', 'Main idea, 3, button, collapsed'],
    notes: [
      'Yalnızca okunan çubuklar web\'de gerçek bir tablodur: ekran okuyucu satır satır gezer. Çubuklar ve kareler süstür, okunmaz.',
      'Basılan satırlar bir listedir. Her biri adını ve sayısını birlikte söyler.',
      'iOS ve Android\'de her satır tek seferde okunur.',
      'Renk tek işaret değildir: çubuğun boyu ve yanındaki sayı aynı şeyi söyler. Seçili satır zemini ve kalın yazısıyla da ayrılır.',
    ],
  },
  related: ['ReportCard', 'SkillProgress', 'ProgressBar', 'DescriptionList'],
} satisfies ComponentDoc;
