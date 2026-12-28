// Kurulan önerilerin sözleri. Elle düzeltilir, sırası etkisine göredir.
import type { Oneri } from './veri.ts';

/** Etkisi büyükten küçüğe. Numara sıradan gelir; büyük fikirler ilk üçü alır. */
export const sirali: Omit<Oneri, 'no'>[] = [
  {
    id: 'sahne',
    ad: 'Sesin bir sahibi olsun',
    ozet: 'Soru ekranında konuşan kişi, bulunduğu yer ve ses düğmesi aynı kartta görünür.',
    sorun: "Soru bir konuşmayı soruyor ama konuşan kişi ekranda yok. Soru yazısı şıklarla aynı boyda, 20 px. Telefonda y 424'ten aşağısı yalnız süs; ses çalarken tek değişen, düğmenin halkası.",
    goruntu: 'sahne-bugun.webp',
    oneri: "Şehir pencerelerinin yerine 342×192 px'lik bir sahne kartı gelir; konuşan komşu kartın sağında durur. Ses çalarken komşu 1,12 katına büyür ve yanında bir ses dalgası belirir. Soru telefonda 28 px, tablette ve masaüstünde 36 px yazılır; masaüstünde şıkların hemen üstünde durur.",
    neden: 'Çocuk sesin bir kişiden ve bir yerden geldiğini görür. Telefonda şıklar 162 px aşağı, başparmağa yakın iner. Komşu cevabı göstermez, yalnız konuşur.',
    bedel: "Orta iş: yeni bir sahne kartı ve her konuşmaya bir sahne ile komşu adı. Çizimler sıkıştırılmış 72 KB'tan 47 KB'a iner; her ek şehir sahnesi 39 ile 48 KB ekler. Telefonda dört şıkta kart 137 px'e alçalır, yazı yüzde 200 olunca gizlenir; tablette (820 px) ve masaüstünde (1280 px) kalır.",
    klon: 'Kart ve hareketi çekirdekte, sahne ile komşu çizimi marka paketindedir. İki deneme markasının sahnesi var, komşusu yok: orada kart yalnız yeri ve ses dalgasını gösterir. Sahnesi de olmayan marka bugünkü düzende kalır.',
    yer: 'ikisi',
    etki: 'yüksek',
    kes: {
      masaustu: 6
    },
    oynar: true
  },
  {
    id: 'dinleyen',
    ad: 'Dinleyen Tofy',
    ozet: 'Çocuk mikrofona basınca Tofy yanında belirir, patisini kulağına götürür ve onu dinler.',
    sorun: "Ekranda “I’m listening” yazıyor ama dinleyen görünmüyor. Çocuk 120 px'lik mor bir düğmeye konuşuyor. Tofy ancak kelime doğru söylenince, alttaki çubukta geliyor.",
    goruntu: 'dinleyen-bugun.webp',
    oneri: "Kayıt başlayınca Tofy mikrofonun solunda belirir ve hazır dinleme hareketini yapar. Telefonda 87×122 px, tablette ve masaüstünde 130×182 px boyundadır; mikrofon yerinden oynamaz. Cevap duyulunca 100 ms'de söner, ardından çubuktaki Tofy gelir.",
    neden: 'Çocuk bir düğmeye değil, onu dinleyen bir arkadaşa konuşur. Tofy cevabı göstermez, yalnız dinler. Azaltılmış harekette aynı yerde kıpırdamadan durur.',
    bedel: "Küçük iş: tek ekran, mikrofonun yanı. Hareketin verisi sıkıştırılmış 13 KB; bugün doğru cevapta inen 72 KB'lık oynatıcı da mikrofona basınca iner. Marka kuralı Tofy'yi cevaptan önce sorunun yanında istemez; önce kurala “konuşurken dinler” satırı eklenir, sonra öneri uygulanır.",
    klon: "Tofy'nin yeri çekirdekte, hareketi marka paketindedir. Karakteri olmayan markada mikrofon bugünkü gibi tek başına durur. Kendi dinleme klibi olmayan marka seçtiği başka klibi oynatır; deneme markasında bu nefes alma klibidir.",
    yer: 'çekirdek',
    etki: 'yüksek',
    kes: {
      telefon: 6,
      tablet: 20,
      masaustu: 20
    },
    oynar: true
  },
  {
    id: 'gece',
    ad: 'Gece patiden iner',
    ozet: '“Finish the day”e basınca arkadaki dev pati kararır, büyür ve ekranı kaplar; veda onun altından çıkar.',
    sorun: '“Finish the day” denince krem ekran ile gece ekranı 280 ms yan yana kayıyor. Günle gece arasında keskin bir dikey çizgi geçiyor. İki ekranın da köşesinde dev pati var, ama biri öbürüne dönüşmüyor. Vedanın kendi geçişi yok, herhangi bir sayfa değişimi gibi görünüyor.',
    goruntu: 'gece-bugun.webp',
    oneri: "Günün dev patisi 100 ms'de gece rengine döner, 360 ms'de yaklaşık dokuz katına büyür ve ekranı kaplar. Veda ekranı 276 ms sonra belirmeye başlar; hareket toplam 426 ms sürer. Azaltılmış harekette yalnızca 150 ms'lik belirme kalır.",
    neden: 'Çocuğun günü kendi iziyle kapanır ve bu iz ekranda zaten duruyor. Perde eski yazıyı örter, iki sayfanın cümleleri hiç yan yana durmaz.',
    bedel: "163 satır kod, 56 satır stil; gün sonu ekranında 17 satır değişir. Hareket 280 yerine 426 ms sürer, ekran bütçesine yazılı istisna gerekir. Ana iş parçacığı 127 yerine 135 ms çalışır; kalabalık makinede 700 ms'de 38 yerine 35 kare çizildi.",
    klon: "Perde çekirdekte yaşar; biçimi markanın ambleminden, rengi gece zemininden alır. Taç yapraklı deneme amblemi de altı ekran boyunu örttü. Kendi amblemi olmayan markada yalnızca 150 ms'lik belirme kalır (denendi).",
    yer: 'çekirdek',
    etki: 'yüksek',
    oynar: true,
    duran: true
  },
  {
    id: 'pasaport',
    ad: 'Pasaport gerçekten açılsın',
    ozet: "“Open it”e basınca Tofy'nin elindeki pasaport kalkar, büyür ve açılır; altından “Where first?” çıkar.",
    sorun: "Tofy “I have a passport for you” diyor, buton “Open it” diyor, ama pasaport açılmıyor. Sayfa 280 ms'de yana kayıyor. Gelen zemin #F7F5FF; pasaport sayfasının kremi (#FFF4E0) değil.",
    goruntu: 'pasaport-bugun.webp',
    oneri: 'Pasaport Tofy’nin elinden 120 ms’de kalkar, sonra 480 ms’de ekranı kaplayacak kadar büyür. Büyürken sol kenarından açılır; hareketin tamamı 660 ms sürer. Altından “Where first?” sayfası çıkar; açık temada zemini krem olur. Azaltılmış harekette yalnızca 150 ms’lik belirme kalır.',
    neden: 'Çocuk butonun sözünü ekranda görür: “Open it” yazar, pasaport açılır. Ürünün ana nesnesini ilk dakikada kendi eliyle açmış olur.',
    bedel: "Yeni kapak parçası 158 satır kod ve 109 satır stil. Hareket 280 ms yerine 660 ms sürer, ekran bütçesine yazılı istisna gerekir. Kâğıt sesi hem burada hem son adımdaki pasaport sayfasında duyulur; 1280 px'te kapak enine uzar.",
    klon: "Kapak çekirdekte yaşar; rengi ve amblemi marka paketinden gelir, pasaportun pozdaki yeri de pakete yazılır. Maskotu olmayan markada yalnızca 150 ms'lik belirme kalır (denendi). Maskotu pasaport tutmayan markada da aynısı olmalı; bu ayrım burada kurulmadı.",
    yer: 'ikisi',
    etki: 'yüksek',
    oynar: true,
    duran: true
  },
  {
    id: 'kahraman',
    ad: 'Tofy ekranla birlikte büyüsün',
    ozet: 'Karşılamada Tofy tabletin enine göre büyür, başlık da büyük basamağına daha erken geçer.',
    sorun: "Tofy 390 px'lik telefonda da 820 px'lik tablette de 326×384 px. 1280 px'te 272×320'ye iniyor. Tablette yazı ile Tofy arasında 570 px boş kalıyor; bu, ekran boyunun yüzde 48'i.",
    goruntu: 'kahraman-bugun.webp',
    oneri: "Tofy tablette kabın yüzde 80'i olur: 820 px'te 656×772 px, ayakları butonun 24 px üstünde. 1280 px'te 517×608 px olur ve kendi yarısının ortasında durur. Başlık 600 px'ten sonra 36 yerine 64 px olur.",
    neden: "İlk karşılaşmada çocuk boş alana değil, Tofy'nin yüzüne bakar. 744, 768, 820 ve 834 px'lik dikey tabletlerin hepsi bu kazancı alır; telefon değişmez.",
    bedel: "Yeni çizim yok, 27 satır stil yeter. Başlık basamağı 600 ile 839 px arasında “Today in Tokyo” ekranını da 64 px'e çıkarır. O ekrana da bakıldı: 600 ve 820 px'te tek satır, taşma yok.",
    klon: 'Ölçüler çekirdekteki sahne boyudur, her marka aynısını alır. Maskotu olmayan markada yalnızca başlık büyür (denendi).',
    yer: 'çekirdek',
    etki: 'yüksek',
    boy: 'tablet'
  },
  {
    id: 'sehirler',
    ad: 'Şehirler kendi sahnesiyle karşılasın',
    ozet: '“Where first?” ekranında küçük damgalar yerine dört şehrin büyük sahnesi durur.',
    sorun: "Dört beyaz kartta 96 px'lik damgalar duruyor; çocuk ödülü kazanmadan görüyor. Kartların altı telefonda yüzde 43, tablette yüzde 75 boş.",
    goruntu: 'sehirler-bugun.webp',
    oneri: 'Damgaların yerine şehirlerin hazır sahneleri gelir: telefonda alt alta 342×172 px, tablette ikişer ikişer 370×514 px. Şehrin adı sağ altta beyaz etikette durur. Damga ilk kez “Press” adımında görünür.',
    neden: 'Çocuk rozet değil, gideceği yeri seçer; her şehrin kendi saati ve rengi var. Damga, çocuk onu basana kadar sürpriz kalır.',
    bedel: 'Dört sahne sıkıştırılmış 179 KB iner; bugünkü dört damga 3 KB. Sahneler Tofy ekrandayken önceden yüklenir. Dört kat yavaşlatılmış işlemcide dördünün çizimi telefonda toplam 567 ms, tablette 1.072 ms sürdü.',
    klon: 'Düzen ortak ekranda, sahneler marka paketinde durur; iki deneme markasında da bu dört sahne var. Kısa kutudaki kesit için pakete şehir başına bir sayı eklenir. Sahnesi olmayan marka bugünkü damgalı kartta kalmalı; o yol burada kurulmadı.',
    yer: 'ikisi',
    etki: 'yüksek',
    boy: 'tablet'
  },
  {
    id: 'pati',
    ad: 'Patinin içi konuşsun',
    ozet: 'Gün sonundaki patinin parmaklarında beceri ikonları, tabanında o günün üç kelimesi durur.',
    sorun: "Patinin içi boş: parmakların hangi beceri olduğu ve günün kelimeleri görünmüyor. Cümle iki iş sayıyor, ama üç parmak dolu. Pati tablette telefondaki gibi 280 px kalıyor, masaüstünde 160×128 px'e iniyor.",
    goruntu: 'pati-bugun.webp',
    oneri: 'Dört parmağa ikon, tabana üç kelime çizimi gelir: telefonda 28 ve 52 px, genişte 56 ve 104 px. Pati geniş ekranda 560 px olur; masaüstünde sağ yarıya geçer, oradaki şehir pencereleri kalkar. Açılışta yalnızca bugünün parmakları sırayla dolar.',
    neden: 'Çocuk gününü okumadan görür, evde gösterecek bir resmi olur. Bugünün iki parmağı gözünün önünde dolar, önceki günün parmağı baştan dolu durur; sayı karışıklığı kalkar.',
    bedel: '93 satır kod, 103 satır stil; gün sonu ekranında 29 satır değişir. Üç kelime çizimi sıkıştırılmış toplam 4,1 KB iner. Masaüstünde şehir pencereleri bu ekrandan gider.',
    klon: 'İkonlar çekirdekten, kelime çizimleri marka paketinden gelir; üç markanın üçünde de var. Tabanı olmayan amblemde kelimeler altına dizilir (denendi). Kelime çizimi olmayan markada yalnızca ikonlar kalmalı; bu yol denenmedi.',
    yer: 'ikisi',
    etki: 'yüksek',
    oynar: true
  },
  {
    id: 'yol',
    ad: 'Yolun iki ucu görünür',
    ozet: 'Tofy yeni şehre yürürken solda çıktığı şehrin damgası, sağda gideceği şehrin boş yeri durur.',
    sorun: 'Telefonda “Go to Tokyo” denince Tofy 2,4 saniye boş lila ekranda yürüyor. Ekranda tek kelime yok: nereden çıktığı ve nereye gittiği görünmüyor.',
    goruntu: 'yol-bugun.webp',
    oneri: "Solda New York'un basılı damgası, sağda Tokyo'nun kesik çizgili boş yeri durur; ikisi de 160 px. Adları altlarında 28 px yazar. 100 ms sonra 150 ms'de belirir ve kıpırdamazlar; yürüyüşün süresi değişmez.",
    neden: 'Çocuk yürüyüşün nereden nereye olduğunu görür, yeni şehrin adını okur. Boş bekleme, gidilecek yeri tanıtan bir ana döner.',
    bedel: "`ScreenTransition`e isteğe bağlı iki şehir prop'u gerekir, iki platformda. 36 satır kod, 46 satır stil; yeni çizim yok. Hız ölçüm payı içinde aynı: 2,6 saniyede 412 yerine 420 ms iş, 145 yerine 143 kare.",
    klon: 'Çekirdekte yaşar; damga çizimi ve boş yerin izi marka paketinden gelir. Maskotu olmayan markada yürüyüş yoktur: uçlar çıkmaz, sayfa bugünkü gibi kayar (denendi). 600 px ve üstünde hiçbir şey değişmez.',
    yer: 'çekirdek',
    etki: 'yüksek',
    oynar: true,
    duran: true
  },
  {
    id: 'duvar',
    ad: 'Görerek bul',
    ozet: 'Bileşen dizini yazı tablosu yerine önizleme duvarı olur; üstünde arama ile çocuk ve yetişkin süzgeci durur.',
    sorun: "140 bileşenin dizini bugün resimsiz bir yazı tablosu, süzgeci de yok. Adını bilmeyen kişi aradığını görünüşünden bulamıyor. Sayfa 1280'de 13.070, 390'da 27.064 px uzun; 1280'de sağdaki 264 px boş duruyor.",
    goruntu: 'duvar-bugun.webp',
    oneri: "Tablo yerine önizlemeli kartlar gelir: 1280 ve 820'de dört, 390'da iki sütun. Arama, kitle süzgeci (Hepsi, Çocuk, Yetişkin) ve “Liste” butonu üstte yapışır; telefonda yalnızca süzgeç ve “Liste” yapışır. Bugünkü tablo “Liste” görünüşünde aynen kalır.",
    neden: "Adı bilmeyen tasarımcı ve geliştirici bileşeni biçiminden tanır. Sayfa 1280'de yüzde 18, 820'de yüzde 24, 390'da yüzde 42 kısalır.",
    bedel: "1280'de ilk ekranda 29 görsel, 178 KB iner; sona kadar kaydıran 1.143 KB indirir, bugün hiç görsel inmiyor. Kesim yerleri 12 KB'lık bir tabloda durur; yeni bileşen yeni satır ister, kapağı değişen bileşenin kesimi yeniden ölçülür. Dialog ve Sheet gibi kapalı duran parçaların görseli elle seçildi, FeedbackBar'ınki yeniden çekildi.",
    klon: 'Duvar çekirdekteki kitap şablonunda yaşar; görseller markanın kendi hikâyelerinden çekilir. Kesim yerleri TofyGo görsellerinde ölçüldü, başka markada yeniden ölçülmeli. Görseli olmayan bileşenin kartında markanın amblemi durur; markada bulunmayan bileşenin kartı çıkmaz.',
    yer: 'çekirdek',
    etki: 'yüksek',
    kitle: 'adult',
    boy: 'masaustu'
  },
  {
    id: 'kalabalik',
    ad: 'Kalabalık sınıfta buton kaybolmaz',
    ozet: '28 çocukluk listede görev butonu, seçim sayısı ve sütun adları kaydırırken üstte kalır, telefonda satırlar sıkışır.',
    sorun: 'Masaüstünde 28 çocukla aşağı inince "Give a task" butonu, sütun adları ve seçim sayısı ekrandan çıkar. Klavyeyle butona dönünce sayfa en başa atlar, kalınan yer kaybolur. Telefonda bir çocuk 143 piksel tutar, ilk ekranda yalnızca iki çocuk tam görünür.',
    goruntu: 'kalabalik-bugun.webp',
    oneri: 'Masaüstünde üste 64 piksellik şerit yapışır: sınıf adı, "3 children picked" ve buton. Onun altına 56 piksellik sütun başlığı yapışır. Telefonda kartların yerini 72 piksellik satırlar alır; ad üstte, son görev ve kelimeler altta yazar.',
    neden: "Öğretmen listenin neresinde olursa olsun kaç çocuk seçtiğini görür ve görevi oradan verir. Telefonda ilk ekranda iki yerine altı çocuk tam görünür. Telefonda sayfa 4664'ten 2446 piksele iner.",
    bedel: "Table bileşenine yapışan başlık ve sıkı dar hâl eklenir, React Native'de ayrıca yapılır, web'deki yeni kod 2,7 KB tutar. Şerit ve başlık masaüstünde tam görünen satırı 14'ten 12'ye indirir. 600 pikselden kısa pencerede şerit yapışmaz, sayfa bugünkü gibi kayar.",
    klon: "Değişiklik çekirdekteki Table'da yaşar, marka paketine dosya eklenmez. Kerte ve Pırpır ile denendi, renk ve köşe kendiliğinden geldi.",
    yer: 'çekirdek',
    etki: 'yüksek',
    kitle: 'adult',
    boy: 'masaustu',
    oynar: true
  },
  {
    id: 'cubuk',
    ad: 'Çubuğa bas, adları gör',
    ozet: 'Rapordaki çubuğa basınca o soruyu yeniden dinleyen ya da okuyan çocukların adları yanında açılır.',
    sorun: 'En uzun çubuk "5" der ama hangi beş çocuk olduğunu söylemez, çubuğa basılmaz da. Yanındaki yeşil kartın altında 544 piksel boş kalır. 1280×800 ekranda sayfa 841 piksel tutar, kaydırma çıkar.',
    goruntu: 'cubuk-bugun.webp',
    oneri: 'Beş çubuğun her biri basılır, seçili olan mor çerçeve alır. Sağ kartta o çocuklar son hikâyeleriyle, kelime sorusunda kelimeleriyle de, alfabe sırasında durur. Buton "Give a task to 5 children" olur. "Good news" 79 piksellik şeride iner, telefonda adlar basılan çubuğun altında açılır.',
    neden: 'Öğretmen kimin yardım istediğini tek basışta öğrenir ve görevi yalnız o çocuklara verir. Adlar puansız ve alfabe sırasındadır, kıyas doğmaz. Masaüstünde sayfa kaydırmadan 800 piksele sığar.',
    bedel: "Rapor verisine her soru türü için çocuk kimlikleri ve bir \"Next step\" cümlesi eklenir. ReportBars satırı iki kütüphanede de basılabilir olur, web'deki yeni kod sıkıştırılmış 2,2 KB tutar. Beşten çok ad denenmedi, telefonda beş ad açılınca sayfa 1129'dan 1377 piksele uzar.",
    klon: "Değişiklik çekirdekte yaşar, öbür markalar düzeni kendi rengi, köşesi ve fontuyla alır. Kerte ve Pırpır ile denendi, ek iş gerekmedi. Şeritteki iz markanın amblemidir, amblemi olmayan Kerte'de şerit düz kalır.",
    yer: 'çekirdek',
    etki: 'yüksek',
    kitle: 'adult',
    boy: 'masaustu'
  },
  {
    id: 'katilma',
    ad: 'Kaydet, katılma kartını al',
    ozet: 'Sınıf kaydedilince form tek satıra katlanır, altından çocukların sınıfa girdiği kart çıkar.',
    sorun: "Kayıttan sonra ekranda yalnızca “Saved.” yazıyor ve “Save the class” hâlâ ana buton. Çocukların sınıfa nasıl gireceği bu sayfada yazmıyor. 1280'de sayfa 924 pikselden 1190 piksele uzuyor, eklenen tek şey silme kartı.",
    goruntu: 'katilma-bugun.webp',
    oneri: "790 piksellik form kartı 72 piksellik tek satıra katlanır: “First words · Autumn term” ve “Change”. Altında kare kod, “RIVER 27” ve “Print a card for each child” butonu olan kart açılır. Katlanma 360 ms sürer; azaltılmış harekette yalnızca 150 ms'lik belirme kalır.",
    neden: "Öğretmen sınıfı açtıktan sonraki işi aynı yerde bitirir: kartı yazdırır, çocuklar girer. 1280'de her şey kaydırmadan görünür.",
    bedel: 'Ekran dosyası 174 satır, stili 183 satır oluyor. Sınıf kodunu ve bağlantısını uygulama üretmeli, yazdırılacak sayfa ayrıca çizilmeli. Silme kartı artık “Change” ile açılan formun altındadır, bir dokunuş uzaklaşır.',
    klon: 'Kart ve katlanma çekirdekteki ortak ekranda yaşar; renk, köşe ve yazı tipi marka paketinden gelir. İki deneme markasında da ek iş olmadan çalıştı.',
    yer: 'çekirdek',
    etki: 'yüksek',
    kitle: 'adult',
    boy: 'masaustu',
    oynar: true,
    duran: true
  },
  {
    id: 'rapor',
    ad: 'Rapor tek cümleyle açılsın',
    ozet: 'Haftanın haberi karttan çıkıp başlığın altında büyük yazıyla durur, tablette rapor kaydırmadan biter.',
    sorun: 'Haftanın haberi olan “Deniz can follow a short talk about a trip.” kartın içinde 18 piksel gövde yazısı. 820 piksellik tablette sayfa 1394 piksel uzuyor. Evdeki iş 878. pikselde başlıyor ve resimleri kesiliyor.',
    goruntu: 'rapor-bugun.webp',
    oneri: 'Cümle hafta seçicinin altına, kartsız çıkar: tablette 36, telefonda 28 piksel. Tablette iki beyaz kart yan yana durur, sarı kart altlarında 208 piksellik şerit olur. İlk kartın başlığı “14 tasks this week” yazar.',
    neden: 'Ebeveyn, çocuğunun ne yapabildiğini ilk bakışta okur. Tablette bütün hafta ve evdeki tek iş aynı ekranda görünür.',
    bedel: 'Ekranın düzeni değişir ve 51 satır stil eklenir. Cümle uzunluğuna sınır gerekir: 61 karakter telefonda üç, 95 karakter dört satır tutuyor. Telefonda sayfa kısalmaz, 1307 pikselde kalır.',
    klon: 'Düzen çekirdekteki ortak ekranda yaşar; renk, yazı tipi ve sayaç işareti marka paketinden gelir. İki deneme markasında da denendi. Amblemi olmayan markada patilerin yerine o markanın kendi işareti çıkıyor.',
    yer: 'çekirdek',
    etki: 'yüksek',
    kitle: 'adult',
    boy: 'tablet'
  },
  {
    id: 'gorev',
    ad: 'Görev çocuğun kendi kelimeleriyle gider',
    ozet: 'Görev penceresi seçili çocukların kelimelerini kendisi getirir, verilen görev tabloda çocuğun satırında kalır.',
    sorun: 'Görev penceresi tablonun üstüne açılır, seçili çocukların adını örter ve kelimelerini hiç anmaz. Görev verilince tabloda iz kalmaz, hangi iki çocuğun aldığı görünmez. Haber çubuğu 440 piksel enindedir ve sınıf adının altındaki satırın bir kısmını örter.',
    goruntu: 'gorev-bugun.webp',
    oneri: 'Pencerede iki çocuğun üç kelimesi 48 piksellik haplarla durur, istenmeyen tek dokunuşla çıkar. İlk seçenek "Cards with these 3 words" olur, öbür üç görev açıkta durur. Görev verilince "Last task" hücresi değişir, yanında yeşil "On its way" etiketi belirir.',
    neden: 'Öğretmen kelimeleri tablodan ezberlemez, görev onlardan hazır gelir. Kime ne verdiği o satırda yazılı kalır ve sayfa başlığı örtülmez. Pencere iki çocuğun adını da söyler.',
    bedel: "Kelimelerden kart görevi üreten bir sunucu ucu gerekir. Masaüstünde pencere 295'ten 574 piksele uzar, %200 yazıda içi kayar. Yediden çok kelime denenmedi, çok kelimede haplar için bir sınır gerekir.",
    klon: 'Pencere çekirdeğin Chip, RadioGroup ve Badge parçalarından kurulur, her marka kendi rengi ve köşesiyle alır. Kerte ve Pırpır ile denendi, ek iş gerekmedi. Çocukların kelimesi yoksa haplar görünmez, pencere hazır görevlerle açılır.',
    yer: 'çekirdek',
    etki: 'yüksek',
    kitle: 'adult',
    boy: 'masaustu',
    oynar: true
  },
  {
    id: 'rontgen',
    ad: 'Ekranın röntgeni',
    ozet: 'Canlı ekranın üstüne numaralar, yanına ya da altına bileşen adları gelir; ada basınca o bileşenin sayfası açılır.',
    sorun: "Storybook'taki Soru sayfasında bileşen adları canlı ekrandan çok aşağıda, 2.603. pikselde yazı listesi olarak duruyor. Hangi adın ekranda nereye denk geldiği görünmüyor. 1280'de telefonun iki yanında 285'er piksel boş kalıyor.",
    goruntu: 'rontgen-bugun.webp',
    oneri: "Sahnenin üstüne 'Parçaları göster' anahtarı gelir. Açıkken en çok yedi parça 32 piksellik numara alır; adları geniş ekranda iki yanda çizgiyle, dar ekranda altta listeyle durur. Cevap verilince FeedbackBar da numarasını alır; ekran çalışmaya devam eder.",
    neden: 'Tasarımcı, geliştirici ve yönetici aynı ekrana bakıp aynı adı söyler. Adını bilmediği parçayı arayan kişi ona doğrudan ekrandan ulaşır.',
    bedel: 'Bir belge parçası gerekir; kütüphane paketine kod girmez. Cevap sırasındaki üç saniyede betik süresi 222 milisaniyeden 624 milisaniyeye çıkıyor. Native önizlemede bileşenler sınıf taşımadığı için numara ve anahtar görünmez.',
    klon: "Çekirdekteki belge sitesinde yaşar, marka paketinden bir şey istemez. Adlar ekrandan ölçüldüğü için her markanın Storybook'unda kendiliğinden çalışması beklenir. Kerte ve Pırpır'da denenmedi.",
    yer: 'çekirdek',
    etki: 'yüksek',
    boy: 'masaustu',
    oynar: true
  },
  {
    id: 'atolye',
    ad: 'Atölyenin kapısı',
    ozet: "Ana sayfada Bölümler'in altına altı çalışan araç kartı gelir; “Kitap, Atölye” seçimi masaüstünde üst çubukta, dar ekranda menüde durur.",
    sorun: "Ses, Markalar, Token gezgini, Harita, ikon bulma ve Koyu mod yalnızca Storybook'ta; ana sayfa hiçbirini anmıyor. Aynı sayfada 580×501 px'lik Metin kartında küçük bir Tofy ve tek balon var.",
    goruntu: 'atolye-bugun.webp',
    oneri: "1280'de son sırada Metin kartı 580'den 379 piksele daralır, içindeki Tofy büyür, balon onun üstüne çıkar; Örnek ekranlar genişler. Altına “Kendiniz deneyin” başlığıyla basınca çalışan altı kart gelir: Ses, Markalar, Token, Harita, İkon bul, Koyu mod. “Kitap, Atölye” seçimi masaüstünde üst çubukta, dar ekranda menünün başında durur; bileşen sayfasında aynı bileşeni öbür sitede açar.",
    neden: "İlk gelen kişi bu araçları aramadan görür ve sayfadan çıkmadan dener. Geliştirici aynı bileşenin kitabı ile Storybook'u arasında gidip gelir, bileşeni yeniden aramaz.",
    bedel: "Çalışan parçalar sıkıştırılmış 254 KB'tır, kartlar ekrana yaklaşınca iner. Sayfa 1280'de 785, 820'de 1.022, 390'da 719 px uzar. Storybook çubuğuna bir “Kitap” butonu, Metin kartına geniş ekran için dikey bir düzen eklenir; bileşen adresleri değişirse geçiş bozulur.",
    klon: 'Bölüm çekirdekte yaşar; damgası, sesi ve marka listesi paketlerden gelir. Öbür markaların paketi derlenmemişse Markalar kartında yalnızca açık marka durur. Kerte gibi sesi olmayan markada Ses kartı kalkmalı; bu ayrım burada kurulmadı.',
    yer: 'çekirdek',
    etki: 'yüksek',
    kitle: 'adult',
    boy: 'masaustu'
  },
  {
    id: 'arama',
    ad: 'Arama cevabı gösterir',
    ozet: 'Arama sonucunda pati yerine cevabın kendisi görünür: bileşenin resmi, rengin karesi, ikonun kendisi.',
    sorun: '“toast” yazınca sekiz satırın üçü aynı adı taşıyor, sekizinde de aynı pati var. “#8350da” on iki sonuç getiriyor, hiçbirinde rengin kendisi görünmüyor. “kod” yazınca on iki sonucun onu yalnızca “Kod” diyor.',
    goruntu: 'arama-bugun.webp',
    oneri: 'Her satırın solunda 72×48 px gerçek önizleme, sağında “Bileşen” ya da “Renk” gibi tür rozeti durur. Aynı adlı sayfalar tek satırda toplanır; kodda adı olan renk, token ve ikon “Kopyala” butonuyla gelir. “Deneyin” satırı yalnızca bu sayfa içindir, öneriye girmez.',
    neden: 'Arayan kişi doğru sonucu resminden tanır, açıp bakması gerekmez. Renk kodu yazan geliştirici ana butonun rengini ilk satırda bulur ve adını tek dokunuşla kopyalar.',
    bedel: "Arama dizini ikonlarla birlikte 30 KB'tan 36 KB'a çıkar, yalnızca arama açılınca iner. Önizlemeler aranan söze göre 16 ile 178 KB arasıdır. Satırlar 59 yerine en az 72 px; bir bakışta dokuz yerine en çok yedi sonuç görünür.",
    klon: 'Arama çekirdekteki kitapta yaşar; resimler, renkler ve kopyalanan addaki önek markanın paketinden gelir. Görseli olmayan bileşenin satırında markanın amblemi durur. Amblemi olmayan markada onun yerine dört yalın kare çıkar.',
    yer: 'çekirdek',
    etki: 'yüksek',
    kitle: 'adult',
    boy: 'masaustu'
  },
  {
    id: 'kagit',
    ad: 'Damga geceye kâğıdıyla gelsin',
    ozet: 'Koyu temada her basılı damganın altına kendi biçiminde krem bir kâğıt gelir.',
    sorun: "Koyu temada pasaportun krem sayfası kayboluyor. Damganın koyu halkası zeminle yalnızca 1,13:1 ayrılıyor; İstanbul ve Londra'nın kenarı görünmüyor. Açık temada aynı halka kâğıdın üstünde 11,98:1.",
    goruntu: 'kagit-bugun.webp',
    oneri: "Her basılı damganın altına aynı biçimde düz krem kâğıt gelir ve her yandan yüzde 5 taşar. Telefonda 143 px'lik damganın kâğıdı 157 px olur. Boş Tokyo yeri ve New York'un sarı halkası bugünkü gibi kalır.",
    neden: "Damgalar, Tofy'nin çizimi gibi krem kenarla geceden ayrılır; pasaport gece de basılı bir sayfaya benzer. Ortalama ekran ışığı 0,117'den yalnızca 0,134'e çıkar.",
    bedel: "37 satır stil yeter, damga yeniden boyanmaz. Yerleşim ve sayfa boyu değişmez: telefonda iki hâlde de 946 px. React Native'de kâğıt maskeyle değil, aynı biçimde bir SVG ile çizilmeli; bu denenmedi.",
    klon: 'Kural çekirdekte yaşar; damganın biçimi ve kâğıdın rengi marka paketinden gelir. Damgası olan her markada kendiliğinden çalışır. Açık temada kâğıt sayfayla aynı renktir, görünmez.',
    yer: 'çekirdek',
    etki: 'orta'
  },
  {
    id: 'acilis',
    ad: 'Açılış kapıyı açsın',
    ozet: 'Açılışta basan dev pati büyüyüp ilk ekranın zemini olur, içerik onun üstünde belirir.',
    sorun: "Açılış bitince #8350DA ekran tek karede #B596E9 karşılama ekranına kesiliyor. O karede Tofy'nin yeri boş; beş denemede başlıktan 50 ile 116 ms sonra belirdi.",
    goruntu: 'acilis-bugun.webp',
    oneri: "Logo söner, dev pati ilk ekranın zemin rengine döner ve büyüyüp 270 ms'de ekranı kaplar. İlk ekran onun altında kurulur, içeriği 150 ms'de belirir. Azaltılmış harekette yalnızca bu belirme kalır.",
    neden: 'Açılış ile ürün arasında kesik kalmaz. Çocuğun son gördüğü iz, ilk ekranın zemini olur.',
    bedel: "Çıkış parçası 118 satır kod ve 50 satır stil. “Open it” açılış biter bitmez değil, yaklaşık 300 ms sonra basılır; Tofy 167 yerine 633 ms'de tam görünür. Dokunuş açılışı da çıkışı da atlar.",
    klon: "Çıkış çekirdekte yaşar, büyüyen biçim markanın ambleminden gelir. Fırıldak amblemiyle denendi, o da ekranı kaplıyor. Amblemi olmayan markada yalnızca 150 ms'lik belirme kalır (denendi).",
    yer: 'çekirdek',
    etki: 'orta',
    oynar: true,
    duran: true
  },
  {
    id: 'hece',
    ad: 'Kelime kartın içinde hecelensin',
    ozet: 'İkinci denemeden sonra kelime karttaki yerinde hecelerine ayrılır, duyulan hece sarı olur.',
    sorun: "Heceler mikrofonun altında, y 759'da çıkıyor; kelime ise kartta, y 440'ta duruyor. Göz 319 px aşağı iniyor ve resimden ayrılıyor. Yavaş ses çalarken hangi hecenin duyulduğu da görünmüyor.",
    goruntu: 'hece-bugun.webp',
    oneri: 'Karttaki “umbrella” yerinde “um”, “brel” ve “la” diye açılır, yazı 36 px kalır. Yavaş ses hangi hecedeyse yalnız o parça sarı olur. Alttaki parçalar kalkar; kart ve mikrofon yerinden oynamaz.',
    neden: 'Çocuk baktığı yeri değiştirmez: resim, kelime ve hece aynı karttadır. Duyduğu heceyi gözüyle izler.',
    bedel: "Küçük iş: parçalar bugün de var, yerleri değişir. Dört heceli kelimede yazı 33 px'e, beş hecelide 31 px'e iner; kısa telefonda ikisi de 20 px olur. Denemede sarının sırası harf sayısıyla hesaplanıyor; tam otursun diye sese hece süreleri eklenmeli.",
    klon: 'Davranış çekirdekte, kelime kartının içindedir. Sarı ve parça zemini markanın renklerinden gelir, yeni çizim gerekmez. Hece süresi yazmayan markada sıra harf sayısına göre bölünür.',
    yer: 'çekirdek',
    etki: 'orta',
    oynar: true
  },
  {
    id: 'uzun-yol',
    ad: 'Uzun yol görünür',
    ozet: "64 px'ten uzağa giden harf ve kart kalkar, kayar, sonra yerine basıp oturur.",
    sorun: "“b” harfi 238 px'lik yolun 98 px'ini ilk karede, 165 px'ini 33 ms'de alıyor. Sıralama kartı 152 px'in 63 px'ini ilk karede geçiyor. Göz parçayı yolda izleyemiyor, yeni yerinde buluyor.",
    goruntu: 'uzun-yol-bugun.webp',
    oneri: "Uzun yolda parça ötekilerin üstünde, 1,04 katına büyüyerek 280 ms'de kayar. Varınca 120 ms'de kendi boyuna oturur, harfin sesi de o an çalar. Kural 64 px'te başlar; iki bileşende en kısa yol 80 px, hepsi böyle oynar.",
    neden: 'Çocuk hangi harfin ve kartın nereden nereye gittiğini görür. “Ağır kalkar, hızlı basar, iz bırakır” kuralı uzun yolda da okunur.',
    bedel: "Orta iş: iki bileşen, iki platform. Hareket 240 ms'den 400 ms'ye uzar; harfin sesi ve titreşimi basıştan yaklaşık 300 ms sonra gelir. 120 ms'lik oturmanın token'ı yok, eklenmesi gerekir.",
    klon: "Hareket çekirdekte, iki bileşenin içindedir; süreler ve eğriler markanın kendi değerlerinden gelir. Sesi olmayan markada yalnız hareket değişir. Azaltılmış harekette bugünkü 150 ms'lik belirme kalır.",
    yer: 'çekirdek',
    etki: 'orta',
    oynar: true,
    duran: true
  },
  {
    id: 'pencere',
    ad: 'Damga yeri pencereye büyür',
    ozet: 'Tablette ve masaüstünde yeni şehrin penceresi, pasaporttaki kesik çizgili boş yerden büyüyerek açılır.',
    sorun: 'Tablette “Go to Tokyo” denince sayfanın gövdesi 280 ms yana kayıyor, alt çubuk yerinde duruyor. Kesik çizgili Tokyo yeri ile açılan şehir penceresi arasında bağ kurulmuyor.',
    goruntu: 'pencere-bugun.webp',
    oneri: 'Eski sayfa 100 ms’de söner. Şehir penceresi yaklaşık 100 px’lik boş patinin yerinden 720 px’e büyür; hareket toplam 280 ms. Alt çubuk bugünkü gibi yerinde durur, telefonda Tofy’nin yürüyüşü değişmez.',
    neden: 'Çocuk pasaportta boş duran yerin içine girer; gidilen şehir kendi yerinden açılır. Geniş ekranda Tofy yürümez, bu anın bugün kendine özgü bir hareketi yok.',
    bedel: '96 satır kod, 37 satır stil; pasaport ekranında 23 satır değişir. Süre bütçede kalır, istisna gerekmez. İş süresi 110 yerine 99 ms; ekran kartı olmayan kalabalık makinede tablet boyunda 31 yerine 25 kare çizildi.',
    klon: "Çekirdekte yaşar; pencerenin biçimi ve resimleri marka paketinden gelir. Taç yapraklı deneme ambleminde de aynı yerden büyüdü. Gelen ekranda şehir penceresi yoksa yalnızca 100 ms'lik belirme kalır (yatay telefonda denendi).",
    yer: 'çekirdek',
    etki: 'orta',
    boy: 'tablet',
    oynar: true,
    duran: true
  },
  {
    id: 'silme',
    ad: 'Silmeden önce sayılar görünsün',
    ozet: 'Harita kartında ve silme penceresinde neyin gideceği üç satırda, sayısıyla yazar.',
    sorun: 'Geri alınamayan silmede pencere yalnızca “Stamps, words and reports are deleted too.” diyor. Kaç damga, kaç kelime ve kaç rapor gideceği ne kartta ne pencerede yazıyor.',
    goruntu: 'silme-bugun.webp',
    oneri: '“Deniz’s map” kartına üç satır gelir: “3 stamps”, “48 words”, “6 reports”. Aynı üç satır silme penceresinde “You cannot get these back.” cümlesinin altında durur. Satırlar 48 piksel, ikonludur.',
    neden: 'Ebeveyn neyi kaybedeceğini görerek karar verir. Ekran okuyucu üç sayıyı pencere açılınca okusun diye liste açıklamaya bağlanır.',
    bedel: 'Yeni bileşen gerekmez, uygulama üç sayı verir. Pencere 286 pikselden 435 piksele, telefonda 284 pikselden 433 piksele uzar. Telefonda ayarlar sayfası 106 piksel uzar.',
    klon: 'Satırlar çekirdekteki liste bileşeninden, renkler ve ikonlar marka paketinden gelir. İki deneme markasında da çalıştı; damga ikonu orada markanın kendi işaretini alıyor.',
    yer: 'çekirdek',
    etki: 'orta',
    kitle: 'adult',
    boy: 'masaustu',
    kes: {
      masaustu: 34
    }
  },
  {
    id: 'yazdir',
    ad: 'Yazdırmadan önce kâğıdı gör',
    ozet: 'Yazdırma bölümünde her sayfanın ilk yüzü görünür, kelime kartları sınıfın kendi kelimeleriyle dolar.',
    sorun: 'Üç sayfa yalnızca adı ve sayfa sayısıyla durur, öğretmen neyi basacağını görmez. 1280×800 ekranda liste 408. pikselde biter, altı boş kalır. Basınca çıkan haber çubuğu sayfa başlığının ve altındaki cümlenin bir kısmını örter.',
    goruntu: 'yazdir-bugun.webp',
    oneri: 'Üç kart yan yana durur, her birinde 170×240 piksellik beyaz kâğıt sayfanın ilk yüzünü gösterir. İlk kart "Word cards: this week" olur ve tablodaki yedi kelimeyi basar. Basınca kartta "Sent to the printer" yazar, buton "Print again" olur.',
    neden: 'Öğretmen yazıcıya neyin gideceğini basmadan önce görür. Kelime kartları sınıfın kendi listesinden gelir, ayrıca hazırlanmaz. Sonuç basılan kartta kalır, sayfa başlığı örtülmez.',
    bedel: 'Her çalışma sayfası bir ilk yüz önizlemesi ister, buradaki üç kâğıt deneme için çizildi. Sınıfın kelimelerinden baskı dosyası üreten bir sunucu ucu gerekir. Telefonda kâğıttaki kelimeler 7,5 pikseldir ve okunmaz, sayfanın adı ve sayısı yanında yazar.',
    klon: 'Kart düzeni çekirdekte yaşar, kelime resimleri ve pasaporttaki amblem marka paketinden gelir. Kerte ve Pırpır ile denendi, kâğıtlar kendi resimleriyle doldu. Resmi olmayan kelimede yalnız yazı durur.',
    yer: 'ikisi',
    etki: 'orta',
    kitle: 'adult',
    boy: 'masaustu',
    oynar: true
  },
  {
    id: 'marka',
    ad: 'Tek düğme, üç marka',
    ozet: 'Kitabın ilk sayfasındaki üç ekran tek düğmeyle TofyGo, Kerte ve Pırpır arasında geçer.',
    sorun: "Sistem aynı kodla üç markaya dönüşüyor. Kitabın ana sayfasında 'marka', 'Kerte' ve 'Pırpır' sözleri sıfır kez geçiyor. Ziyaretçi üç ekranı yalnızca TofyGo olarak görüyor.",
    goruntu: 'marka-bugun.webp',
    oneri: "'Önce ürüne bakın' başlığının sağına üç markalık seçim gelir. Basınca üç ekran soldan sağa 80 milisaniye arayla değişir, 'Canlı aç' da seçilen markayı açar. Altında 'Kod aynı, değişen yalnızca marka klasörü' yazar ve yanında rozet durur.",
    neden: 'Yönetici, sistemin yeni markaya uyduğunu anlatıya gerek kalmadan görür. Marka çıkaracak ekip ilgili sayfaya aynı satırdan geçer.',
    bedel: "On iki görsel toplam 457 KB tutar ve yalnızca istenince iner. Ekranlar 1280'de 5, 390'da 176 piksel aşağı kayar. Ekranlar değiştikçe bu görseller yeniden çekilmelidir.",
    klon: 'Seçim kitapta, yani çekirdekte yaşar; görseller her markanın kendi önizlemesinden çekilir. Yeni marka listeye bir satır ve altı görselle girer. Önizlemesi olmayan marka listede görünmez.',
    yer: 'çekirdek',
    etki: 'orta',
    kitle: 'adult',
    boy: 'masaustu',
    oynar: true
  },
  {
    id: 'kurulur',
    ad: 'Ekran okudukça kurulur',
    ozet: 'Kodun yanında bir telefon durur; her adım okunurken o adımın parçası ekrana gelir.',
    sorun: "“30 dakikada soru ekranı” sayfasının dört adımı yalnızca kod gösteriyor. Okuyan o adımda ne kurduğunu görmüyor; bitmiş ekran adımlardan önce bir kez çıkıyor. 1280'de sağ sütunda yalnızca üç satırlık içindekiler var.",
    goruntu: 'kurulur-bugun.webp',
    oneri: "Sağ sütunda 240×480 px yapışan bir telefon durur; gerçek parçalarla önce bitmiş ekranı gösterir, birinci adımda boşalır. Adımın başlığı ekranın üst yarısına girince parçası 280 ms'de kayarak gelir, geri çıkınca kalkar. Kodda yeni satırın solunda 4 px mor çubuk durur; telefonda ve tablette kodun altında “Şimdi böyle” resmi çıkar.",
    neden: 'Geliştirici her adımın sonucunu kodun yanında görür. Kendi ekranı farklıysa hatayı o adımda fark eder, sonda değil.',
    bedel: "Telefon 44 dosya, sıkıştırılmış 269 KB; yalnızca geniş ekranda iner, kitabın sayfasında bugün React yok. Geniş ekranda sayfanın başındaki bitmiş ekran kalkar, yerini telefon alır; 390'da sayfa 1.065 px uzar ve 32 KB resim eklenir. Kod değişince dört durak ve üç resim yeniden üretilmeli, yoksa eskir.",
    klon: 'Telefon çekirdekteki bileşenlerle kurulur; rengi, yazısı ve maskotu markanın paketinden gelir. Maskotu olmayan markada 4. adımın bildirimi maskotsuz çıkar. “Şimdi böyle” resimleri her marka için ayrı çekilmeli.',
    yer: 'çekirdek',
    etki: 'orta',
    kitle: 'adult',
    boy: 'masaustu',
    oynar: true
  },
  {
    id: 'cevaplar',
    ad: 'Aynı ekran, yedi cevap',
    ozet: 'Kişi durumu seçer, uygun bileşen aynı sınıf ekranında gerçekten açılır.',
    sorun: "Açılır katman sayfasındaki 'Hangisini seçmeli' bölümü 44 satırlık resimsiz bir tablodur. Tablo 1280'de 2.557, 390'da 6.168 piksel sürüyor. Satırlar kişinin henüz bilmediği bileşen adıyla başlıyor.",
    goruntu: 'cevaplar-bugun.webp',
    oneri: "Yedi durum butonu gelir; basınca Toast, Alert, Banner, Dialog, AlertDialog, Sheet ya da Popover sınıf ekranında açılır. Üstünde bileşenin adı, tek cümle nedeni ve 'Sayfasını aç' durur. Bugünkü tablo silinmez, 'Bütün durumlar' satırına kapanır.",
    neden: 'Seçim okuyarak değil, görerek yapılır. Bileşen adını bilmeyen kişi de doğru sayfaya tek dokunuşla ulaşır.',
    bedel: 'Bir örnek ekran ve yedi cümle gerekir; her yeni grup için aynısı ayrıca yazılır. Tablo kapalı durduğu için onu arayan kişi bir kez fazla basar. Önce yalnız bu grupta denenmesi yeterlidir.',
    klon: "Çekirdekteki kitapta yaşar. Bileşenler markanın renk ve köşelerini kendi token'larından alır. Marka paketine yeni parça gerekmez.",
    yer: 'çekirdek',
    etki: 'orta',
    kitle: 'adult',
    boy: 'masaustu',
    oynar: true
  },
  {
    id: 'dalga',
    ad: 'Her ses izini göstersin',
    ozet: 'Ses sayfasında her sesin yanındaki adsız çubuğun yerine sesin kendi dalgası gelir.',
    sorun: 'Her sesin altında adı yazmayan 8 piksellik mor bir çubuk var. Ses yüksekliğini gösteriyor, ama süre gibi okunuyor. 649 ms süren “task-done” 199 piksel, 1002 ms süren “notice” 171 piksel.',
    goruntu: 'dalga-bugun.webp',
    oneri: 'Çubuğun yerine 32 piksel yüksekliğinde dalga gelir; bütün dalgalar aynı 1,6 saniyelik çizgide durur. Vuruşlar dalganın altında kısa işaretlerdir. Ses çalarken dalganın üstünde bir imleç yürür.',
    neden: 'Sesi seçen kişi uzun, kısa, tek vuruşlu ve çok vuruşlu sesi dinlemeden ayırır. Listenin üstündeki üç kısa cümle çizimin nasıl okunacağını söyler.',
    bedel: '38 sesin tepe değerleri 3,7 KB tutar, sıkışınca 2 KB; ses dosyası önceden inmez. Masaüstünde “Tahta” listesi 724 pikselden 916 piksele, telefonda 1753 pikselden 2305 piksele uzar. Değerler derlemede seslerden üretilmeli, yoksa değişen sesin çizimi eski kalır.',
    klon: 'Çizim belge sitesinde yaşar, tepe değerleri markanın ses dosyalarından üretilir. Sesi olmayan markada çizilecek dalga da olmaz. İki deneme markasının önizlemesinde bugün ses sayfası yok, orada denenemedi.',
    yer: 'ikisi',
    etki: 'orta',
    boy: 'masaustu'
  },
  {
    id: 'bank',
    ad: 'Açılmayan sayfaya mola bankı',
    ozet: 'İnternet varken gelmeyen sayfada çevrimdışı ekranı yerine mola bankı ve doğru cümle durur.',
    sorun: 'İnternet varken sayfa gelmezse üç belge `OfflineState`e yolluyor; hazır başlığı “No internet right now.” yazıyor. Başlık prop ile değişir, ama haritalı Tofy ve sarı zemin yine çevrimdışını anlatır. Tam boyda telefonun alt menüsü de kalkıyor.',
    goruntu: 'bank-bugun.webp',
    oneri: "Aynı yerleşimde Tofy'nin yerine mola bankı, sarının yerine pasaportun krem zemini gelir. Başlık “This page did not open.”, altı “Your stamps are safe.”, tek buton “Try again”. Alt menü yerinde kalır ve öbür iki sayfa açılır.",
    neden: 'Çocuk boş yere interneti suçlamaz, doğru olanı okur ve çalışan sayfalara geçebilir. Ekran çevrimdışı ekranından bir bakışta ayrılır. Tofy hata ekranında görünmez, marka kuralı da bunu ister.',
    bedel: '43 satır kod, 10 satır stil; bank çizimi sıkıştırılmış 1,4 KB. Yeni bileşen yerine `OfflineState`e bir neden seçeneği eklemek de yeter. İki platform, test ve üç belge güncellenir.',
    klon: 'Bank çizimi marka paketinden gelir, üç markanın üçünde de var. Yerleşim ve cümleler çekirdekte yaşar. Bank çizimi olmayan markada bugünkü kesik çizgili yer ve ikon kalmalı; bu yol denenmedi.',
    yer: 'ikisi',
    etki: 'düşük'
  }
];

/** Uygulama sıram: öneri kimliği ve nedeni. */
export const siram: { id: string; neden: string }[] = [
  {
    id: 'kahraman',
    neden: 'En ucuzu: 27 satır stil, yeni çizim yok. Tabletteki boşluk hemen azalır.'
  },
  {
    id: 'kagit',
    neden: '37 satır stil. Koyu temada damgaya kâğıdını geri verir, başka hiçbir şeye dokunmaz.'
  },
  {
    id: 'dinleyen',
    neden: 'En düşük puanlı an konuşma. Tek ekran değişir, çocuk karşısında birini görür.'
  },
  {
    id: 'sahne',
    neden: 'Çocuk en çok bu ekranda duruyor. Etkisi en büyük öneri bu, işi de orta boy.'
  },
  {
    id: 'gece',
    neden: 'Günün kapanışı markanın en güçlü sözü. Geçiş kendi patisiyle olunca söz ekranda da duyulur.'
  },
  {
    id: 'pati',
    neden: 'Gün sonu ekranı yeni düzenine kavuştu, pati orada artık tek iş görüyor. Günün parmağını göstermek o işi güçlendirir.'
  },
  {
    id: 'damga',
    neden: 'Üç büyük fikirden ilk seçtiğim. Yeni çizim ve ses istemiyor, akılda kalan an çocuğun elinden çıkıyor.'
  },
  {
    id: 'duvar',
    neden: 'Belgenin en düşük puanlı yeri dizin. Tasarımcı aradığını adını bilmeden bulur.'
  },
  {
    id: 'katilma',
    neden: 'Öğretmenin işi bugün yarıda kalıyor. Sınıf kodunu üreten uç hazır olunca başlanır.'
  },
  {
    id: 'kalabalik',
    neden: 'Gerçek sınıf 28 çocuk. Tablo iki platformda birlikte değişmeli, o yüzden buraya kaldı.'
  },
  {
    id: 'pasaport',
    neden: 'Güzel ama bir kez görülen bir an. Her gün görülen ekranlardan sonra gelir.'
  },
  {
    id: 'sokak',
    neden: 'Şehirlerin gece hâlini marka ekibi onaylamalı. Onay gelince başlanır.'
  }
];

/** Denenip bırakılanlar, birer satır. */
export const vazgecilenler: string[] = [
  'Kitapta bileşen kapağına bileşenin kendisini koymak: kuruldu, çekildi. Bileşen 140 sayfanın hepsinde zaten ilk ekranda görünüyor.',
  "Koyu temada bütün pasaport sayfasını krem bırakmak: ekranın ışığı 0,12'den 0,50'ye çıktı, gece için çok parlak.",
  'Şıkları tren biletine çevirmek: ekrana bir pati daha ekledi ve yazıdan 64 piksel aldı.',
  'Ders zeminini şehre göre boyamak: yeşil ve sarı geri bildirim zayıflardı. Rengi sahne kartı getiriyor.',
  'Sahneyi tam ekran zemin yapmak: yazı çizimin üstünde okunmazdı.',
  "Dinleyen Tofy'yi 196 piksel yapmak: çocuğun basacağı mikrofon yer değiştiriyordu. Telefonda 122 piksel yetti.",
  'Şehirleri dikey afiş yapmak: geniş sahnelerin yalnızca üçte biri görünürdü.',
  "Yetişkin ekranına Tofy koymak: marka kuralı Tofy'yi orada istemiyor.",
  'Çocukları ya da haftaları kıyaslayan bir sütun: raporun kendi kuralı bunu yasaklıyor.',
  'Sessiz haftanın çubukları sıfır göstermemesi: öneri olmaktan çıktı, düzeltildi ve bugün canlıda.',
  'Yükleme ekranında yürüyen Tofy: hareketin dosyası 123 KB. Bekleme işareti kendi dosyasını bekletmemeli (karar 0011).',
  'Belgede okunan her sayfaya damga vermek: çocuğun ödülünü yetişkin sayfasına taşırdı.',
  "Tofy'yi belgede sohbet eden yardımcı yapmak: yanlış cevap riski var, iyi bir arama aynı işi görüyor.",
  'Sitede sürükleyerek marka kurmak: Markalar sayfası ve yeni marka kılavuzu bu soruyu bugün cevaplıyor.'
];
