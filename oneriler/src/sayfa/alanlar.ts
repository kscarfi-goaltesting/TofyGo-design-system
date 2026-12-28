/** Jürinin gezdiği alanlar. `oneriler` o alana cevap veren önerilerin kimlikleridir; öneri yoksa `yeterli` nedenini söyler. */
export interface Alan {
  id: string;
  grup: string;
  ad: string;
  puan: number;
  hal: string;
  oneriler: string[];
  yeterli?: string;
}

export const alanlar: Alan[] = [
  { id: 'renk', grup: 'Görsel dil', ad: 'Renk ritmi', puan: 6.5, hal: 'Lila, krem, gece ve menekşe ekranları birbirinden hemen ayrılıyor. Koyu temada pasaportun krem kâğıdı mora dönüyor, ders ekranları hep aynı açık zeminde kalıyor.', oneriler: ['sehirler', 'sahne', 'kagit'] },
  { id: 'yazi', grup: 'Görsel dil', ad: 'Yazı ve başlık ölçeği', puan: 6, hal: 'Telefonda soru da şık da 20 piksel; soru ancak tablette 28 piksele çıkıyor. Karşılama başlığı tablette 36, masaüstünde birden 64 piksel.', oneriler: ['kahraman', 'sahne'] },
  { id: 'bosluk', grup: 'Görsel dil', ad: 'Boşluk ve denge', puan: 5.5, hal: 'Telefonda ritim tutuyor. Tablette Tofy telefondaki 326 piksellik eninde kalıyor, masaüstünde 272 piksele iniyor; ekran büyürken çizim küçülüyor.', oneriler: ['kahraman', 'sehirler', 'dinleyen'] },
  { id: 'bicim', grup: 'Görsel dil', ad: 'Biçim dili', puan: 7.5, hal: 'Pati, damga ve oval şehir pencereleri bu ürüne ait, küçükken de tanınıyor. Gün sonunda aynı pati dokuz kez ve üç ayrı anlamla görünüyor.', oneriler: ['pati'] },
  { id: 'cizim', grup: 'Görsel dil', ad: 'İkon ve çizim', puan: 8.5, hal: 'Kelime, şehir ve damga çizimleri az renkle aynı elden çıkmış, krem kenarları iki temada da okunuyor. Dolu ikonlar küçükken de açık.', oneriler: [], yeterli: 'Çizim dili tutarlı ve markaya özgü. Yeni bir üslup eklemek onu zayıflatırdı.' },

  { id: 'karsilama', grup: 'Çocuk ekranları', ad: 'Karşılama', puan: 6.5, hal: 'Tofy, tek söz ve tek buton fikri üç saniyede anlatıyor. "Open it" deyince pasaport açılmıyor, şehir seçimi yandan kayarak geliyor.', oneriler: ['pasaport', 'kahraman', 'sehirler'] },
  { id: 'soru', grup: 'Çocuk ekranları', ad: 'Soru', puan: 6.5, hal: 'Ses butonu 80, şıklar 64 piksel; ikisi de rahat basılıyor. Alttaki dört şehir penceresi renkli ve büyük, ama soruyla bağı yok.', oneriler: ['sahne', 'uzun-yol'] },
  { id: 'cevap', grup: 'Çocuk ekranları', ad: 'Cevap', puan: 7.5, hal: 'Renk, ikon, kelime ve Tofy aynı şeyi söylüyor. Yanlış cevap sarı bir "Not yet" ve tek bir "Listen" butonuyla geliyor.', oneriler: [], yeterli: 'Anlam tek bir işarete bırakılmıyor, yanlış cevap suçlamıyor. Buradaki en iyi iş dokunmamak.' },
  { id: 'konusma', grup: 'Çocuk ekranları', ad: 'Konuşma', puan: 5.5, hal: '"Your turn. I’m listening." yazıyor ama dinleyen kimse görünmüyor, yalnızca butonda noktalar oynuyor. Masaüstünde kelime solda, mikrofon ekranın öbür yarısında.', oneriler: ['dinleyen', 'hece', 'sokak'] },
  { id: 'gunsonu', grup: 'Çocuk ekranları', ad: 'Gün sonu', puan: 6, hal: 'Krem zemin ve "You listened, and you spoke." sakin bir kapanış. Patide parmakların adı yok; masaüstünde pati 280 pikselden 160 piksele iniyor.', oneriler: ['pati', 'gece', 'ezgi'] },
  { id: 'pasaport', grup: 'Çocuk ekranları', ad: 'Pasaport', puan: 7.5, hal: 'Eğik ve büyük damgalar gerçek bir sayfaya benziyor, yeni damga sarı halkasıyla seçiliyor. Koyu temada krem kâğıt kayboluyor.', oneriler: ['kagit', 'pencere', 'damga'] },
  { id: 'ayarlar', grup: 'Çocuk ekranları', ad: 'Ayarlar', puan: 7, hal: 'Dört kart ve kısa sözler düzenli, her ses "Try" ile açmadan denenebiliyor. Silme penceresi neyin gideceğini söylüyor, sayısını söylemiyor.', oneriler: ['silme'] },

  { id: 'an-damga', grup: 'Anlar ve hareket', ad: 'Damga ve kutlama', puan: 8.5, hal: 'Boş yer, inen damga, halka, zıplayan Tofy, sonra söz: sıra bir hikâye anlatıyor. Sistemin en akılda kalan anı bu.', oneriler: ['damga'] },
  { id: 'an-basis', grup: 'Anlar ve hareket', ad: 'Basış, seçme ve anahtarlar', puan: 8, hal: 'Buton, şık, anahtar ve onay kutusu aynı eli taşıyor: yaklaşık 60 ms’de iki piksel iner, 180 ms’de döner. Yaylanma 0,1 piksel, göz seçmiyor.', oneriler: [], yeterli: 'Dokunuşa cevap yaklaşık 25 ms’de geliyor. Daha fazla hareket yalnızca yavaşlatırdı.' },
  { id: 'an-pencere', grup: 'Anlar ve hareket', ad: 'Pencere ve menülerin açılışı', puan: 8, hal: 'Menü telefonda alttan kalkıyor, geniş ekranda butonun yanında açılıyor. Yarıda kapatınca pencere bulunduğu yerden geri iniyor.', oneriler: [], yeterli: 'Menü butonunun yanında, pencere ortada açılıyor. İkisinde de sıçrama yok.' },
  { id: 'an-gecis', grup: 'Anlar ve hareket', ad: 'Ekran geçişi', puan: 7, hal: 'Pati parmağından şehre dalış en iyi geçiş, ama "Open Tokyo" butonu onu atlıyor. Telefonda yeni şehre giderken Tofy 2,4 saniye boş lila ekranda yürüyor.', oneriler: ['gece', 'yol', 'pasaport'] },
  { id: 'an-ikon', grup: 'Anlar ve hareket', ad: 'İkonların canlanması', puan: 7.5, hal: 'Hoparlörün iki dalgası sırayla yanıyor, menü oku kareler içinde dönüyor. On bir hareketin her biri ikonun anlamından geliyor.', oneriler: [], yeterli: 'On bir ikonun hareketi yeterli; hepsi canlansa hiçbiri fark edilmezdi.' },
  { id: 'an-ses', grup: 'Anlar ve hareket', ad: 'Ses ve titreşim dili', puan: 8, hal: '"Doğru" iki vuruşlu, "henüz değil" tek vuruşlu ve 6 LUFS daha kısık. Karşılaştırılabilen bütün anlarda görüntü, ses ve titreşim farkı en çok 22 ms.', oneriler: ['dalga', 'ezgi'] },

  { id: 'd-bos', grup: 'Durumlar', ad: 'Boş', puan: 8, hal: 'Oturan Tofy, "No stamps yet. Where first?" ve tek buton var. Eksik olanı değil, yapılacak ilk işi söylüyor.', oneriler: [], yeterli: 'Ne olduğunu ve ne yapılacağını tek bakışta söylüyor.' },
  { id: 'd-yukleniyor', grup: 'Durumlar', ad: 'Yükleniyor', puan: 8, hal: 'İlk saniye boş, sonra valizini toplayan Tofy ve sırayla dolan dört parmak geliyor. Uzarsa geri dönüş butonu beliriyor.', oneriler: [], yeterli: 'Kısa bekleyişte görünmüyor, uzununda oyalıyor. Sayı ya da yüzde istemiyor.' },
  { id: 'd-hata', grup: 'Durumlar', ad: 'Hata', puan: 6.5, hal: 'Formda "2 things to fix" özeti sakin, ikon ile kelime birlikte ve satırlar basılıyor. Açılmayan bir sayfa için kendi çizimi olan ekran yok.', oneriler: ['bank'] },
  { id: 'd-cevrimdisi', grup: 'Durumlar', ad: 'Çevrimdışı', puan: 8, hal: 'Haritasına bakan Tofy ve "Your stamps are still here." çocuğun ilk korkusunu gideriyor. Oyun ekranında aynı iş küçük bir ikona kalıyor.', oneriler: [], yeterli: 'Söz de resim de doğru yerde. İçerik gelince aynı yerde beliriyor.' },
  { id: 'd-acilis', grup: 'Durumlar', ad: 'İlk açılış', puan: 7.5, hal: 'Pati basıyor, büyüyüp zemine dönüyor, harfler tek tek iniyor. Ardından mor ekran tek karede açık zemine kesiliyor.', oneriler: ['acilis'] },

  { id: 'y-rapor', grup: 'Yetişkin ekranları', ad: 'Ebeveyn raporu', puan: 6.5, hal: 'Sakin ve kıyassız: dört beceri pati ve sayıyla okunuyor, görevler yeni kelimeleriyle açılıyor. Haftanın asıl haberi başlığın altında gövde yazısı boyunda kalıyor.', oneriler: ['rapor'] },
  { id: 'y-panel', grup: 'Yetişkin ekranları', ad: 'Öğretmen paneli', puan: 6.5, hal: 'İki çocuk seçince buton "Give a task to 2 children" oluyor. Rapordaki çubuklar 5, 4, 3 diyor ama hangi çocuklar olduğunu göstermiyor.', oneriler: ['cubuk', 'gorev', 'yazdir'] },
  { id: 'y-form', grup: 'Yetişkin ekranları', ad: 'Sınıf formu', puan: 7.5, hal: 'Boş gönderince "2 things to fix" özeti geliyor, her satır kendi alanına götürüyor. Kayıttan sonra yalnızca "Saved." yazıyor, çocukların nasıl katılacağı görünmüyor.', oneriler: ['katilma'] },
  { id: 'y-tablo', grup: 'Yetişkin ekranları', ad: 'Tablo ve yoğun veri', puan: 6.5, hal: 'Sıralama, seçim ve telefondaki kart düzeni temiz; sınıf sayfası 17 çocuğu üç sayfaya bölüyor. 28 satırlık tabloda başlık ve ana buton ekrandan çıkıyor.', oneriler: ['kalabalik'] },
  { id: 'y-grafik', grup: 'Yetişkin ekranları', ad: 'Grafik', puan: 6.5, hal: 'En uzun çubuk koyu, sayısı yanında: ilk bakışta okunuyor. Çubuklara basılmıyor, arkasındaki çocuklar ya da sorular açılmıyor.', oneriler: ['cubuk', 'rapor'] },
  { id: 'y-takvim', grup: 'Yetişkin ekranları', ad: 'Takvim ve tarih aralığı', puan: 7.5, hal: 'Dört hazır dönem, boyanan aralık ve "23 days" yazısı aynı panelde duruyor. Telefonda tek ay, masaüstünde iki ay görünüyor.', oneriler: [], yeterli: 'Dört dokunuşla iş bitiyor, klavyeyle de baştan sona kullanılıyor.' },
  { id: 'y-silme', grup: 'Yetişkin ekranları', ad: 'Silme ve geri alma', puan: 7.5, hal: 'Ne silineceği başlıkta ve kırmızı butonda yazıyor, geri dönüş butonu hemen altında. Kaç damga ve kaç kelime gideceğini ekran söylemiyor.', oneriler: ['silme'] },
  { id: 'y-suzgec', grup: 'Yetişkin ekranları', ad: 'Süzgeç ve arama', puan: 7, hal: 'Seçilen değer hapın içinde yazıyor, sonuç sayısı 5’ten 2’ye hemen iniyor. Sınıf sayfasında süzgeç yukarı açılıp başlığı ve aramayı örtüyor.', oneriler: [], yeterli: 'Süzmek iki dokunuş sürüyor ve sonuç sayısı anında değişiyor. Panel yalnızca altında yer kalmayınca yukarı açılıyor.' },
  { id: 'y-erisim', grup: 'Yetişkin ekranları', ad: 'Uzun metin, büyük yazı, klavye', puan: 7.5, hal: '%200 yazıda dört yetişkin ekranında yana kayma yok, butonlar iki satıra iniyor. Odak halkası kalın ve koyu, sıra ekrandaki sırayla aynı.', oneriler: [], yeterli: 'Kurallar her yerde aynı ve denetimle korunuyor.' },
  { id: 'y-genis', grup: 'Yetişkin ekranları', ad: 'Tablet ve masaüstü düzeni', puan: 6.5, hal: 'Masaüstünde yan menü, sınıf sayfasında liste ile ayrıntı yan yana duruyor. Tablette panel tablosu ile butonun arasında yaklaşık 430 piksel boşluk kalıyor.', oneriler: ['rapor', 'kalabalik', 'yazdir'] },

  { id: 'b-kitap', grup: 'Belge sitesi', ad: 'Kitabın girişi', puan: 8, hal: 'Tofy, dev pati ve üç canlı ekran ürünü ilk bakışta anlatıyor. Aynı kodla çalışan üç marka bu sayfada hiç görünmüyor.', oneriler: ['marka'] },
  { id: 'b-storybook', grup: 'Belge sitesi', ad: 'Storybook’un girişi', puan: 7, hal: 'Üç rol kartı, üç adımlı kurulum ve çalışan soru ekranı hızlı başlatıyor. "Bütün bileşenler" 140 yazı bağlantısı, hiçbirinin resmi yok.', oneriler: ['atolye', 'duvar'] },
  { id: 'b-gezinme', grup: 'Belge sitesi', ad: 'Gezinme', puan: 7, hal: 'Bölüm çubuğu, içindekiler ve iki yönlü "Kitapta aç" ile "Storybook’ta" bağlantıları yolu gösteriyor. İki yerin menüsü ve araması yine ayrı.', oneriler: ['atolye'] },
  { id: 'b-bilesen', grup: 'Belge sitesi', ad: 'Bileşen sayfası', puan: 8, hal: 'Parça çizimi, dokunulan ölçüler, yavaş oynayan hareket, ses ve iki platformun kodu on iki bölümde hep aynı sırada. Button sayfası telefonda 16 ekran.', oneriler: ['cevaplar', 'rontgen'] },
  { id: 'b-dizin', grup: 'Belge sitesi', ad: 'Bileşen dizini', puan: 5.5, hal: 'On üç renkli kartta aynı pati var, bileşenin kendisi görünmüyor. Altındaki 140 satırlık tabloda da resim ya da süzgeç yok.', oneriler: ['duvar'] },
  { id: 'b-temel', grup: 'Belge sitesi', ad: 'Temel sayfalar', puan: 8, hal: 'Renk, hareket ve ses sayfaları anlatmak yerine gösteriyor; her kuralın nedeni yanında yazıyor. Renk sayfası telefonda 18 ekran sürüyor.', oneriler: [], yeterli: 'Renk, hareket, ses, token, harita ve marka sayfalarında canlı araç var. Bir araç daha eklemek sayfaları uzatırdı.' },
  { id: 'b-studyo', grup: 'Belge sitesi', ad: 'Ses stüdyosu', puan: 8.5, hal: 'Görüntü, ses ve titreşim aynı cetvelde: doğru cevapta aralarındaki fark 16 ms, sınır 25 ms. Yavaş oynatma vuruşun yerini gösteriyor.', oneriler: ['dalga'] },
  { id: 'b-arama', grup: 'Belge sitesi', ad: 'Arama', puan: 7, hal: 'Kitap da Storybook da "takvim" yazınca Calendar ile DatePicker’ı getiriyor. Kitapta her sonucun resmi aynı pati.', oneriler: ['arama'] },
  { id: 'b-iz', grup: 'Belge sitesi', ad: 'Token izi ve atomik harita', puan: 8, hal: 'Harita seçilen parçanın bağlarını çizgiyle gösteriyor: FeedbackBar değişirse 4 ekran etkileniyor. Token izi de ham değerden bileşene inen yolu açıyor.', oneriler: ['rontgen'] },
  { id: 'b-marka', grup: 'Belge sitesi', ad: 'Markalar ve yeni marka kılavuzu', puan: 8.5, hal: 'Aynı ekran üç markada yan yana ve canlı; renk, köşe, yazı ve maskot birlikte değişiyor. Kılavuz yedi adım ve bitti ölçütüyle tek sayfa.', oneriler: [], yeterli: 'Sistemin gücünü tek bakışta kanıtlıyor.' },
  { id: 'b-telefon', grup: 'Belge sitesi', ad: 'Telefonda okunuş ve ilk yükleniş', puan: 6.5, hal: 'Kitap hiçbir boyda yana taşmıyor, başlığı yavaş bağlantıda bir saniyede geliyor. Bileşen dizini telefonda 32 ekran; Storybook 2,4 MB indiriyor.', oneriler: ['duvar'] },
  { id: 'b-roller', grup: 'Belge sitesi', ad: 'Dört rolün gerçek işi', puan: 7, hal: 'Kapakta dört rolün her birine üç sayfalık yol var, geliştirici kodu kopyalayıp ilerliyor. Tasarımcı için indirilecek Figma dosyası görünmüyor.', oneriler: ['duvar', 'rontgen', 'kurulur'] },
];

/** Ödül jürilerinin kendi ölçüleri. `pay` verilirse toplam ağırlıklıdır. */
export interface Olcu {
  ad: string;
  /** Ölçünün kısa açıklaması. */
  olcu: string;
  /** Kartın başındaki ekran görüntüsü, `public/goruntu/` içinden. */
  goruntu: string;
  satirlar: { ad: string; pay?: number; puan: number; neden: string }[];
}
export const olculer: Olcu[] = [
  {
    ad: 'Belge sitesi',
    olcu: 'Awwwards ölçüleri: tasarım, kullanılabilirlik, yaratıcılık, içerik.',
    goruntu: 'olcu-belge.webp',
    satirlar: [
      { ad: 'Tasarım', pay: 40, puan: 8, neden: 'Dev pati, tek renkli yüzeyler ve gerçek ekranlar sayfaları hemen tanıtıyor. Bileşen dizini ve arama aynı pati resmine dönüyor.' },
      { ad: 'Kullanılabilirlik', pay: 30, puan: 7, neden: 'Bölüm çubuğu, kopyalanan kod ve iki yerdeki arama iyi çalışıyor. Telefonda bileşen dizini 32 ekran sürüyor.' },
      { ad: 'Yaratıcılık', pay: 20, puan: 8, neden: 'Ses stüdyosu, çizgili harita ve üç markada aynı canlı ekran akılda kalıyor. Hiçbiri kitabın kapağında görünmüyor.' },
      { ad: 'İçerik', pay: 10, puan: 8.5, neden: 'Bileşen sayfalarında kural, nedeni, ölçü, klavye, ekran okuyucu ve iki platformun kodu tam. Tasarımcıya hazır Figma dosyası yok.' },
    ],
  },
  {
    ad: 'Arayüz deneyimi',
    olcu: 'Red Dot ölçüleri: fikir, biçim, etki.',
    goruntu: 'olcu-arayuz.webp',
    satirlar: [
      { ad: 'Fikir', puan: 8, neden: 'Pati izi beceriyi, şehri, damgayı ve beklemeyi tek fikirle anlatıyor. Çocuk pasaportunu dolduruyor, puan kovalamıyor.' },
      { ad: 'Biçim', puan: 7, neden: 'Çizim, renk ve damga ödül seviyesinde. Tofy telefonda 326, masaüstünde 272 piksel; büyük ekranlar boş kalıyor.' },
      { ad: 'Etki', puan: 6.5, neden: 'Damga anı akılda kalıyor. Konuşma ekranında dinleyen kimse yok, "Open it" deyince pasaport açılmıyor.' },
    ],
  },
  {
    ad: 'Ses tasarımı',
    olcu: 'Red Dot ölçüleri. Sesleri dinleyemedim; kurallarına, dalgalarına ve vuruşlarına baktım.',
    goruntu: 'olcu-ses.webp',
    satirlar: [
      { ad: 'Fikir', puan: 8, neden: 'Tahta, kâğıt, mürekkep ve ıslık dört ayrı anlam taşıyor. İngilizce kelime çalarken efekt susuyor.' },
      { ad: 'Biçim', puan: 7.5, neden: '"Doğru" 0 ve 116 ms’de iki vuruş, "henüz değil" tek vuruş. Tınının kalitesi hakkında bir şey söyleyemem.' },
      { ad: 'Etki', puan: 7, neden: 'Görüntü, ses ve titreşim arasında en çok 22 ms fark var. Ses kapalı başladığı için çoğu çocuk duymayabilir.' },
    ],
  },
];
export const toplam = ({ satirlar }: Olcu) => {
  const paylar = satirlar.reduce((sum, { pay = 1 }) => sum + pay, 0);
  return Math.round((satirlar.reduce((sum, { pay = 1, puan }) => sum + pay * puan, 0) / paylar) * 10) / 10;
};
