import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.',
  when: ['Her ekranın en üstünde bir kez.', 'Kullanıcı nerede olduğunu ilk bakışta okumalıdır.', 'Bir önceki ekrana dönülebiliyorsa geri butonu da buradadır.'],
  whenNot: [
    { text: 'Sayfanın içindeki bölümün adı için', use: 'Heading' },
    { text: 'Sayfa yolun derininde duruyorsa üstüne eklenir', use: 'Breadcrumbs' },
    { text: 'Soru ekranında. Orada ilerleme çubuğu ve kapatma vardır', use: 'LessonProgress' },
  ],
  anatomy: {
    story: 'WithDescription',
    parts: [
      { name: 'Geri', selector: '.ds-page-header__back .ds-icon-button', text: '`onBack` verilince çıkar.' },
      { name: 'Başlık', selector: '.ds-heading', text: 'Sayfanın tek birinci düzey başlığı.' },
      { name: 'Açıklama', selector: '.ds-page-header__description', text: 'İsteğe bağlı, tek kısa cümle.' },
      { name: 'Yan iş', selector: '.ds-page-header__action .ds-icon-button', text: 'En fazla bir buton.' },
    ],
  },
  rules: [
    { id: 'one-action', audience: 'adult', do: 'Sağda yalnızca yazdırma var.', dont: 'Sağda iki ikon yan yana.', why: 'Yazısız iki ikon arasında duraksanır ve başlığa yer kalmaz. İkinci iş menüye girer.' },
    { id: 'name-the-place', do: 'Başlık yerin adı.', dont: 'Başlık sayfayı anlatan bir cümle.', why: 'Baloo ile yazılan uzun cümle zor okunur. Anlatım gerekiyorsa açıklama satırı vardır.' },
    { id: 'main-button-below', do: 'Ana buton ekranın altında.', dont: 'Ana buton başlığın yanında.', why: 'Telefonu tek elle tutan çocuğun parmağı sağ üst köşeye yetişmez.' },
  ],
  behavior: [
    { topic: 'Uzun başlık', text: 'İki satıra iner, kesilmez. Geri butonu ve yan iş ilk satırın hizasında kalır.' },
    { topic: 'Dar kap', text: 'Yazılı yan iş sığmıyorsa başlığın altına iner, o zaman başlık yapışmaz. İkon butonu yanda kalır.' },
    { topic: 'Büyük yazı', text: 'Başlığın kelimesi bölünmez. Yer kalmazsa web’de ikon butonu alta iner, native’de yazı sığana kadar küçülür.' },
    { topic: 'Yapışan başlık', text: '`sticky` ile sayfa kayarken başlık ve yan iş 64 px’lik şeritte üstte kalır. Seçilen satır sayısı gibi işe bağlı uzun listelerde kullanılır.' },
    { topic: 'Şeritteki bilgi', text: 'Yapışınca açıklama gider, `note` başlığın yanında belirir: “3 children picked”. Yer kalmazsa yazılmaz, aynısı sayfada da durur.' },
    { topic: 'Kısa ekran', text: '600 px’ten kısa ekranda başlık yapışmaz. Telefonda ana iş zaten ekranın dibindeki `ActionBar` içindedir.' },
    { topic: 'Kenar hizası', text: 'Geri oku ve sağdaki ikon sayfanın içeriğiyle aynı dikey çizgidedir. Basılı tonları kenara taşar.' },
    { topic: 'Tofy', text: '`character` ile çocuğun ana sayfasında başlığın yanında durur. Ayağı alttaki ilk kartın kenarına basar, başı ekranın üst boşluğuna uzanır: başlığın boyu değişmez. Büyük yazıda yer başlığındır, Tofy küçülür. Yetişkin ekranında verilmez.' },
    { topic: 'Boylar', text: '`md` çoğu ekran, `lg` yolculuğun büyük anları içindir. İkisi de kap genişledikçe büyür.' },
    { topic: 'Boş hâl', text: 'Geri butonu ve yan iş verilmezse yeri de kalmaz. Başlık her zaman vardır.' },
    { topic: 'Hata hâli', text: 'Yoktur: başlık sonuç söylemez. Sayfanın sorununu altındaki `Banner` ya da `Alert` anlatır.' },
  ],
  motion: { story: 'Sticky', moments: [{ when: 'Başlık yapışınca', what: 'Açıklama solar, `note` aynı anda belirir. Başlık küçülmez, yerinden oynamaz.', tokens: ['motion.fade'] }] },
  writing: {
    rules: ['Yerin ya da kaydın adı: "My passport", "Class 4B".', 'En çok 60 karakter.', 'Sonuna nokta konmaz.'],
    examples: [
      { audience: 'child', good: 'Where next?', bad: 'Please select the city you want to go to' },
      { audience: 'adult', good: 'Bu haftanın raporu', bad: 'Haftalık öğrenci gelişim raporlama ekranı' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Geri butonuna, sonra yan işe geçer.' },
      { keys: 'Enter ya da Boşluk', does: 'Bir önceki ekrana döner.' },
    ],
    says: ['Back, button', 'My passport, heading level 1'],
    notes: ['`backLabel` verilirse nereye dönüldüğü söylenir: "Back to Reports".', '`note` ekran okuyucuya okunmaz: aynı sayı listenin kendi duyurusundadır.', 'Klavyeyle gelinen öğe şeridin altında kalmaz.'],
  },
  related: ['Heading', 'Breadcrumbs', 'NavigationBar', 'IconButton'],
} satisfies ComponentDoc;
