import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Markanın tek renkli büyük yüzeyi: kapakta köşesinden dev pati izi taşar.',
  when: ['Karşılama, kutlama ve gün sonu gibi bir anı tam ekran anlatmak için.', 'Uzun bir ekranda en önemli tek parçayı öne çıkarmak için.', 'Bir şehrin ya da oyunun kendi rengini vermek için.'],
  whenNot: [
    { text: 'İlgili bilgiler bir kutuda toplanacaksa', use: 'Card' },
    { text: 'Bir uyarı verilecekse', use: 'Alert' },
    { text: 'Görev ya da şehir bittiyse', use: 'Celebration' },
  ],
  anatomy: {
    story: 'Cover',
    parts: [
      { name: 'Yüzey', selector: '.ds-surface', text: 'Tek renk. Geçişli renk ve gölge yoktur.' },
      { name: 'Dev iz', selector: '.ds-surface__emblem', text: 'İsteğe bağlıdır ve yalnız kapakta kullanılır. Bir köşeden taşar, yazının altına gelmez.' },
      { name: 'İçerik', selector: '.ds-surface__content', text: 'Yüzeyin temasına kendiliğinden geçer.' },
    ],
  },
  rules: [
    { id: 'one-yellow', do: 'Ekranda tek sarı alan.', dont: 'İki sarı alan üst üste.', why: 'Street Light gece yanan tek lambadır. İkincisi birincisini söndürür.' },
    { id: 'one-print', do: 'Kartlar düz, renkleri yeter.', dont: 'Her kartın köşesinden bir iz taşıyor.', why: 'Tek büyük iz bir imzadır. Çoğalınca desene döner, gözü yorar ve yazıyla yarışır.' },
    { id: 'other-tone', do: 'İçteki kart başka bir tonda.', dont: 'Kart, zeminle aynı tonda.', why: 'Aynı tondaki kart görünmez. Bileşen onu düz içerik gibi çizer, öne çıkan bir şey kalmaz.' },
    { id: 'let-theme-follow', do: 'Koyu yüzeyde butonlar kendiliğinden uyuyor.', dont: 'Yazı ve buton yüzeyin dışında, açık zeminde bırakılmış.', why: 'Yüzey içindekilere kendi modunu verir. Dışarıda kalan parça hangi renkte duracağını bilemez.' },
  ],
  behavior: [
    { topic: 'Dev iz nerede', text: 'Uygulamada yalnızca karşılamanın ilk ekranında durur. Kartta, listede, kutlamada ve yetişkin ekranında verilmez.' },
    { topic: 'Dar kap', text: 'İz kısa kenara göre ölçülür. Dar telefonda da en az iki parmağı görünür.' },
    { topic: 'Şehir penceresi', text: '`city` verilince izin parmaklarından bir günün dört şehri görünür. Verilen şehir kendi saatinin parmağındadır. İz en az 480 pikseldir, bu yüzden yalnızca tam ekranda kullanılır. Dik ekranda alt yarıda kalır, ortadaki içeriğin altına girmez.' },
    { topic: 'Koyu ve açık yüzey', text: '`brand` ve `finale` içindeki her bileşen koyu moda, `accent` içindeki açık moda geçer.' },
    { topic: 'Koyu temada kart', text: '`record`, `notice`, `success` ve `play` kart ışıklı kalır: zemini, yazısı ve butonu açık temanındır. Karartılmış sarı ve yeşil çamura döner.' },
    { topic: 'Koyu temada tam ekran', text: 'Aynı ton `fill` ile bütün ekranı kaplayınca geceye döner. Geniş ve parlak alan gözü yorar.' },
    { topic: 'Koyu temada üstündeki kart', text: 'Renkli yüzeydeki kart bir ton açılır, iz zeminden koyu kalır. Kart hiçbir zeminde kaybolmaz.' },
    { topic: '`brand` üstünde ana buton', text: 'Zeminin tersine, beyaza yakın bir renge geçer. Lila buton mor zeminde kapalı gibi durur, zemine kontrastı 2,11 kalırdı.' },
    { topic: 'İç içe', text: 'En yakın yüzey kazanır. Koyu yüzeyin içindeki açık yüzey yine açıktır.' },
    { topic: 'Aynı tonun içinde', text: 'Kart görünmezdi, yalnızca girintisi kalırdı. Bu yüzden zemini, köşesi, iç boşluğu ve izi çizilmez. Araya Card girerse kart yine çizilir.' },
    { topic: 'Tam ekran', text: '`fill` bulunduğu alanı doldurur. Tam ekranda köşe yuvarlanmaz, kart gibi durunca `rounded` verilir.' },
    { topic: 'Çentik ve alt çizgi', text: 'Tam ekran yüzeyde içerik telefonun güvenli alanında kalır, zemin kenara kadar uzanır. `SafeAreaScreen` içindeyse payı o verir, ikinci kez eklenmez.' },
    { topic: 'Uzun metin', text: 'Yazı izin üstüne gelse de okunur, çünkü iz zeminin yalnızca bir ton farklısıdır. Yüzey içerikle uzar.' },
    { topic: 'Boş hâl', text: 'Yoktur: boş yüzey yalnızca renkli bir alandır. İçinde her zaman bir söz ya da iş durur.' },
    { topic: 'Hata hâli', text: 'Yüzeyin rengi sonuç anlatmaz. İçindeki formun hata cümlesi `welcome`, `brand` ve `accent` üstünde yazının rengine geçer, çünkü kırmızı orada okunmaz. Hatayı ikon ve cümle söyler.' },
    { topic: '`calm` üstünde ikincil buton', text: 'Açık temada beyaz dolguya geçer. Kendi lila dolgusu zeminle aynı renktir ve buton kaybolurdu.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Kısa bir başlık, tek cümle ve tek buton yeter.', 'Yüzey ne kadar büyükse söz o kadar azdır.'],
    examples: [
      { audience: 'child', good: 'That’s all for today!', bad: 'You finished everything, now you should come back tomorrow!' },
      { audience: 'adult', good: 'Rapor hazır', bad: 'Haftalık rapor oluşturma işlemi tamamlanmıştır' },
    ],
  },
  accessibility: { keyboard: [], says: ['Yalnızca içindekiler okunur'], notes: ['Dev iz süstür, okuyucu atlar.', 'On tonun her birinde yazı en az 4,5:1 okunur. Bunu token derlemesi ölçer.'] },
  related: ['Card', 'Celebration', 'DayDone', 'EmptyState'],
} satisfies ComponentDoc;
