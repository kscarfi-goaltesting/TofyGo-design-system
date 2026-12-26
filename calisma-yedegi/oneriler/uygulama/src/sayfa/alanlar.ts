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
  { id: 'renk', grup: 'Görsel dil', ad: 'Renk ritmi', puan: 6.5, hal: 'Akışta lila, beyaz, gece ve krem sırayla geliyor. Ders ekranları hep aynı açık zeminde; koyu temada krem kâğıt kayboluyor.', oneriler: ['sehirler', 'sahne', 'kagit'] },
  { id: 'yazi', grup: 'Görsel dil', ad: 'Yazı ve başlık ölçeği', puan: 6, hal: 'Baloo 2 ile Atkinson birlikte sıcak ve okunur. Telefonda soru ile şık aynı boyda; karşılama başlığı 36 pikselden 64 piksele tek adımda çıkıyor.', oneriler: ['kahraman', 'sahne'] },
  { id: 'bosluk', grup: 'Görsel dil', ad: 'Boşluk ve denge', puan: 6, hal: 'Telefonda ritim tutuyor. Büyük ekranda içerik telefondaki boyunda kalıyor, çevresi boşalıyor.', oneriler: ['kahraman', 'sehirler', 'dinleyen'] },
  { id: 'bicim', grup: 'Görsel dil', ad: 'Biçim dili', puan: 7.5, hal: 'Pati, damga ve oval şehir pencereleri bu ürüne ait, hemen tanınıyor. Gün sonunda aynı pati dokuz kez ve ayrı anlamlarla görünüyor.', oneriler: ['pati'] },
  { id: 'cizim', grup: 'Görsel dil', ad: 'İkon ve çizim', puan: 8.5, hal: 'Sahneler, damgalar ve kelimeler az renkle, aynı elden çıkmış. Dolu ikonlar her boyda okunuyor.', oneriler: [], yeterli: 'Çizim dili tutarlı ve markaya özgü. Yeni bir üslup eklemek onu zayıflatırdı.' },

  { id: 'karsilama', grup: 'Çocuk ekranları', ad: 'Karşılama', puan: 6.5, hal: 'Tofy, tek söz ve tek buton fikri üç saniyede anlatıyor. Tablette Tofy telefondaki boyunda kalıyor; "Open it" deyince pasaport açılmıyor, sayfa kayıyor.', oneriler: ['pasaport', 'kahraman', 'sehirler'] },
  { id: 'soru', grup: 'Çocuk ekranları', ad: 'Soru', puan: 6.5, hal: 'Ses butonu ve şıklar rahat basılıyor. Ekranın alt yarısındaki süs soruyla bir bağ kurmuyor.', oneriler: ['sahne', 'uzun-yol'] },
  { id: 'cevap', grup: 'Çocuk ekranları', ad: 'Cevap', puan: 7.5, hal: 'Renk, ikon, kelime ve Tofy aynı şeyi söylüyor. Koyu temada doğru karo ışıklı kalıyor, an daha da güçleniyor.', oneriler: [], yeterli: 'Anlam tek bir işarete bırakılmıyor, yanlış cevap suçlamıyor. Buradaki en iyi iş dokunmamak.' },
  { id: 'konusma', grup: 'Çocuk ekranları', ad: 'Konuşma', puan: 5.5, hal: 'Kart, kelime ve mikrofon açık. "I’m listening" diyen kimse görünmüyor; masaüstünde kelime ile mikrofon iki uçta duruyor.', oneriler: ['dinleyen', 'hece', 'sokak'] },
  { id: 'gunsonu', grup: 'Çocuk ekranları', ad: 'Gün sonu', puan: 6, hal: 'Krem zemin ve tek cümle sakin. Patide hangi parmağın ne olduğu yazmıyor; büyük ekranda özet süsten küçük kalıyor.', oneriler: ['pati', 'gece', 'ezgi'] },
  { id: 'pasaport', grup: 'Çocuk ekranları', ad: 'Pasaport', puan: 7, hal: 'Eğik ve büyük damgalar gerçek bir sayfaya benziyor. Koyu temada sayfa kâğıt olmaktan çıkıyor, damga kenarsız kalıyor.', oneriler: ['kagit', 'pencere', 'damga'] },
  { id: 'ayarlar', grup: 'Çocuk ekranları', ad: 'Ayarlar', puan: 7, hal: 'Dört kart, kısa sözler ve büyük dokunma alanları düzenli. Silme penceresi sonucu açık söylüyor.', oneriler: ['silme'] },

  { id: 'an-damga', grup: 'Anlar ve hareket', ad: 'Damga ve kutlama', puan: 8.5, hal: 'Boş yer, darbe, halka, sonra Tofy: sıra bir hikâye anlatıyor. Sistemin en akılda kalan anı bu.', oneriler: ['damga'] },
  { id: 'an-basis', grup: 'Anlar ve hareket', ad: 'Basış, seçme ve anahtarlar', puan: 8, hal: 'Her bileşen aynı eli taşıyor: 60 ms’de iner, 180 ms’de yaylanıp döner. İki platformda süre ve eğri aynı.', oneriler: [], yeterli: 'Dokunuşa cevap yaklaşık 25 ms’de geliyor. Daha fazla hareket yalnızca yavaşlatırdı.' },
  { id: 'an-pencere', grup: 'Anlar ve hareket', ad: 'Pencere ve menülerin açılışı', puan: 8, hal: 'Geniş ekranda açan butondan büyüyor, telefonda alttan kalkıyor. Yarıda kapatınca bulunduğu yerden dönüyor.', oneriler: [], yeterli: 'Nereden geldiği her karede belli ve sıçrama yok.' },
  { id: 'an-gecis', grup: 'Anlar ve hareket', ad: 'Ekran geçişi', puan: 7, hal: 'Pati parmağından şehre giriş sistemin en iyi geçişi. Telefonda gün sonu tek karede kesiliyor; yeni şehre giderken ekran boş kalıyor.', oneriler: ['gece', 'yol', 'pasaport'] },
  { id: 'an-ikon', grup: 'Anlar ve hareket', ad: 'İkonların canlanması', puan: 7, hal: 'Ses dalgası sırayla yanıyor, ok kurulup dönüyor, ayraç zıplayıp oturuyor. Her hareket ikonun anlamını söylüyor.', oneriler: [], yeterli: 'On bir ikonun hareketi yeterli; hepsi canlansa hiçbiri fark edilmezdi.' },
  { id: 'an-ses', grup: 'Anlar ve hareket', ad: 'Ses ve titreşim dili', puan: 8, hal: '"Doğru" iki notalı, "henüz değil" tek notalı ve daha kısık. Görüntü ile ses arasındaki fark ölçümde 25 ms’nin altında.', oneriler: ['dalga', 'ezgi'] },

  { id: 'd-bos', grup: 'Durumlar', ad: 'Boş', puan: 8, hal: 'Tofy, tek cümle ve tek buton var. Üç boyda dengeli duruyor.', oneriler: [], yeterli: 'Ne olduğunu ve ne yapılacağını tek bakışta söylüyor.' },
  { id: 'd-yukleniyor', grup: 'Durumlar', ad: 'Yükleniyor', puan: 8, hal: 'İlk saniye boş, sonra valizli Tofy ve sırayla dolan dört parmak geliyor. İçerik gelince yerleşim kaymıyor.', oneriler: [], yeterli: 'Kısa bekleyişte görünmüyor, uzununda oyalıyor. Sayı ya da yüzde istemiyor.' },
  { id: 'd-hata', grup: 'Durumlar', ad: 'Hata', puan: 6.5, hal: 'Sözler sakin, ikon ile kelime birlikte. Açılmayan bir sayfa için hazır ekran yok.', oneriler: ['bank'] },
  { id: 'd-cevrimdisi', grup: 'Durumlar', ad: 'Çevrimdışı', puan: 8, hal: 'Haritasına bakan Tofy ve "Your stamps are still here." çocuğun ilk korkusunu gideriyor.', oneriler: [], yeterli: 'Söz de resim de doğru yerde. İçerik gelince aynı yerde beliriyor.' },
  { id: 'd-acilis', grup: 'Durumlar', ad: 'İlk açılış', puan: 7.5, hal: 'Pati basıyor, büyüyüp zemine dönüyor, harfler tek tek iniyor. Sonra mor ekran tek karede beyaza kesiliyor.', oneriler: ['acilis'] },

  { id: 'y-rapor', grup: 'Yetişkin ekranları', ad: 'Ebeveyn raporu', puan: 6.5, hal: 'Sakin, kıyassız ve okunur. Haftanın asıl haberi gövde yazısı olarak bir başlığın altında kalıyor.', oneriler: ['rapor'] },
  { id: 'y-panel', grup: 'Yetişkin ekranları', ad: 'Öğretmen paneli', puan: 6, hal: 'Seçilen çocuk sayısı butona yansıyor. Çubuklar hangi çocukları saydığını söylemiyor; basınca bir yere götürmüyor.', oneriler: ['cubuk', 'gorev', 'yazdir'] },
  { id: 'y-form', grup: 'Yetişkin ekranları', ad: 'Sınıf formu', puan: 7.5, hal: 'Boş gönderince özet geliyor, satır doğru alana götürüyor. Kayıttan sonra çocukların sınıfa nasıl gireceği yazmıyor.', oneriler: ['katilma'] },
  { id: 'y-tablo', grup: 'Yetişkin ekranları', ad: 'Tablo ve yoğun veri', puan: 6, hal: 'Sıralama, seçim ve telefondaki kart düzeni temiz. 28 satırda başlık ve ana buton ekrandan çıkıyor.', oneriler: ['kalabalik'] },
  { id: 'y-grafik', grup: 'Yetişkin ekranları', ad: 'Grafik', puan: 6.5, hal: 'Tek güçlü çubuk ve yanındaki sayı hemen okunuyor. Grafik basılmıyor ve hiçbir yere götürmüyor.', oneriler: ['cubuk', 'rapor'] },
  { id: 'y-takvim', grup: 'Yetişkin ekranları', ad: 'Takvim ve tarih aralığı', puan: 7.5, hal: 'İlk gün, son gün, gün sayısı ve hazır dönemler tek cümleyle yönleniyor. Bütün tuşlar çalışıyor.', oneriler: [], yeterli: 'Dört dokunuşla iş bitiyor, klavyeyle de baştan sona kullanılıyor.' },
  { id: 'y-silme', grup: 'Yetişkin ekranları', ad: 'Silme ve geri alma', puan: 7.5, hal: 'Ne silineceği başlıkta ve butonda yazıyor, ilk odak zararsız butonda. Kaç damga ve kaç kelime gideceğini söylemiyor.', oneriler: ['silme'] },
  { id: 'y-suzgec', grup: 'Yetişkin ekranları', ad: 'Süzgeç ve komut paleti', puan: 7, hal: 'Seçilen değer hapın içinde yazıyor, sonuç sayısı hemen değişiyor. Palet kısayolla açılıp klavyeyle bitiyor.', oneriler: [], yeterli: 'Bileşenler hazır. Bugünkü ekranlarda süzecek kadar uzun liste yok.' },
  { id: 'y-erisim', grup: 'Yetişkin ekranları', ad: 'Uzun metin, büyük yazı, klavye', puan: 7.5, hal: 'Uzun adlar kesilmeden alt satıra iniyor. %200 yazıda yana kayma yok; odak halkası kalın ve sıra doğru.', oneriler: [], yeterli: 'Kurallar her yerde aynı ve denetimle korunuyor.' },
  { id: 'y-genis', grup: 'Yetişkin ekranları', ad: 'Tablet ve masaüstü düzeni', puan: 6, hal: 'Yan menü ve iki sütun doğru kurulmuş. Tablette ekranlar genişletilmiş telefon gibi duruyor.', oneriler: ['rapor', 'kalabalik', 'yazdir'] },

  { id: 'b-kitap', grup: 'Belge sitesi', ad: 'Kitabın girişi', puan: 8, hal: 'Tofy, dev pati ve üç gerçek ekran ürünü ilk bakışta anlatıyor. Sistemin en güçlü yanı, üç marka, bu sayfada görünmüyor.', oneriler: ['marka'] },
  { id: 'b-storybook', grup: 'Belge sitesi', ad: 'Storybook’un girişi', puan: 6.5, hal: 'Rol sekmeleri ve üç adımlı kurulum işe yarıyor. "Bütün bileşenler" 140 yazı bağlantısından oluşuyor.', oneriler: ['atolye', 'duvar'] },
  { id: 'b-gezinme', grup: 'Belge sitesi', ad: 'Gezinme', puan: 6.5, hal: 'Yapışkan bölüm çubuğu ve pati izli içindekiler nerede olduğunu söylüyor. Kitap ile Storybook ayrı iki yer gibi duruyor.', oneriler: ['atolye'] },
  { id: 'b-bilesen', grup: 'Belge sitesi', ad: 'Bileşen sayfası', puan: 7, hal: 'Parça ve ölçü çizimi, yavaş oynayan hareket, ses, klavye ve iki platformun kodu hep aynı sırada.', oneriler: ['kapak', 'cevaplar'] },
  { id: 'b-dizin', grup: 'Belge sitesi', ad: 'Bileşen dizini', puan: 5.5, hal: 'On üç büyük kartta aynı pati var, altında resimsiz bir tablo geliyor. Adını bilmediğin bileşeni bulmak zor.', oneriler: ['duvar'] },
  { id: 'b-temel', grup: 'Belge sitesi', ad: 'Temel sayfalar', puan: 8, hal: 'Renk, hareket, ses ve koyu mod anlatmak yerine gösteriyor. Kuralın nedeni yanında duruyor.', oneriler: [], yeterli: 'Her sayfanın canlı bir aracı var. Bir araç daha eklemek sayfayı yavaşlatırdı.' },
  { id: 'b-studyo', grup: 'Belge sitesi', ad: 'Ses stüdyosu', puan: 8.5, hal: 'Görüntü, ses ve titreşim aynı cetvelde; aralarındaki fark milisaniye olarak yazıyor. Yavaş da oynuyor.', oneriler: ['dalga'] },
  { id: 'b-arama', grup: 'Belge sitesi', ad: 'Arama', puan: 6.5, hal: 'Hızlı açılıyor, klavyeyle geziliyor; token adını ve renk kodunu da buluyor. Sonuç neye benzediğini göstermiyor.', oneriler: ['arama'] },
  { id: 'b-iz', grup: 'Belge sitesi', ad: 'Token izi ve atomik harita', puan: 6.5, hal: 'Canlı butona dokununca ham değerden bileşene inen yol açılıyor. Harita bağları yazıyla anlatıyor, ekranda göstermiyor.', oneriler: ['rontgen'] },
  { id: 'b-marka', grup: 'Belge sitesi', ad: 'Markalar ve yeni marka kılavuzu', puan: 8.5, hal: 'Aynı ekran üç markada yan yana duruyor ve gerçekten çalışıyor. Yedi adım ve bitti ölçütü tek sayfada.', oneriler: [], yeterli: 'Sistemin gücünü tek bakışta kanıtlıyor.' },
  { id: 'b-telefon', grup: 'Belge sitesi', ad: 'Telefonda okunuş ve ilk yükleniş', puan: 7, hal: 'Hiçbir sayfa yana taşmıyor, kitap çeyrek saniyede açılıyor. Uzun listeler telefonda hâlâ uzun.', oneriler: ['duvar'] },
  { id: 'b-roller', grup: 'Belge sitesi', ad: 'Üç rolün gerçek işi', puan: 6.5, hal: 'Geliştiricinin yolu net ve kod kopyalanıyor. Tasarımcı aradığını gezerek buluyor; hazır Figma dosyası yok.', oneriler: ['duvar', 'rontgen', 'kurulur'] },
];

/** Ödül jürilerinin kendi ölçüleri. `pay` verilirse toplam ağırlıklıdır. */
export interface Olcu {
  ad: string;
  /** Ölçünün kısa açıklaması. */
  olcu: string;
  satirlar: { ad: string; pay?: number; puan: number; neden: string }[];
}
export const olculer: Olcu[] = [];
export const toplam = ({ satirlar }: Olcu) => {
  const paylar = satirlar.reduce((sum, { pay = 1 }) => sum + pay, 0);
  return Math.round((satirlar.reduce((sum, { pay = 1, puan }) => sum + pay * puan, 0) / paylar) * 10) / 10;
};
