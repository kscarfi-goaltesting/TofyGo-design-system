import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.',
  when: ['Beceriler, soru türleri ya da günler gibi birkaç şeyin sayısı karşılaştırılırken.', 'Raporda en çok neye bakılacağı bir bakışta görünsün diye.'],
  whenNot: [
    { text: 'Çocuğun dört becerisi gösteriliyorsa', use: 'SkillProgress' },
    { text: 'Tek bir işin ne kadarı bittiği gösteriliyorsa', use: 'ProgressBar' },
    { text: 'Sekizden çok satır varsa', use: 'Table' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Neyin sayısı', selector: '.ds-report-bars__caption', text: 'Çubukların neyi saydığını söyler. Birim burada yazar.' },
      { name: 'Ad', selector: '.ds-report-bars__label', text: 'Dar kapta çubuğun üstünde, geniş kapta solundadır.' },
      { name: 'Çubuk', selector: '.ds-report-bars__bar', text: 'En uzunu belirgin mor, kalanı daha sakin bir tondadır.' },
      { name: 'Sayı', selector: '.ds-report-bars__value', text: 'Çubuğun ya da son izin yanında yazar. Bu yüzden eksen ve ızgara gerekmez.' },
    ],
  },
  rules: [
    { id: 'no-verdict', do: 'Yalnızca en uzun çubuk koyu.', dont: 'Çubukların arasında "best" ve "worst" yazıyor.', why: 'Koyu çubuk göze nereye bakacağını söyler. Yargı kelimesi sayının kendisini gölgeler.' },
    { id: 'say-what', do: 'Neyin sayıldığı yazıyor.', dont: 'Yalnızca "Results" yazıyor.', why: 'On bir ne kadar iyi? Sayılan şey yazmıyorsa ebeveyn sayıyı not sanır.' },
    { id: 'no-children', do: 'Satırlar soru türleri.', dont: 'Satırlar çocukların adları.', why: 'Çocuk adıyla çizilen çubuk bir sıralamadır. Kimse sınıfın sonuncusu olarak görünmemeli.' },
  ],
  behavior: [
    { topic: 'Ölçek', text: 'En büyük sayı bütün yeri kaplar. `max` verilirse çubuklar ona göre uzar.' },
    { topic: 'Pati izi', text: '`marks="emblem"` her işi bir izle gösterir, sayı son izin hemen yanındadır. Ölçek ondan büyükse ya da sayı kesirliyse satır yine çubukla çizilir.' },
    { topic: 'Eşitlik', text: 'En büyük sayı iki satırda varsa ikisi de koyu olur.' },
    { topic: 'Boş hâl', text: 'Satır yoksa “The bars start after the first lesson.” yazar. Sıfır olan satırda çubuk çizilmez, yalnızca 0 yazar.' },
    { topic: 'Küçük değer', text: 'Sıfırdan büyük en küçük sayının çubuğu 8 px olur. Sıfırla karışmaz.' },
    { topic: 'Sıra', text: 'Satırlar verildiği sırada çizilir. Çoktan aza sıralamak uygulamanın işidir.' },
    { topic: 'Uzun ad', text: 'Alt satıra iner, kesilmez. Çubuklar yine aynı yerden başlar ve aynı ölçekte kalır.' },
    { topic: 'Boylar', text: '`md` kartın içindir. `lg` çubukları ve aralarını büyütür, sayfanın ana raporunda kullanılır.' },
    { topic: 'Dar kap', text: 'Çubuklar kapla kısalır, oranları korunur. Pati izleri birlikte küçülür. Sayı bölünmez.' },
    { topic: 'Geniş kap', text: '480 px’ten sonra ad 200 px’lik sütunda, çubuk hemen yanında durur. Kap genişledikçe yalnızca çubuk uzar.' },
    { topic: 'Hata hâli', text: 'Yoktur: yalnızca okunur. Sayılar gelemezse çubukların yerine `Alert` konur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'İlk açılışta', what: 'Çubuklar 60 ms arayla soldan kayarak bir kez uzar. Azaltılmış harekette yerinde belirir.', tokens: ['motion.progress', 'motion.fade', 'delay.bar'] },
      { when: '`marks="emblem"` ile açılışta', what: 'İzler soldan sağa birer birer basılır.', tokens: ['motion.place', 'motion.fade', 'delay.bar'] },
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
    keyboard: [],
    says: ['Minutes this week, table', 'Reading, 25 min'],
    notes: ['Web\'de gerçek bir tablodur: ekran okuyucu satır satır gezer. Çubuklar ve izler süstür, okunmaz.', 'iOS ve Android\'de her satır tek seferde okunur.', 'Renk tek işaret değildir: çubuğun boyu ve yanındaki sayı aynı şeyi söyler.'],
  },
  related: ['ReportCard', 'SkillProgress', 'ProgressBar', 'DescriptionList'],
} satisfies ComponentDoc;
