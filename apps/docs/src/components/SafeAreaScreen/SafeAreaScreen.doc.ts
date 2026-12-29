import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.',
  when: ['Her ekranın en dışında bir kez. Aynı kod telefonda ve web’de çalışır.', 'Zemin çentiğin altına kadar uzanmalı, içerik uzanmamalıdır.', 'Altta sabit bir menü ya da ana buton duracaktır.'],
  whenNot: [
    { text: 'Ekranın içindeki renkli bölüm için', use: 'Surface' },
    { text: 'Tek bir kart için', use: 'Card' },
    { text: 'Listenin yanında ayrıntı duran ekran için', use: 'SplitView' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'İçerik', selector: '.ds-page-header', text: 'Çentiğin altından başlar, kenardan 24 piksel içeridedir.' },
      { name: 'Alt parça', selector: '.ds-navigation-bar', text: '`footer` ile verilir, ekranın kenarına kadar uzanır.' },
    ],
  },
  rules: [
    { id: 'one-screen', do: 'Ekranda tek dış kap var.', dont: 'Kabın içinde ikinci bir kap.', why: 'İkinci kap kenar boşluğunu bir daha bırakır ve içerik daralır.' },
    { id: 'color-to-the-edge', do: 'Renk ekranın kenarına kadar uzanıyor.', dont: 'Renk ekranın içinde bir kutu.', why: 'Markanın yüzeyi tek renk ve büyüktür. Kutuya girince sıradan bir kart olur.' },
    { id: 'one-emblem', do: 'Kapak ekranında tek büyük pati izi.', dont: 'Ekranda ve içindeki kartta iki iz.', why: 'İz kapağın imzasıdır. İkincisi onu bastırır ve içerikten dikkat çalar.' },
  ],
  behavior: [
    { topic: 'Güvenli alan', text: 'Çentik, alt çubuk ve yatay telefonun yan payı bırakılır. `edges` ile kenar seçilir.' },
    { topic: 'Saat ve pil', text: 'Telefonda rengi altındaki zemine uyar: açık zeminde koyu, koyu ve mor zeminde beyaz. Ayrıca bir ayar gerekmez.' },
    { topic: 'Pay bir kez bırakılır', text: 'İçerideki bileşenler bırakılmış payı sıfır görür. Bırakılmayan kenarı kendileri öğrenir.' },
    { topic: 'Şehir penceresi', text: '`emblem` ile birlikte `city` verilince dev izin parmaklarından şehirler görünür. İçeriğin yarım bıraktığı ekrana dersin şehrini getirir.' },
    { topic: 'Tepedeki haber', text: '`banner` alanına bir `Banner` verilir. Saatin altından başlar, iki kenara kadar uzanır ve sayfayla birlikte kayar.' },
    { topic: 'Alt parça', text: '`footer` ekranın kenarına kadar uzanır ve güvenli payını kendi bırakır. `NavigationBar` bunu yapar.' },
    { topic: 'İki alt çubuk', text: 'Ana buton menünün üstünde duracaksa `footer` içine önce `ActionBar`, sonra `NavigationBar` yazılır. Alt alta durur, içerik kayarken yerlerinde kalırlar.' },
    { topic: 'Kaydırma', text: 'Telefonda `scroll` verilince içerik kayar, alt parça yerinde durur. Web’de sayfa zaten kayar.' },
    { topic: 'Alttan çubuk gelince', text: 'Telefonda içerik kısalır. Basılan şık dışarıda kalacaksa ekran onu çubuğun üstüne kaydırır.' },
    { topic: 'Geniş ekran', text: 'İçerik 680 pikselde durur ve ortalanır. Tablolu yetişkin ekranına `width="wide"` verilir, sınır 1280 olur. Alttaki çubuğun içi de içerikle aynı iki kenarda durur.' },
    { topic: 'Tablet', text: 'Eni ve boyu 600 pikseli geçen ekranda kenar boşluğu 32 piksel olur. Alttaki çubuğun içi de aynı kenarda başlar.' },
    { topic: 'Dar kap', text: 'Telefonda kenar boşluğu 24 pikseldir, içerik ekranı doldurur. Yatayda çentiğin payı da bırakılır.' },
    { topic: 'Uzun metin', text: 'İçerik uzayınca ekran kayar, alt parça yerinde kalır.' },
    { topic: 'Boş hâl', text: 'Zemin ekranı doldurur, içerik az olsa da altta başka renk görünmez. Boş ekranı `EmptyState` anlatır.' },
    { topic: 'Hata hâli', text: 'Kendi hata hâli yoktur. Ekranın bütünü gelemediyse yerine `OfflineState` geçer (`full`). Alt menü kalacaksa içine konur. Yalnızca bir bölümü gelemediyse o bölümün yerine `md` konur.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Bu bileşenin kendi yazısı yoktur.', 'Ekranın adı içindeki `PageHeader` ile verilir.'],
    examples: [
      { audience: 'child', good: 'My passport', bad: 'Passport screen' },
      { audience: 'adult', good: 'Class 4B', bad: 'Class details screen' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['My passport, heading'],
    notes: ['Dev pati izi süstür, okunmaz.', 'İçerik önce, alt parça sonra okunur.', 'Web’de içerik sayfanın `main` bölgesidir: okuyucu menüyü atlayıp oraya gider. Sayfanın kendi `main`i varsa ikincisi açılmaz.', 'React Native uygulamasının kökünde `SafeAreaProvider` olmalıdır. Yoksa pay sıfır sayılır.', 'Web’de pay için sayfanın `viewport` ayarına `viewport-fit=cover` yazılır.'],
  },
  related: ['Surface', 'PageHeader', 'NavigationBar', 'KeyboardAwareForm'],
} satisfies ComponentDoc;
