import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Başka bir sayfaya ya da belgeye götürür.',
  when: ['Cümlenin içinde adı geçen bir sayfayı açmak için.', 'Yardım ya da gizlilik metni gibi ikinci derece bir sayfaya götürmek için.', 'Yetişkin ekranında uygulamanın dışındaki bir adrese çıkmak için.'],
  whenNot: [
    { text: 'Bir iş yapıyorsa: kaydetmek, göndermek, başlatmak', use: 'Button' },
    { text: 'Satırın tamamı bir sayfaya gidiyorsa', use: 'ListItem' },
    { text: 'Uygulamanın ana sayfaları arasında geçiliyorsa', use: 'NavigationBar' },
  ],
  anatomy: {
    story: 'External',
    parts: [
      { name: 'Yazı', selector: '.ds-link', text: 'Nereye gittiğini söyler. Altı hep çizilidir.' },
      { name: 'Dışarı oku', selector: '.ds-link__icon', text: 'Yalnızca uygulamanın dışına çıkan bağlantıda görünür.' },
    ],
  },
  rules: [
    { id: 'say-where', do: 'Yazı gittiği yerin adı.', dont: 'Yazı yalnızca "click here" diyor.', why: 'Ekran okuyucu bağlantıları ayrı bir liste olarak da okur. O listede üç kez "click here" duyan kişi hiçbirini ayıramaz.' },
    { id: 'place-not-job', do: 'Bağlantı götürüyor, buton iş yapıyor.', dont: 'Kaydetme işi bağlantı olarak duruyor.', why: 'Altı çizili yazı "başka bir yere gidersin" der. Oradan geri dönülür, kaydetmek ise geri dönülecek bir yer değildir.' },
    { id: 'one-in-sentence', do: 'Cümlede tek bağlantı var.', dont: 'Cümlenin yarısı bağlantı.', why: 'Yeni okuyan çocuk kelimeleri tek tek çözer. Her altı çizili kelime onu durdurup seçim yaptırır.' },
    { id: 'inside-only', do: 'Çocuk ekranı uygulamanın içinde kalıyor.', dont: 'Çocuk ekranından bir web sitesine çıkılıyor.', why: 'Dışarıda ne göründüğünü biz denetleyemeyiz. Dış bağlantı ebeveyn kapısının arkasındadır.' },
  ],
  behavior: [
    { topic: 'Cümlenin içinde', text: 'Yazının boyunu ve satır aralığını cümleden alır. Uzun bağlantı alt satıra iner.' },
    { topic: 'Tek başına', text: '`standalone` verilince 48 px dokunma alanı alır. Yazısı çevresiyle aynı hizada kalır.' },
    { topic: 'Uygulamanın dışı', text: '`https:` ya da `mailto:` ile başlayan adres dışarı sayılır, `external` yazılmasa da. Web\'de yeni sekmede, native\'de cihazın tarayıcısında açılır.' },
    { topic: 'Çocuk ekranı', text: 'Dışarı çıkan bağlantı açılmaz, yalnızca yazısı görünür. Geliştirici konsolda bir uyarı görür.' },
    { topic: 'Uygulama içi geçiş', text: 'Web\'de `href` ve `onPress` birlikte verilir: sayfa yenilenmez, Ctrl ile basınca yeni sekme açılır. Native\'de `onPress` yeter.' },
    { topic: 'Ziyaret edilmiş', text: 'Web\'de bir belgeye giden bağlantı, açıldıktan sonra yardımcı yazının rengini alır. Uygulama içi geçişte renk değişmez.' },
    { topic: 'İki platformun farkı', text: 'Alt çizginin kalınlığını native\'de sistem verir. Orada cümlenin dışındaki bağlantıya hep `standalone` yazılır.' },
    { topic: 'Dar kap', text: 'Cümleyle birlikte alt satıra iner. `standalone` bağlantı da kabından taşmaz.' },
    { topic: 'Uzun metin', text: 'İki satıra bölünür, alt çizgi iki satırda da sürer.' },
    { topic: 'Boş hâl', text: 'Yoktur: bağlantının yazısı gideceği yeri söyler. Yazısız bağlantı olmaz.' },
    { topic: 'Silme sayfası', text: '`tone="danger"` silme sayfasına götüren bağlantıdır, başında ikonuyla gelir. Silmenin kendisi orada butonla yapılır. Yalnızca yetişkin ekranında durur.' },
    { topic: 'Hata hâli', text: 'Bağlantı hatayı göstermez. Açılmayan sayfanın nedenini gidilen ekran söyler.' },
  ],
  motion: {
    story: 'Standalone',
    moments: [{ when: 'Tek başına duran bağlantıya basınca', what: 'Yazının arkasında bir ton belirir, bırakınca yavaşça silinir. Yazı yerinden oynamaz.', tokens: ['motion.press-in', 'motion.trace'] }],
  },
  writing: {
    rules: ['Gittiği yerin adını söyler: "My Passport", "Privacy notice".', 'Sayfanın başlığıyla aynı kelimeleri kullanır.', 'Adresin kendisi yazılmaz.', '"Click here", "more" ve "link" tek başına yazılmaz.'],
    examples: [
      { audience: 'child', good: 'See all my stamps', bad: 'Click here!' },
      { audience: 'child', good: 'My Passport', bad: 'More' },
      { audience: 'adult', good: 'Privacy notice', bad: 'Read this link' },
      { audience: 'adult', good: 'Contact us', bad: 'https://example.com/contact' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Bağlantıya gelir.' },
      { keys: 'Enter', does: 'Açar.' },
    ],
    says: ['My Passport, link', 'Privacy notice (opens in a new tab), link'],
    notes: ['Altı çizgi kaldırılmaz: bağlantıyı renkten başka bir şey de göstermeli.', 'Cümlenin içindeki bağlantı 48 px kuralının dışındadır, satır aralığını bozardı. Önemli bir sayfaya giden bağlantı tek başına durur.'],
  },
  related: ['Button', 'ListItem', 'NavigationBar', 'ParentGate'],
} satisfies ComponentDoc;
