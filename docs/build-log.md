# Hata günlüğü

Yapılan hatalar, nasıl yakalandıkları ve ne değiştiği. En yeni üstte.

## On yedi maddelik geri bildirim (29 Aralık)

**Büyüyen Tofy şıkkın kelimesini örttü.** Çubuğun arkasından çıkan Tofy ilk denemede hep aynı oranda görünüyordu. 844 piksellik ekranda iyiydi, 640'ta son şıkkın üstüne bindi. Fotoğrafta görüldü. Görünen boy artık ekranın yüksekliğinden hesaplanıyor, uzun ekranda şıkla çubuk arasına yer ekleniyor.

**Yumuşak kenar renkli kutuda kayboldu.** Kenarlar yumuşayınca renkli haberin içindeki sessiz buton kutudan ayrılmaz oldu. Renkli kutu içindeki yumuşak kenara artık kendi tonunun kenarını veriyor.

**Zaman çizgisi kırmızısını kaybetti.** Haber kutusunda `danger` hep renkli olunca yastığın kırmızı kuralı gereksiz görünüp silindi. Oysa `Timeline` aynı yastığı kutusuz kullanır ve web'de o satır griye döndü. "Her token'ı bir bileşen okur" testi iki sahipsiz token'ı söyleyince bulundu. Timeline artık kendi rengini test eder.

**Dikey adımların testi yanlış kutuyu ölçtü.** Satırlar `display: contents` olduğu için kutu çizmez, üçünün de yeri sıfır çıktı. Görünüş doğruydu. Test artık daireleri ölçüyor.

**Kod yorumları kenar renginden besleniyordu.** Kitabın kod kutularında yorum satırı yazı rengini `border.control`den alıyordu. Kenarlar yumuşayınca yorum da soldu, koyu temada 3,5:1'e indi. Kitabın erişilebilirlik denetimi buldu. Yorum artık yazı token'ını kullanıyor. Kural: yazı rengi yalnızca yazı token'ından gelir.

**Yeni parçaların üç kaydı eksikti.** Hap biçimi matriste, iki parça adı belgede yoktu, Avatar testi de her markada köşeli avatar bekliyordu. Yerelde yalnız değişen paketin testini koşmuştum; GitHub'daki tam denetim üçünü de buldu.

**İki özel değişken dışarıdan sızabiliyordu.** Ses çaların buton zemini ve süre çizgisinin rengi varsayılanını kullanıldığı yerde yazıyordu (`var(--_chip, …)`). Aynı adı taşıyan bir kabın içinde onun rengini alırdı. "Her bileşene aynı sorular" denetimi buldu; varsayılan artık bileşenin kökünde.

**Bölüm bağlantısıyla açılan CoachMark sayfası kendi kendine kayıyordu.** Çerçevedeki örnek ekran sonradan yükleniyor, balonu `scrollIntoView` çağırıyordu. Tarayıcı bununla dıştaki sayfayı da kaydırır. Denetim erken baktığı için çoğu koşuda geçiyordu. Çerçevedeki örnek artık dokunulmadan dıştaki sayfayı kaydırmaz; denetim çerçeveler çizilene kadar bekler. Ders: "bazen düşen" test önce gerçek hata sayılır.

**İki test yavaş makinede bazen düşüyordu.** `WordCard` ölçümü WebKit'te bir kare erkendi: aynı commit'te 40 ölçümün 6'sı 4,7, bir kare sonra 40'ı da 4,00. `AudioPlayer` hız testi sesi hiç "hazır" saymıyordu, bir saniyeyi aşınca bileşen doğru olarak "The sound is coming…" dedi. İkisi de testte düzeldi, eşikler aynı.

**Dikey `Stepper` telefonda ekran boyu uzuyordu.** Çizginin dolgusu `height: '100%'` yazıyordu. Tarayıcı bunu yok saydı, telefon ekranın boyu saydı; önizleme ve testler temizdi, 3.0.0 böyle çıktı. Emülatör görüntüsüne bakınca görüldü. Dolgu artık kenarlarıyla yerleşir, testi var. Ders: telefonda yeni bir düzen, sürümden önce emülatörde görülür.

**Köke taşımak krem ses çaları koyu temada bozdu.** Krem zemin koyu temada da açık temadadır. Kökte okunan renk ise dıştaki koyu temadan geldi: butonun karşıtlığı 1,13'e indi. Safari'nin motorundaki hikâye denetimi buldu. Renk artık zeminin içinde okunuyor, testi de var.

**Firefox'ta iki test hareketi yanlış yerden bekliyordu.** Haritadaki karakter yerine otururken ölçülüyor, Tooltip'in açılışı ise yakalanmadan bitiyordu. İlki geçişin bitmesini, ikincisi tuştan önce hareketin başlamasını bekliyor.

**Çizimdeki 1 numara Tofy'yi değil çubuğu gösteriyordu.** Tofy çubuğun arkasına geçince alt yarısı kesildi, belge ise kesilen yarıyı da ölçüyordu. Belgenin ve denetçinin ölçüsü artık kesilen yerde bitiyor.

**Takvimin iki yeni butonu birbirine bitişikti.** Ay ile yıl butonunun dokunma alanları arasında 0 px vardı. `AnswerOption` örneklerinde de şıkların alanı büyüyünce aralık 1 px'e indi. Birim testi iki butonun çalıştığına baktı, aralarındaki boşluğa bakmadı. Bunu `audit.ts` hikâyeleri gezince buldu. Butonların arasına 8 px kondu, iç payları daraldı. Yalnız boşluk eklemek yılı alt satıra indiriyordu. `Calendar.test.tsx` en dar geniş biçimde iki dilde üç ayın adını ölçer: aynı satır ve en az 8 px.

## Seçilen öneriler (28-29 Aralık)

**Kitabın yumuşak geçişi yavaş ağda bazen bırakılıyordu.** Geçişin izni (`@view-transition`) stil dosyasındaydı. Dosya geç gelince Chromium sayfayı izni görmeden açıyor, geçişi bırakıp konsola hata yazıyordu: 300 ms gecikmede 65 geçişin 5'inde. İzin artık sayfanın başında yazılı, aynı koşulda 117 geçişte hata yok.

**Canlı denetim hızlı ağa göre yazılmıştı.** Yayından sonra duvardaki aramayı deneyen adım düştü. Arama listesi ağdan iner; deneme, kartlar daha çekilmeden ilkine basıyordu. Yerelde liste anında geldiği için görünmedi. Deneme artık süzgecin kendisini bekliyor. Yerel sunucu da basılan ve yazılan yerlerin tamamını 300 ms gecikmeyle sunuyor: yukarıdaki geçiş hatasını da bu buldu. Ders: yayında koşan deneme, yayındaki ağın hızıyla yerelde de koşmalı.

**Belge denetimi yazıyı belirirken ölçtü.** Hareket sayfasının başlığındaki "hızlı basar," GitHub'da bir kez düşük kontrastla düştü, bir önceki koşuda aynı kodla geçmişti. Tema koyuya dönünce sayfa yeniden kurulur ve söz yeniden belirir. Denetim o sırada sabit 700 ms bekliyordu, yavaş makinede yazı daha yarı saydamdı. Ölçüm o ana denk getirilince on bakışın üçü yanlış uyardı. Bileşen denetiminde bunun kuralı vardı, belge denetiminde yoktu. Kural artık tek yerde (`settled`): sorun görülürse hareket bitince yeniden bakılır, orada da duran sorun gerçektir. Ders: denetim süreye değil, olayın bitmesine bağlanmalı.

**Kitabın resimleri yalnızca çekildikleri makinede aynı çıkıyordu.** Yeni denetim burada 1.625 görselin hepsine "aynı" dedi, GitHub'da 36'sı düştü. Ayrılan yalnızca yazıların kenarıydı: GitHub'ın makinesi harfin kenarını renkli alt piksellerle çiziyor, buradaki gri çiziyor. Aynı yazı ayarı burada açılınca aynı görseller aynı oranla düştü. Alt piksel çizimi resim çekilirken kapatıldı; eşik değişmedi, resimler yenilenmedi. Ders: bir makinede geçen resim denetimi, öbür makinenin yazı ayarıyla da denenmeden bitmiş sayılmaz.

**Kalite kapısı ikinci koşuda kendi çıktısına takıldı.** `pnpm verify` siteyi `dist-site` içine derler. Lint bu klasörü kaynak sanıp 19.901 hata saydı. İlk koşu geçer, aynı klasördeki ikincisi düşerdi. GitHub her koşuya boş klasörle başladığı için orada görünmedi. Lint artık `dist-*` klasörlerine bakmıyor. Ders: kapı, geliştiricinin bilgisayarında olduğu gibi iki kez üst üste de koşulmalı.

**Görsel karşılaştırma boşuna düşebilirdi.** Chromium, hareketi biten çizimi 24 açılışın ikisinde yarım piksel kaydırıp boyuyor. Çevrimdışı ekranındaki Tofy bu yüzden iki referans çekiminde iki ayrı boyda çıktı; bileşenin ölçüsü her seferinde aynıydı. Eşik büyütülmedi. Fark çıkınca sayfa bir kez daha açılır, orada da duran fark gerçektir. Bilerek yanlış konan referans yine yakalandı.

**Resim denetimi eski resmi göremedi.** Kitabın denetimi yalnızca kapaklara bakıyordu. "30 dakikada soru ekranı" sayfasındaki resimler gece 01.11'den kalmıştı: Tofy butona basmıyordu ve hiçbir denetim uyarmadı. Denetimi bütün görsellere açınca aynı örneğin her çekimde biraz başka çıktığı görüldü. Beş neden vardı. Takvimdeki "bugün" çekimin gününden, saatler makinenin saat diliminden geliyordu. Örnek yarım piksel kayık durabiliyordu. Sayfanın altı bazen boyanmadan çekiliyordu. Fare önceki işte basılan yerde kalıp sıradaki çizimi üzerine gelinmiş gösteriyordu. Beşi de çekimde sabitlendi. Bu sırada bir hatayı ben ekledim: denetim, çekmediği koyu görselleri fazlalık sanıp sildi. Hepsi git'ten geri geldi, denetim artık hiçbir dosyaya dokunmuyor. Ders: Karşılaştırılacak görseli etkileyen her şey çekimin kendisinden gelmeli, bakması gereken komut da yalnızca bakmalı.

**Aynı kapak iki makinede başka çıktı.** Kitabın kapakları burada çekiliyor, GitHub'da yeniden çekilip karşılaştırılıyor. Oradaki tarayıcı harfi tam piksele oturtuyor, yazının eni yarım piksel oynuyordu. 24 kapak eskimiş göründü. `ButtonGroup`un telefon kapağında iki buton burada yan yana, orada alt altaydı. Eşiği büyütmek gerçek değişikliği de gizlerdi. Çekim artık yuvarlamayı kapatıyor, 501 kapağın hepsi iki tarayıcıda nokta nokta aynı. Eşik %3'ten %1'e indi. `ButtonGroup`un örneği de ikonsuz oldu, dar telefonda yan yana duruyor.

**Komşusu olmayan markada paket derlenmedi.** `SceneCard` yan komşunun adını markanın çizimlerinden alır. Kerte ve Pırpır komşu çizmez, ad tipi hiçbir değeri kabul etmiyordu. Paketin içindeki örnek boş projede derlenince ortaya çıktı. Depodaki tip denetimi yalnızca TofyGo'nun çizimlerini gördüğü için geçiyordu. Çizimi olmayan markada artık her ad yazılabilir, ekranda komşunun yeri görünür. Şehirlerde aynı kural zaten vardı; yeni çizim türü eklerken üç markayla kurulum denenir.

**Kitapta açılan liste kesik çıktı.** Canlı örneğin çerçevesi kapağın boyunda, yaklaşık 190 pikseldi. Listeyi ya da onay penceresini açan okur ancak ilk satırı görüyordu. Çerçeve artık bir katman açılınca 520 piksele uzar ve öyle kalır. Denetim çerçevenin yüklendiğine bakıyordu, içinde bir şeye basmıyordu.

**Üç kapak eksik çekilmişti.** Tanıtım balonunun kapağında yalnızca balonun üst kenarı vardı, çünkü sabit duran parça sayfanın boyuna girmez. Açılış ekranı ince bir şeritti. Oyunun bekleme ekranında Tofy yoktu: çekim, başlığı görünce ekranı hazır sandı. Kapaklar tek tek değil, hepsi bir tabloda yan yana durunca göze çarptı.

**Sayfadan çıkarken hata yazıldı.** Örneğin genişlik tutamağı, yanında duracağı yeri bir gözlemciyle ölçer. Okur başka sayfaya geçerken tutamak ekrandan kalkıyor, gözlemci bir kez daha çalışıyor, olmayan tutamağın enini istiyordu. Ekranda bir şey bozulmuyor, tarayıcının konsolu 99 sayfada hata yazıyordu. Tek sayfa açan denemeler görmedi, sayfadan sayfaya geçen denetim buldu. Kütüphanenin kendi gözlemcilerine de bakıldı, hiçbirinde aynı yazım yok.

**Aynı cümle iki kez indi.** Tofy'nin duruşlarını anlatan yazılar hem çizim listesinde hem hareket listesinde yazılıydı. Tek bir oran isteyen `CharacterStage` bütün listeyi çekiyor, kütüphane sınırını 0,5 KB aşıyordu. Sınırı büyütmeden önce paketin içine modül modül bakıldı. Bileşenler artık cümlesiz listeyi okuyor (`characterClips`, `poseRatios`), kütüphane sınırın altında. Kural: sınır aşılınca önce ne indiğine bakılır.

**Şıkka basınca ekran kaydı.** Sonuç çubuğu gelince seçilen şık görünsün diye ekran kayıyordu. Şık zaten görünüyorken de 86 piksel kayıyor, çocuk nereye bastığını kaybediyordu. Ekran artık yalnızca çubuk şıkkı örtüyorsa, örttüğü kadar kayar. Dört telefon boyunda kayma sıfır ölçüldü.

**Genişlik "390" yazıyor, örnek 366 çıkıyordu.** Storybook'ta örneğin kenarındaki tutamak kendi yerini örneğin eninden alıyordu. Seçilen genişlik artık örneğin kendisidir, tutamak dışında durur.

**Eski seçenek yeni örnekte duruyordu.** `marks="emblem"` eski ekranlar kırılmasın diye duruyor, yeni ekranda kullanılmıyor. Canlı örnek ve kitap onu öbürleriyle yan yana gösteriyordu. Belge artık böyle değerleri `retired` ile bilir: çalışır, ama örnekte seçilmez.

**Kitap hızlı kaydırılınca hata yazdı.** Ekran okudukça kurulur, her geçiş tarayıcının kendi geçişiyle oynar. Yeni geçiş öncekini kesince tarayıcı bunu hata sayıyordu. Kesilen geçiş beklenen bir sonuçtur, artık öyle karşılanıyor.

**Uzun telefonda soru sahnesinden koptu.** Sahne kalan yeri alıyordu ama en çok kendi boyu kadar uzuyordu. 430 piksellik telefonda artan 110 piksel sahne ile sorunun arasında kaldı. 390 pikselde fark edilmiyordu. Sahne artık 4:3'e kadar uzuyor, on sahnenin kırpılmış hâline tek tek bakıldı. Kural: telefonun en küçüğü kadar en uzunu da denenir.

**Birleşen iki düzeltme lekeyi ezdi.** Safari için çizimin kutusu genişletildi, arkasındaki yuvarlak leke ovalleşti. Denemeler çizimin sığdığına bakıyordu, lekeye bakmıyordu. Kusuru göz buldu, deneme artık kutunun kare kaldığını ölçüyor.

**Alçak pencerede buton ekranın altında kaldı.** Tam ekran kutlamada Tofy'nin boyu pencerenin yarısıydı, cümle ile butona kalan yere bakmıyordu. 650 piksellik dizüstü penceresinde kutlamanın butonu 18, uzun beklemenin 42 piksel kesikti. Telefon ve tablet görüntülerinde kusur yoktu. Tofy artık kalan yere sığar, iki platformda alçak pencerelerle denenir. Kural: tam ekran düzen dizüstünün alçak penceresinde de denenir.

**Boş şerit şıkka dokunmayı yuttu.** Tofy'nin başı taşsın diye sonuç çubuğunun kutusu panelden 24 piksel uzundur. Firefox'taki deneme, yatay telefonda şıkkın alt sırasının bu görünmeyen şeridin altında kaldığını buldu. Şerit artık dokunuşu her zaman geçirir.

**Önizleme yana kaydı.** Tofy'nin çiziminin çevresi saydamdır, kalan yeri doldururken bu pay ekranın dışına taşar. Telefonda taşan çizim yer tutmaz, tarayıcıdaki önizlemede sayfayı yana kaydırıyordu. Sahne artık taşan payı kendi içinde sayar, yana taşma denetimi 13 hikâyede sıfır buluyor.

**Tofy'nin saçı kamera adasına değdi.** Ses sorusu ekranı bir `SafeAreaScreen` içinde durmaz, zeminini kendisi kaplar. Tofy büyüyüp kalan yeri doldurunca iPhone'da başı saatin hizasına çıktı. Tarayıcıda çentik olmadığı için hiçbir denetim görmedi, iPhone simülatörünün görüntüsü gösterdi. Tam ekran yüzey artık içeriği güvenli alanda tutar, iki platformda denemesi var. Kural: ekranı dolduran parça gerçek telefon görüntüsünde de okunur.

**Sıfır deneme "geçti" yazdı.** Bütün bileşenlere aynı soruları soran denetim, tanımadığı adı sessizce geçiyordu. Adı yanlış yazınca hiçbir şey denemedi ve yeşil yandı; sonundaki "0 deneme" okununca anlaşıldı. Artık tanımadığı adda durur, öbür iki denetim zaten böyleydi. Kural: denetimin yalnız sonucuna değil, kaç şeye baktığına da bakılır.

**Örnek yeniden yazılınca bileşenin kimliği düştü.** ScreenTransition'ın ilk örneği dört geçişi oynatır oldu. Kendisine verilen `testID`, `id` ve `className` değerlerini geçişe iletmiyordu. Bileşen doğruydu, okur örnekte onları deneyemezdi. Ortak soruları soran denetim iki platformda da söyledi.

**Parça taşındı, belgedeki işareti yerinde kaldı.** Öğretmenin yeni sınıfı artık katılma kodunu gösteriyor. Oradaki `EmptyState` rapor sekmesine geçti, belgesi onu eski yerinde aradı ve halkasız ekran gösterdi. Yolu artık yazılı. Kural: örnek ekrandan parça kalkınca `screen-ways.ts` de okunur.

**Aynı sayfa iki makinede iki ağırlıkta çıktı.** Kitabın bileşen duvarı yerelde 164, GitHub'da 350 KB ölçüldü. Chromium sıradaki resimleri bağlantının hızına göre 1250 ya da 2500 piksel önceden ister. Denetim artık her makinede ilk ekranı ve altındaki 1250 pikseli sayar, sınır aynı kaldı.

**Raf kendi ölçüsünü kovaladı.** Carousel kartın enini artık kabına göre hesaplıyor. Eni hemen yazınca sıranın boyu da değişti, onu izleyen gözlemci yeniden uyandı. Safari bunu döngü hatası diye bildirdi; yerel denetim yalnızca Chromium'da koşuyor ve orada kap hiç değişmiyordu. Ölçü artık bir sonraki çizimde yazılır. Kabı değiştiren test eski kodda düşüyor.

**Oyun, başka markada TofyGo'nun resmini gösterdi.** Hidden Objects ve raftaki film kartı çizimi doğrudan adıyla çağırıyordu. Kerte ve Pırpır kendi İstanbul'unu gösterebilirdi. Örnekler artık markanın kendi sahnesinden ve o sahnede gerçekten duran nesnelerden seçer.

**Şehir kutlamasında Tofy telefonda küçük kaldı.** Web'de Tofy damganın 1,2 katıydı, React Native'de 320 pikselde takılıyordu. İki görüntü yan yana konunca görüldü. Boyu artık iki platformda da damga veriyor, testi var.

**Sevinen Tofy yazının üstüne sıçradı.** Pasaportta Tofy'ye duruşu kadar yer ayrılmıştı, sıçrayışı kadar değil. Duran görüntüde kusur yoktu, kare kare filmde şehrin adı örtülüyordu. Yer artık çizimin kendi sıçrayışından ölçülür; markanın çizimi değişince pay da değişir.

**Kelime kartı örnekte sıfıra büzüldü.** WordCard'ın "Doğru" çiziminde kartlar 40 piksel kalmış, kelime ve resim görünmüyordu. Kartın içi genişliğini kabından alır; örneğin sırası da genişliğini karttan bekliyordu. Kartın artık kendi en küçük eni var, sahne satırın enini ölçüyor, belge denetimi eni kapanan parçada düşüyor.

**Belge okura iki türlü seslendi.** Bileşen sayfalarında 68, temel sayfalarda 19 cümle "sen" diyordu, kalanı "siz". Kural yazılıydı ama kimse saymıyordu. Metin denetimi artık "sen" biçimlerini arıyor.

**Safari harfin rengini beklemeden açtı.** Sonucun rengi, harf yuvasına inince gelen gecikmeli bir harekettir. Aynı katmanda ortak bir geçiş de vardı. Safari geçişi hareketin önüne koyar, Chromium koymaz: renk Safari'de harf daha yoldayken geliyordu. Geçiş o anda artık kapalı. Bütün stiller aynı kalıp için tarandı: bir de ses dalgasında var, orada beklenen bir an yok.

**Doğru örnek yarım duruyordu.** Tarih aralığı seçicinin "Doğru" çizimi dar bir karttaydı. Açık panel geniş düzenini kurdu, takvimin yarısı kartın dışında kaldı. Sayfa denetimi parçaların ve ölçülerin çizimine bakıyor, kuralların çizimine bakmıyordu. İki çizim artık alt alta geniş durur, denetim "Doğru" çizimde kesik yazı da arar.

**Halka düzeltmesi ölçerken işlemiyordu.** Belge, parçaların yerini bulurken bileşeni bir an saydam yapar. Yeni ölçü yalnızca görünen halkayı sayıyordu, o anda hiçbir halka görünmüyordu. Numara butonun halkasına 5 piksel bindi. Saydamlığa artık yalnızca parçanın kendi içinde bakılır.

**İki platform aynı raporu ayrı çizdi.** 1024 piksellik tablette öğretmenin raporu web'de iki, telefon kütüphanesinde tek sütundu. "Ekran geniş mi?" sorusu web'de pencereye, native'de en yakın kaba bakar; kap menü kadar dardır. Kural: örnek ekran genişliği kökünde bir kez sorar, parçalarına prop olarak verir.

**Belgedeki işaret yavaş cihazda gelmedi.** Bileşen sayfası, parçayı gerçek bir ekranın içinde halkayla gösterir. İki saniyede bulamazsa vazgeçiyordu. Yüklü makinede CoachMark işaretsiz kaldı, elle açınca işaret yerindeydi. Tek yolu olan parça artık on iki saniye beklenir.

**Numara butonun halkasına bindi.** Belgenin çizimi parçanın kutusuna bakıyordu, dinle butonunun halkası kutudan taşar. Göze görünmeyen, yalnızca ekran okuyucunun duyduğu parçaya da numara düşüyordu. Artık boyanan alanın hepsi sayılır, görünmeyen parça sayılmaz.

**Denemenin tip hatası depoya girdi.** Yeni deneme geçti, commit atıldı, tip denetimi sonra düştü: deneme koşucusu tiplere bakmaz. Kural: yeni denemeden sonra `tsc` de koşulur.

**İki Tofy birlikte göründü.** Oyun bitince sonuç çubuğunda bir Tofy durur, oyunlar sayfasının başlığına da bir Tofy geldi. Sayfa kayarken ikisi 280 milisaniye boyunca birlikte ekrandaydı. Akışı kare kare izleyen kabul denetimi yakaladı. Yeni ekranda karakter varsa giden ekrandaki eşi artık hemen çekilir. Kural: bir ekrana Tofy eklenince o ekrana gelen ve ondan giden yollar da izlenir.

**Telefon denemesi kalkan başlığı bekledi.** Ebeveyn raporu artık haftanın cümlesiyle açılıyor, Android denemesi eski "Tasks finished" başlığını iki dakika bekleyip düştü. Denemelerin beklediği söz, telefon açılmadan önce önizlemede de aranır.

**Gizlenen resim hâlâ yer kaplıyordu.** Sahne kartı dar kapta resmi `clip-path` ile gizliyordu. Göze görünmüyordu, ama içindekiler karttan taşıyor sayılıyordu. `overflow: hidden` ile kendi kutusunda kaldı.

**Uyumluluk sözü fazla genişti.** Sürüm notu "hiçbir ad kalkmadı" diyordu, 27 bileşen token'ı kalkmıştı. Bağımsız gözden geçirme iki sürümün token listelerini karşılaştırıp buldu. Not artık bileşen, prop ve işlev adları için söz veriyor, kalkan token'ları tek tek yazıyor.

**Kopyala butonunda iki söz yan yana duruyordu.** Buton "Copy class code" ile "Copied" yazısını aynı yerde üst üste tutar, basınca eni değişmez. Satırda daralan butonu düzeltirken ortak düzen ızgaradan satıra çevrildi. Bu düzeni kullanan kopyala butonuna bakılmadı: buton 209 yerine 300 piksel oldu. Üç tarayıcı motoru ve eskiyen kitap resimleri söyledi. Kural: ortak parçanın düzeni değişince onu kullanan bütün bileşenlere bakılır.

**Harfin sonucu ekran geçişinde erken geldi.** Harf, inişini bekleyeceği süreyi `--_way` adıyla dışarıdan okuyordu. Ekran geçişi aynı adı başka bir iş için kullanır. Geçişin içinde duran harfte süre geçersiz kaldı, renk beklemeden açıldı. Süre artık harfin kendisindedir. Kural: iç değişken, ilk değerini kendi öğesinde alır.

**Damga yumuşak inmiyordu.** Hareket token'ı süreyi ve eğriyi birlikte taşır, burada yalnızca süre isteyen özelliğe yazılmıştı. Tarayıcı satırı attı, damga bir karede indi. Değerleri tek tek okuyan `css-values` denemesi yakaladı; yerelde o an yalnızca bileşenin kendi testleri koşmuştu.

**İki deneme yalnızca Chromium'da geçiyordu.** Biri masaüstü Firefox'ta bulunmayan `TouchEvent` ile dokunuyordu. Öbürü Safari'de geçiş başlamadan sonucuna bakıyordu. Bileşenler doğruydu, denemeler düzeldi.

**Çizimi olmayan markada denemeler düştü.** Yeni marka paketi şehir sahnesi ve mola çizimi olmadan da kurulur. Yeni denemeler o çizimleri var sayıyordu. Artık çizim varsa çizimi, yoksa yerine duranı dener.

**Büyüyen Tofy yanındaki kelimeyi böldü.** 360 piksellik telefonda, %200 yazıda konuşma balonuna kalan yer "Istanbul?" için dar geldi. Web'de önce balon daralır, en uzun kelimesine inince Tofy yer verir. Telefonda yazı kelime sığana kadar küçülür.

**İki derleme ayrı görünüyordu, ikisi de doğruydu.** Kurulum denemesi, paketle kurulan ekranı kaynaktan derlenenle karşılaştırır. Damganın mürekkebi parmağın kâğıtta kaldığı süredir; iki basış birkaç milisaniye farklı sürünce iki koyuluk çıktı. Parmak artık mürekkep dolana kadar kalıyor.

**Storybook hiç açılmıyordu, denetimler geçiyordu.** Araç çubuğuna eklenen "Kitap" butonu kabuğu düşürdü, menünün yerine hata sayfası geldi. Kabuk JSX'i eski biçimde derler ve sayfada `React` adını arar. Hiçbir denetim görmedi, çünkü hepsi hikâyeyi çerçevesiz açıyordu. Bağımsız gözden geçirme buldu. Kabul denetimi artık her markanın iki kabuğunu kapıdan girerek açıyor.

**Pasaportun kapağı web'de açılmıyordu.** Kapak düz büyüyor, sonra tek karede yeni ekran geliyordu. Hareketi durdurup bakınca kare doğruydu, bu yüzden görülmedi. Chromium, karelerin içindeki `perspective(var(…))` değerini canlı oynatırken çizmiyor. Derinlik artık kitabın kendi özelliğinde durur. Yeni denetim ekranı filme alır ve aynı karede solda kapak, sağda sayfa arar.

**Araç çubuğundan seçilen marka eziliyordu.** Ekran boyunu çerçeveden, çerçeve de ekrandan alıyordu: ikisi de 240 pikselde kaldı. Tek başına açılan hikâyede çerçeve artık pencerenin kendisidir.

**Kitaba hata sayfasının resmi girdi.** Tofy sayfasının Storybook'taki adresi değişmişti, çeken betik eski adresi açtı. Gelen hata yazısı "Yap" ve "Yapma" resmi diye kaydedildi. Betik adresi artık iki sitenin ortak kuralından okuyor ve hata sayfasında duruyor.

**Kitabın resimleri eskimişti.** Ekranlar değişti, resimleri sona bırakıldı. Kitapta kaldırılan patiler duruyordu ve bunu söyleyen bir denetim yoktu. Yeni adım bütün kapakları bugünkü hâlleriyle karşılaştırır, eskiyeni adıyla yazar.

**Ekran okuyucu olmayan bir patiyi okuyordu.** Haftanın günleri tikli damgaya dönmüştü, cümle "pati izi" olarak kalmıştı. Çizim değişince okunan söz de aranır.

**Kalan yeri dolduran Tofy sayfayı boşuna uzattı.** Çizimin altında saydam bir pay vardır ve kutunun dışına taşar. Tofy sayfanın en altındaysa tarayıcı bu payı içerik sayıyor, sayfa 32 piksel kayıyordu. Pay artık sayfanın boyuna katılmıyor; testi önce düştü, sonra geçti.

**Ses sorusunda kelime ortasından bölündü.** Dar kartta karakter kendi enini koruyor, sütunu ve butonları karttan taşırıyordu. Karakter artık karta sığacak kadar küçülür. Belgenin parça çizimi de bölünen kelimeyi görür ve o ende durmaz.

**Vedada iki yarı saydam Tofy vardı.** Hareket azaltılmışken ekranlar birbirinin üstünde belirir ve iki ekranda da Tofy durur. Giden ekranınki artık hemen çekiliyor.

**Numara cevap gelince kayboldu.** "Parçaları göster" en çok yedi parça sayıyordu. Soru ekranına şehir kartı gelince yedi yer doldu, cevapla gelen çubuk şıkkın numarasını düşürdü. Sınır artık sekiz.

**Denetim saydam payı parça sandı.** Belge denetimi, numaraların gün sonunun üstüne bindiğini yazıyordu. Fotoğrafta numaralar dışarıdaydı: ölçülen, Tofy'nin görünmeyen kenarıydı. Ölçü artık görünen çizimden alınıyor.

**Ses erken sanıldı.** Harf artık uzağa kayıyor ve sesi yerine varınca geliyor. Stüdyo ise hareketin başını ölçüyor, 280 ms fark yazıyordu. Ölçtüğü an varış oldu: fark 22 ms.

**Ölçüm "taşma yok" dedi, başlık kesikti.** Storybook'un sayfa başlıklarında %200 yazıda kelime bölünüyor, ikinci "Aa" yarım kalıyordu. Sayısal denetim bunu görmedi: renkli şerit taşanı kestiği için sayfa taşmış sayılmıyordu. Görüntüyü açınca bulundu. Belge denetimi artık başlıktaki her kelimeye tek tek bakar. Eski derlemede 9 sayfada kusur buldu, düzeltmeden sonra 0.

**Kapalı klasör denetim dışında kalmıştı.** TypeScript nokta ile başlayan klasörü kendiliğinden atlıyor, `.storybook` hiç denetlenmemişti. Ayar dosyası açıkça yazılınca üç kusur çıktı. Biri, Storybook'un artık okumadığı bir ayardı.

**Bir kart bütün sesleri indiriyordu.** Kitabın ana sayfasındaki ses kartı tek damga sesi çalar. Oynatıcı ses açılınca uygulamanın bütün seslerini hazırlar, sayfa da hepsini alıyordu. Kart artık tek ses taşır ve onu basınca indirir: 14 KB. Üç sayfanın parçaları da tek pakette toplanmıştı, ana sayfa öbürlerini boşuna indiriyordu. Her sayfa kendi derlemesidir.

**İlk damgada kâğıt yarım sayfaydı.** Kâğıdın boyu o an çizilen damgalardan hesaplanıyordu. Çocuk ilk damgasını basmadan önce ekranda tek damga vardır: kâğıt bir satırdı, dokunulan yer ise iki satıra göre okunuyordu. Damga başka yere inebiliyor, basınca bütün sayfa kayıyordu. Denemelerin hepsi üç damgalı pasaportla yazılmıştı. Kâğıt artık bütün yerleri baştan tutar. Kural: bir yer hesabı, ilk ve tek öğeyle de denenir.

**Satırdaki buton kelimeyi böldü.** Yanındaki uzun yazıyla daralan buton "Con-tin-ue" yazıyordu. İçindeki kutunun kendi en küçük eni vardı; ızgara o sayıyı görünce kelimenin enini hesaba katmıyor. Buton artık ızgara değil, kendi satırında da en uzun kelimesinden dar olmaz.

**İçteki geçiş, dıştakiyle birlikte oynadı.** Karşılamadan pasaporta geçerken web'de ekran bir an bembeyaz kalıyordu. Geçişin kuralları içindeki her ekrana değiyordu, pasaportun kendi geçişi de onlara uyuyordu. Kurallar yalnızca kendi ekranlarına iner. Aynı turda bir kusur daha çıktı: yalnızca gelen sayfada bulunan alt menü yerinde duruyor, giden sayfanın butonunu örtüyordu. O menü artık sayfasıyla birlikte kayar.

**Telefonda yolda iki Tofy vardı.** Pasaporttan şehre yürürken geçişin Tofy'si ile giden sayfanınki aynı anda görünüyordu. Web bu denemeden yukarıdaki kusur sayesinde geçiyordu: içteki ekranı yanlışlıkla gizliyordu. Giden sayfanın Tofy'si artık iki platformda da yürüyüş başlayınca çekilir.

**Kalkan parmak damgayı kâğıtta bıraktı.** Basıp hemen bırakınca iki olay aynı çizime düşüyor, ikincisi eski hâli okuyordu. Kimin bastığı çizimi beklemeden tutuluyor. Telefon dönünce damganın eski yerinden kâğıdın dışına yol alması da burada düzeldi: yer değişince kayar, ekran değişince yeni yerinde bulunur.

**Biten hareket, bitmemiş sayıldı.** Pasaportun kapağı açılınca geçiş sona ermiyor, eski ekran altta kalıyordu. Geçiş "ekranda hareket kalmadı" olunca bitiyordu; son karesinde duran hareket ise tarayıcının listesinde kalır. Şimdi listede hareket olup olmadığına değil, hepsinin bitip bitmediğine bakılıyor.

**Gecenin altında ikinci bir Tofy vardı.** Geniş ekranda gün sonunun Tofy'si gecenin altında tam görünür duruyor, üstünde vedanın Tofy'si beliriyordu. Gözle görülmüyordu, "aynı anda tek Tofy" denemesi yakaladı. Gece ekranı örtünce giden ekran kalkıyor. Kural: örtülen ekran saklanmaz, kaldırılır.

**Telefonda pasaport başka yere kaydı.** Yol iki ayrı `translateY` ile yazılmıştı; Reanimated aynı adlı ikincisini ilkinin yerine koyuyor. Yol tek kaydırmada yazıldı. Kural: native dönüşüm dizisinde bir ad bir kez geçer.

**Öbür markada Tofy ekrandan kayboldu.** Damgadan sonra Tofy şehrin eşyasıyla durur. Pırpır'ın o şehir için pozu yok: bileşen olmayan pozu çizmeye çalışıyor, hareketi de gizliyordu. Çizilmemiş poz artık yok sayılır, karakter hareketiyle kalır. İki platformda denemesi var.

**Testler, yayınlanandan başka bir kodu deniyordu.** React Aria'nın kullanılmayan dalları yalnızca paket derlenirken ayıklanıyordu. Bileşen testleri ve Storybook ise ayıklanmamış hâli çalıştırıyordu: ayıklama bir şeyi bozsa hiçbiri düşmezdi. Ayıklama listesi tek dosyaya alındı, üçü de onu kullanıyor. Kural: derlemede değişen kod, denemede de değişmiş hâliyle koşar.

**Görsel ağırlığını ölçen denetim hep geçiyordu.** `content-length` başlığını okuyordu; yerel sunucu o başlığı hiç göndermez, toplam 0 çıkıyordu. Şimdi inen dosyanın kendisi ölçülüyor. Kural: üst sınır arayan ölçüm, sonucun sıfırdan büyük olduğunu da ister.

**Yolculuk haritası sağdan sola yazıda yana kaydı.** Duraklar soldan ölçülüyor ama hücrenin başına, yani sağa yaslanıyordu; harita 73 px taşıyordu. Harita bir çizimdir, yönü yazıyla değişmez: yerler artık her yazıda soldan başlar. Bütün hikâyeler iki yönde tarandı, başka taşma yok.

**Büyütülmüş kapta Tofy'nin başı kesildi.** Mikrofonun yanında kalan boşluk ekran pikseliyle ölçülüyor, figürün boyu kabın kendi pikseliyle yazılıyordu. Kap `zoom` ile büyüyünce ikisi ayrıldı. Ölçek hesaba girdi, testi var. Kural: `getBoundingClientRect` ile ölçülen boy, ölçeklenmiş kapta olduğu gibi yazılmaz.

**Sağdan sola yazıda butonların dokunma alanı yanlarına kaydı.** Alan `inset-inline-start: 50%` ile ortalanıyor, `translate(-50%)` ile geri çekiliyordu. Yazı yönü dönünce ilki yön değiştirir, ikincisi değiştirmez: alan butonun dışına çıktı ve sayfa 312 piksel taştı. Alan artık iki yana eşit taşan bir `inset` ile kurulur. Kural: mantıksal kenar ile fiziksel kaydırma aynı kutuda kullanılmaz.

**Üstteki şıkka basınca sayfa boşuna kaydı.** Tofy büyüyünce çubuğun üstünde ona ayrılan yer en büyük boya göre yazılmıştı: telefonda 77 piksel taşan Tofy için 168 piksel. Çubuğun altında kalmayan şık da kalıyor sanılıyor, sayfa 58 piksel kayıyor, ilerleme çubuğu ekrandan çıkıyordu. Taşan boy artık Tofy'nin kendi kutusundan ölçülür. Test eksik yeri arıyordu, fazlasını da arar oldu. Kural: "en az şu kadar" diyen denetim bir de "en çok" ister.

**Resmin kenarı oyuğun altından sızdı.** Dinle butonu sahnenin köşesindeki oyuğa oturuyor. Buton ile resim aynı pikseli ayrı ayrı yumuşattığı için aralarında ince bir çizgi görünüyordu; 126 en ve yoğunluk birleşiminin hepsinde vardı. Kırpma sahnenin kendi kutusuna alındı, oyuk bir piksel taşırıldı, aynı 126 ölçüm yinelendi. Kural: üst üste binen iki kenar kesirli yoğunlukta da ölçülür.

**Sonuç, harf yoldayken açıldı.** Uzağa giden harf artık yolda görünüyor ve sesi yerine varınca çalıyor. Oyunun sonuç çubuğu ise eski anda, basınca açılıyordu: göz çubuğa kayınca son harfin yerine değdiği görülmüyordu. Haberi uygulamaya ileten olay da inişi bekliyor; iki platformdaki aynı kod tek yerde toplandı. Kural: bir hareketin süresi değişince o hareketin ardından gelen her iş yeniden sıraya bakar.

**Yapışan başlığın içi, sayfayı boşuna kaydırdı.** Başlık ekranın üstünde kalınca tarayıcı, odaklanan satır arkada kalmasın diye sayfada pay bırakıyor. Aynı pay başlığın kendi butonuna da uygulandı: butona gelince sayfa 70 px kayıyordu. Yapışan parça payı kendi içi için geri veriyor. Kural: yapışan her parça iki yönden denenir, altından geçen satıra Tab ile gelince ve kendi butonuna gelince.

**Telefonda ikinci basış ilkinin yerini hatırladı.** Rapor çubuğuna basınca üstteki açık liste kapanıyor, basılan satır parmağın altında kalsın diye fark kadar kaydırılıyor. Ölçülen yer silinmediği için sonraki basış eski yeri kullandı ve ekran başa sıçradı. Tek basışlık deneme bunu görmedi. Kural: ölçüp saklayan her iş art arda iki kez denenir.

**Göz doğru gördü, kulak bitişik duydu.** Raporun butonunda ad ile sayı arasında yalnızca boşluk payı vardı. Ekran okuyucu "Words in context5" okuyordu. Araya görünmeyen ayraç kondu. Bunu axe değil, adın kendisini yazdıran deneme yakaladı.

**Listenin adı, listenin kendisini susturdu.** Silme penceresi gidecekleri tek tek yazıyordu: "3 stamps, 48 words, 6 reports". Ekran okuyucu ise yalnızca "What is deleted" diyordu. Pencerenin açıklaması listeyi gösteriyordu, listede de bir ad vardı; ad varsa tarayıcı içindekini okumaz. Uyarı penceresindeki liste artık adını yazmıyor. Korumayı kaldırınca denemenin düştüğü görüldü. Kural: açıklama olarak gösterilen öğede ad olmaz.

**Katlanan kart bir kare sıçrıyordu.** Form tek satıra inerken sayfa zıplıyor, giden ve gelen parça üst üste biniyor, telefonda giden form 355 px aşağıda beliriyordu. Başı ve sonu doğruydu, hata yalnızca ara karelerdeydi. Yerler hareketten önce ölçülüp sabitlendi, ara kareler iki platformda tek tek açılıp bakıldı.

**Deneme hata bulmadı, takıldı.** Telefondaki bir deneme iki React öğesini `toEqual` ile karşılaştırıyordu. Öğenin içinden bütün ağaca gidildiği için karşılaştırma dakikalar sürdü ve sonuç vermedi. Artık okunan adlar karşılaştırılıyor. Kural: denemede öğe değil, kullanıcının gördüğü ya da duyduğu şey karşılaştırılır.

**Kuralı ekran bozuyordu, bileşen değil.** "Yetişkin ekranında Tofy yok" kuralı on ekranda tutuyordu, öğretmenin ilk ziyaretinde ise tanıtım balonu Tofy'yi gösteriyordu. Balonun kendi testi geçiyordu, çünkü hiçbir test ona ekranın kimin için olduğunu sormuyordu. Tofy büyüyünce görüntüde göze çarptı. Balon artık kitleye bakıyor, iki platformda denemesi var. Kural: marka kuralı bileşenin içinde uygulanır, ekranı yazan kişinin hatırlamasına bırakılmaz.

**Deneme, geçişin içindeki ekranı geçiş sandı.** Patileri sayan deneme, patiyi hangi bileşenin içinde bulduysa işini o bileşenden okuyordu. Geçiş bileşeni bütün ekranı sardığı için karşılamanın kapağı "geçiş patisi" sayıldı ve deneme olmayan bir kusur yazdı. Artık patinin çizildiği yere bakıyor. Kural: yeni deneme önce kusurlu hâle, sonra düzgün hâle karşı koşar; ikisinde de doğru söylüyorsa kabul edilir.

## Son tur (25-28 Aralık)

**Denetledikten sonra dosyayı değiştiren adım.** `pnpm verify` önce üretilen dosyaların tazeliğine bakıyor, sonra boyları ölçüp `docs/boyutlar.json` dosyasına yazıyordu. Koruma 40 bayt büyüyünce kitabın performans sayfası bir ondalık geride kaldı, burada "geçti" yazdı, GitHub'da düştü. Ölçüm artık tazelikten önce koşuyor. Aynı dosya her işlemcide birkaç bayt farklı sıkıştığı için yazılı boy da ancak 0,1 KB'lık farkta değişiyor. Kural: dosya yazan adım, o dosyadan üretileni denetleyen adımdan önce gelir.

**Koruma, koruduğundan geniş bir şeye bakıyordu.** Ekrandan giden butona ikinci basışı durdurmak için `inert` olan her butonu durdurdum. Belge de çizimlerini `inert` tutar ve butonlarına kendisi basar: ses stüdyosunda anlar oynamadı, VideoPlayer kendi ekranında bulunamadı. Bileşen testleri geçti, çünkü hiçbiri belgeye bakmıyor. İki site denetimi GitHub'da düşürdü. Koruma artık yalnızca giden parçanın kendi işaretine bakıyor. Kural: ortak bir parça değişince belgenin denetimleri de burada koşar, sonra gönderilir.

**Sınırın tam üstünde bırakmak sınırı aşmaktır.** Kütüphane burada sınırın son baytındaydı, "tamam" yazıyordu. GitHub'ın makinesi aynı dosyayı birkaç bayt farklı sıkıştırdı ve gönderim düştü, yayın yarım saat gecikti. Sınır yükselmedi: React Aria'nın hiç çalışmayan eski liste toplayıcısı paketten çıktı, 1,1 KB pay kaldı. Kural: ölçü sınıra değiyorsa iş bitmemiştir, önce pay açılır.

**"Etkilenmedi" yazıp denemedim.** Web'de kapanan pencerede ikinci Enter'ı kapatınca sürüm notuna React Native'in bundan etkilenmediğini yazdım. Dayanağım, giden panelin dokunuşa kapalı olmasıydı. Klavye ve ekran okuyucu ise basışı dokunuşla yollamıyor. Denemeyi yazınca telefonda yedi parça düştü. Aynı tabloyu web'de koşunca sonuç çubuğu da düştü: iki Enter bir soruyu atlatabiliyordu. Kural: "etkilenmedi" de bir iddiadır, denenmeden yazılmaz. Bir hata tek parçada bulununca aynı deneme öbür parçalarda da koşar.

**Yayımladığım web paketi, gösterdiğim kütüphane değildi.** Paketlenirken sınıf ve değişken adları markanın önekini alır. Çeviri kuralı `ds-`den sonra harf arıyordu, `[class^='ds-']` seçicisini tanımadı: `box-sizing` ve odak halkası pakette hiç işlemedi. Aynı adımda `container: ds/inline-size` satırını lint kuralı sanıp çevirdi, geniş ekran düzenleri de düştü. Hata 25 Aralık'ta girdi ve 2.0.0 ile yayımlandı. Storybook, denetimler ve görsel karşılaştırma hep kaynağa baktığı için hiçbiri görmedi. Boş projenin ekran görüntüsüne bakınca gördüm. Artık kurulan paket her gönderimde kaynakla öğe öğe karşılaştırılıyor, pakette depodaki ad kalırsa paketleme duruyor. Kural: denetim, kullanıcının kurduğu dosyaya da bakar.

**İkinci kez düşen deneme de haklıydı.** Bir önceki hatanın denemesini yazınca o deneme de yük altında bir kez düştü. Açılışı beklemediğini görüp düzelttim ve geçtim sandım; yirmide bir yine düştü, pencere bu kez hiç kalkmıyordu. Nedeni denemede değil, dokunmatik cihazlardaydı: React Aria pencereyi ekran klavyesi için iki kare bekletiyor, o arada kapanan pencere görünmeden sayfada kalıyordu. Yükle şansa bırakmak yerine pencereyi açılışın her anında kapatınca her seferinde çıktı. Kural: düşen denemeyi susturan düzeltme, neden düştüğünü açıklamıyorsa düzeltme değildir.

**Bir kez düşen deneme gerçek bir hatayı gösterdi.** "Kapanırken ikinci Enter işi yinelemez" denemesi GitHub'da bir kez düştü, burada 120 koşuda ve yük altında hep geçti. "Şansa düştü" deyip yeniden koşturmak kolaydı. Koda bakınca pencerenin zamanında kalkacağına güvendiğimi gördüm; gecikme taklit edilince basış iki kez geçti. Artık basışı pencerenin kendisi durduruyor. Kural: bir kez düşen denemede önce kodun neye güvendiğine bakılır.

**Kısa süren hareketi sonradan aramak denemeyi şansa bırakır.** Firefox'ta bir koşu düştü: bağlantının kayışı 300 ms, deneme ona tuşun cevabı gelince bakıyordu. Cevap gecikince kayış bitmişti. Deneme artık tarayıcının `transitionrun` olayını dinliyor. Kural: hareketin başladığı olaydan okunur, o andaki hâlinden değil.

**Web'de doğru olan cümle telefonda yanlıştı.** Performans sayfası "hiçbir uygulama kütüphanenin tamamını indirmez" diyordu. Telefonun paketleyicisi kullanılmayan bileşeni atmaz: tek butonlu uygulamaya 1,2 MB kod ve 4,3 MB çizim giriyor. Telefonda bunu hiç ölçmemiştim. Kurulum denemesi artık her gönderimde ölçüyor. Kural: iki platformu anlatan sayfada her sayının nerede ölçüldüğü yazar.

**Deneme belgeyi değil kendi kopyasını izliyordu.** Boş telefon projesi denemesi `metro.config.js` dosyasını kendisi yazıyor ve geçiyordu. README'de o adım yoktu. Paketleri sürüm sayfasından README'yi izleyerek kurunca uygulama paketlenemedi. Deneme artık paketleri, Expo komutunu ve Metro ayarını README'den okuyor. Elle yazdığım ilk deneme de hatayı yutmuştu: çıktıyı süzünce komutun çıkış kodu kayboldu. Kural: kurulum denemesi, belgenin söylemediği hiçbir şeyi kendisi yapmaz.

**Canlı denetim, sitenin değil sunucunun kusurunda düştü.** Yayından hemen sonra GitHub Pages 1.760 istekten üçüne 503 verdi, her seferinde başka bir dosyaya. Dosyalar yerindeydi, ikinci istekte geldi. Denetim artık 5xx yanıtını en çok dört kez ister ve bunu yazar. Bilerek hata veren bir sunucuda denendi: geçici hata geçiyor, olmayan dosya ve hiç gelmeyen font yine düşürüyor. İlk yazdığım hâli hiç gelmeyen fontu kaçırıyordu, çünkü bekleyen istek bitmeden sayfayı kapatıyordu. Kural: sabırlı bir denetim, sabrının sınırında da denenir.

**Onay görüntüsünün kendisi yanlıştı.** Görsel karşılaştırma iki native hikâyede düştü, kodda değişen bir şey yoktu. Tarayıcı ekrandan uzun bir görüntüyü çekerken pencereyi bir an 1×1 piksele indiriyor. Kendini ölçen yazı o an küçülüyor, bir kare sonra düzeliyor, görüntü bazen arada kalıyor. Kare kodun referansı da böyle çekilmişti. Çeken araç o anı artık sayfaya duyurmuyor. Kural: karşılaştırma düşünce önce referansa bakılır, yeni referans da gözle görülmeden onaylanmaz.

**Yayını kusur değil süre durdurdu.** Öbür markaların site denetimi makineye göre 24 ile 30 dakika sürüyordu, sınır da 30 dakikaydı. Bir gönderim bu yüzden yayınlanmadı. Uzun denetimler artık birkaç makineye bölünüyor, toplamı aynı denetim. Kural: bir iş kendi süre sınırına yaklaşınca sınır uzatılmaz, iş bölünür.

**Canlı site denetimi istenenden azına bakıyordu.** Dört kapı yalnızca masaüstünde ve açık temada açılıyordu. Görev dosyası telefon eni, koyu mod ve ses de istiyor. Artık her kapı iki genişlikte açılır, görsel ve font sayılır, ses stüdyosundaki 42 an canlı adreste oynatılır.

**Yeşil yanan testin arkasındaki test kilitlendi.** Köke durum çubuğunu ekleyince onun testleri geçti, bütün testler koşunca dört dosya süre sınırına takıldı. Önce makinenin yüküne yordum, yanlıştı: tek başına da düştü. React Native'in durum çubuğu bekleyen işini modülde tutar. Sahte saatin işini gerçek saatle silmek Node'un kuyruğunu bozar ve sonraki test hiç bitmez. Aynı tuzak geliştiricinin testinde de çıkar, sık sorulanlara yazıldı. Kural: "yük altındaydı" sözü ölçülmeden söylenmez.

**Deneme düzeneği kusuru örtüyordu.** Android'de saat ve pil açık zeminde beyaz kalıyor, okunmuyordu. Hikâyelerin hepsinde doğruydu, çünkü rengi hikâyeleri çizen kendi kabım veriyordu. O kabı kullanmayan tek sayfanın görüntüsüne bakınca gördüm. Kitaptaki kök kodunu kopyalayan geliştirici de aynı şeyi görecekti. Rengi artık kütüphanenin kökü veriyor. Kural: deneme kabı kütüphanenin yapmadığı bir işi yapmaz.

**Sayı doğruydu, adı yanlıştı.** README'de "1.430 kontrast çifti, her biri dört modda ölçülür" yazıyordu. Doğrusu 371 çift ve 1.430 ölçüm. Sayı kaynaktan geliyordu, yanındaki söz elle yazılmıştı. İkon belgesinde de iki ikon eski sayı duruyordu. Kural: bir sayı nereden geliyorsa neyi saydığı da oradan yazılır.

**Zamanlayıcıya güvenmeyip saate de sorduk.** Tofy iki hareket arasında 400 ms nefes alır. Süre dolunca zamanlayıcı haber veriyor, kod bir de saate bakıyordu. İki sayaç aynı ana bakmaz: zamanlayıcı bir milisaniye erken çalınca karakter sıradaki hareketi hiç oynatmıyordu. Öbür markaların testinde bir kez düşen testi ölçünce gördüm. Kural: ara sıra düşen test yinelenip geçilmez, nedeni ölçülür.

**Sözleşme tek alanla denenmişti.** Formun zorunlu alan denetimini metin alanıyla yazdım, testi de onunla geçti. Sayı, tarih, saat, etiket ve liste alanlarında form boşken de gidiyordu. Bunu, örnek ekrana olmayan bir tarih yazıp hemen kaydedince gördüm. Kural: bütün alanların tuttuğu bir söz, bütün alanlara tek tabloda sorulur; adı olanla olmayan ayrı ayrı.

**Bizim tarayıcı kusuru örtüyordu.** Alçak ekranda takvim, seçili günü göstererek açılsın diye paneli kaydırdım ve test geçti. Safari ve Firefox'ta gün görünmüyordu. Panel ölçülürken bir an büyüyor; bu iki tarayıcı kaydırılan yeri unutuyor, Chromium hatırlıyor. İlk iki düzeltmem tahmindi, ikisi de tutmadı. Nedeni, ölçümü o tarayıcılarda koşunca gördüm. Kural: yalnızca bir tarayıcıda düşen test önce o tarayıcıda ölçülür, sonra düzeltilir.

**Kapanan pencere işi iki kez yaptı.** Pencere kapanırken içi boşalmasın diye son açık hâlini ekranda tuttum. Butonun işi de o hâlle birlikte kaldı: giderken ikinci kez basılınca iş yinelendi. Pencerenin kendi testi geçiyordu, bütün testler koşunca çıktı. Kural: bir parça ekranda bekletiliyorsa basılıp basılamadığı da sorulur.

**Tek başına doğru duran parça, komşusuyla bozuldu.** Her bileşen kendi sayfasında temizdi. Bir butonun yanına konunca metin alanı 40 piksele, bekleme satırı sıfıra indi. Bunu ancak bütün parçaları kullanan bir ekran yazınca gördük. Kural: bileşen yalnız başına değil, bir komşuyla da ölçülür.

**Dışarıdaki bileşenin ölçüsü içeriye sızdı.** Stil dosyalarındaki özel değişkenler iç içe bileşenlere miras kalır. Aynı kısa adı kullanan iki bileşenden içtekisi dıştakinin genişliğini aldı ve 466 piksel taştı. Kural: bileşen okuduğu her özel değişkeni önce kendi kökünde kurar. Artık bir deneme bunu bütün bileşenlerde arıyor.

**İçe aktarması unutulan bir satır yedi testi düşürdü.** Bir bileşene yeni bir ölçü ekledim, testini yazdım, koşturmadan öbür işe geçtim. Kural: kod değişince önce tip denetimi koşar, test ondan sonra yazılır.

**Belge yapmadığımız bir şeyi söylüyordu.** Duyuru şeridinin sayfası "kaydırınca sayfayla birlikte gider" diyordu, telefonda yerinde kalıyordu. Cümle web'e bakılarak yazılmıştı. Kural: davranış cümlesi iki platformda da denenmeden yazılmaz.

**Kırk birinci ses çalmadı.** Android emülatöründe markanın 54 ses dosyasını art arda açtım; 41. ve 42. açılmadı. Android bir uygulamaya 40 ses kanalı verir. Bıraktığımızı sandığımız oynatıcılar yalnızca listeden siliniyordu, kanalları açık kalıyordu. Testlerimiz bunu göremedi, çünkü sahte telefon `remove()` çağrısını bırakma sayıyordu. Kural: sahte cihazın her davranışı kitaplığın kaynağından okunur, adından tahmin edilmez.

**Görüntü ile ses iki ayrı saatle yürüyordu.** Tofy yürürken ayağı yere sesten önce basıyordu, bazen 50 ms. Ses, çizim yerine konunca kurulan bir zamanlayıcıdan sayılıyordu. Çizimin kendi saati ise kurulurken de işliyordu. Ses şimdi vuruşun çizildiği karede başlıyor. Kural: iki şey aynı anda olacaksa ikisi de aynı saatten okunur.

**Sahte saat gerçeğe dönünce çizim durdu.** Zaman çizgisi testlerinde ilk hareketten sonraki dokuz hareket hiç yürümedi. Ürün doğruydu. Test sahte saati, çizimin beklediği kare gelmeden kapatıyordu. Kural: test, kurduğu saati bırakmadan önce o saatle çalışan her şeyi durdurur.

**Eski önizleme yeni kusur gösterdi.** Bir sayfanın açılmamasını makinenin yüküne bağladık. Önizleme, eklentisi değişmeden önce açılmıştı ve eski kuralla çiziyordu. Kural: açılmayan sayfanın önce kendi hatası okunur; eklenti dosyası değişince önizleme yeniden başlatılır.

**Yeni denetim önce kusurlu derlemede koşar.** Ekran kartlarının küçük çizilmesini arayan kural önce resmin kutusunu ölçüyordu ve eski kusuru görmedi. Çizilen genişliği ölçünce on kartı yakaladı. Kural: denetim önce kusurun durduğu derlemede düşmeli, sonra yenisinde geçmelidir.

**Görünmeyen kopya kusur sanıldı.** Bölünen kelimeyi arayan kural, sayfada görünmeyen bir kopyayı da sayıyordu. Kural: bulgu rapora yazılmadan önce ekranda görülür.

**"Hiçbir ekranda yok" demek de bir iddiadır.** Örnek ekranlarda parçayı adıyla aramak yanıltıyordu: kullandığımız kitaplığın da `Popover` adlı bir parçası var. Kural: bir şeyin olmadığı, ikinci bir yolla da sınanır.

**Dar yerde daralan, butonun kendisiydi.** Bantta buton yazının hizasından başlasın diye verilen pay butonu sıkıştırıyor, kelimesini ortadan bölüyordu. Şimdi pay daralıyor. Kural: yer yetmeyince neyin küçüleceği baştan yazılır; okunan şey en son küçülür.

**Ortak dosyadaki düzeltme üç kez silindi.** İki kişi aynı dosyaya aynı anda yazınca sonra kaydeden öncekini sildi. Kural: ortak dosyaya küçük betikle, oku, değiştir, yaz diye girilir; ayrı iş ayrı işleve konur.

**Denetim hiçbir şeyi denetlemiyordu.** Stil dosyasındaki iç adlar kısaltılınca görünüş aynı mı diye her sayfayı iki kez çektim ve hepsi aynı çıktı. Sonuca "kısaltılan ad 0" yazmıştı: yanlış yazılmış bir kalıp bütün adları koruyordu. Kural: karşılaştırma, gerçekten fark yaratıp yaratmadığını da yazar; sıfırsa sonuç sayılmaz.

**Tarayıcının kendi balonu butonu örtüyordu.** Firefox testi "Save"e basıyor, form gitmiyordu. Testi üç kez yanlış yerden düzelttim: önce iletiyi, sonra hareketi bekledim. Sorun testte değildi. Firefox kendi hata balonunu, değer yazma olayından önce düzelmemişse açık bırakıyor. Kural: bekleme eklemek iki kez işe yaramadıysa sorun zamanda değildir.

**Bir dokunuş iki kez içeri soktu.** Şehir penceresinde hareketin bitişi ile dokunuş aynı ana denk gelince ekran iki kez açılıyordu. Yavaş bir makinedeki test bunu bir kez gösterdi. Kural: iki yoldan bitebilen her iş, bittiğini ilk satırında sorar.

**Ekran kaydı olmayan bir kusur gösterdi.** Yük altındaki bilgisayar, kayan alan ile açılan kutuyu iki ayrı kareden birleştirmişti. Aynı anı sayfanın içinden ölçünce ikisi birlikte gidiyordu. Kural: iki parçanın birlikte hareket edip etmediği görüntüden değil, sayfanın kendi saatinden okunur.

**Kapalı bir deneme, ürün değişince eskidi.** Kabul denemesi "ad yazılınca hata satırı kalkar" diyordu; satır artık kalıyor ve tik alıyor. Ürün doğruydu, deneme düştü. Kural: davranış değişince onu anlatan deneme aynı gün değişir.

**Yardım eden kural, işi biten parçada zarar verdi.** Alttan gelen çubuk basılan şıkkı örtmesin diye ekran onu yukarı kaydırıyor. Aynı kural sözü bitmiş mikrofona da uygulandı ve konuşma ekranı 205 px kaydı, kapatma butonu ekrandan çıktı. Kural: basılan şey görünür kalır, işi biten şey için ekran oynamaz.

**Ayrı ayrı doğru olan iki hareket üst üste bindi.** Sıralanan kartların her biri yeni yerine düzgün kayıyordu, ama yolun ortasında hepsi tek yığına giriyordu. Kural: listede hareket öğeye değil listeye bakılarak seçilir; birbirinin üstünden geçecek öğe kaymaz, yeni yerinde belirir.

**Yeri birden açılan ileti butonu parmağın altından kaçırdı.** İletinin belirmesi yumuşaktı, açtığı yer değildi. Kendi testinde yalnızca iletiye bakmıştım. Kural: gelen parçanın yanında, altında kalanın kaç piksel ve kaç karede oynadığı da ölçülür.

**Gizli çizim gerçek iş yapıyordu.** React Aria, kapalı listeyi de görünmeyen bir ağaçta bir kez çiziyor. Odağın döneceği yeri saklayan kod orada da çalıştı ve odağı sayfaya verdi. Kural: katmanın içindeki kod, katman açık değilse hiçbir şey saklamaz.

**İki platformda aynı ad, ayrı soru.** `useAtLeast` web'de pencereyi, native'de kabı soruyor. Ekranın düzenini menünün içinde seçince web'de yazı bir harflik sütuna indi, native doğru durdu. Kural: ekranın düzeni menünün ve geçişin dışında seçilir, iki platformda sekiz boyda görüntüye bakılır.

**Telefonda satır kendiliğinden daralmaz.** Şehir penceresi satırda kendi enini koruyor, yanındaki yazı sıfıra iniyordu. Tarayıcı bunu kendisi yaptığı için web'de görünmedi. Otuz sekiz parça aynı dar satırda ölçüldü, başka örneği çıkmadı. Kural: sabit enli her bileşen dar satırda, yanında uzun yazıyla ölçülür.

**Kaydırma payı olmayan boyda ölçüm hiçbir şey kanıtlamadı.** Yeni sorunun başından açılıp açılmadığına 480 px yükseklikte baktım, sorun görünmedi: ekran zaten kaymıyordu. 360 px'te yeni soru öncekinin kaydığı yerde açıldı. Kural: ölçüm, kusurun çıkabileceği bir düzende yapılır.

**`scrollIntoView` çerçevenin dışını da kaydırdı.** Haritadaki durağı ortaya getirirken belge sayfası da yerinden oynadı. Artık parça yalnızca kendi kayan kutusunda kaydırılır.

**Test, ilk kare çizilmeden ekranı değiştiriyordu.** Dört hareket testi bir koşuda geçti, sonrakinde düştü. Kapla birlikte gelen parça ile sonradan gelen parçayı ilk kare ayırıyor; hızlı makinede o kare daha gelmemişti. Test yardımcısı artık ilk kareyi bekler, çünkü çocuk da görmediği ekranı değiştiremez.

**Örneklerdeki butonlar süs olmuştu.** Belgede "Close", "Remove" ve "Bring it back" hiçbir şey yapmıyordu, çünkü örneğin durumu yoktu. Kural: canlı örnekteki her buton sonucunu gösterir; denetleyen kişi hepsine basar.

**Safari'de bütün testler tek satır yüzünden düştü.** Testler, çizmeden önce markanın fontlarını yüklüyor. Yedek font yalnızca bilgisayarda varsa yüklenir, Safari'de yoktu ve bekleyen satır hepsini durdurdu. Kural: olmayabilen bir şey, hepsi birden beklenenlerin arasına konmaz.

**Test tam sınırdaki sayıyı seçmişti.** Üç test burada geçti, GitHub'da öbür markalarda düştü. Aynı font orada 1 ile 2 piksel farklı ölçülüyor, kap da tam o kadar yer bırakıyordu. Kural: test sınırın iki yanında, uzağında durur ya da yazının enini kendisi ölçer.

**Ses adları değişti, kurulum denemesi eskisini aradı.** Paketteki dosyalara yeni ad verince yalnızca kodu taradım. Denemenin içinde elle yazılmış bir dosya yolu kalmıştı. Kural: ad değişince betiklerin içindeki yollar da aranır.

**İki ölçü aynı anda gelir sanmıştım.** Telefon önizlemesinde dizinin yeni eni, butonun ölçüsünden 11 ms sonra geliyor. Arada yapılan çizim dar ölçüyü eski geniş ekrana yazdı ve buton bir daha ölçülmedi. Yalnızca yük altında, beş denemede bir çıkıyordu. Denetçinin adımlarını aynı sırayla yineleyip her ölçümü yazdırınca göründü. Kural: ara sıra çıkan kusur "geçici" sayılmaz, sırası yakalanana kadar yinelenir.

**Tek başına Button büyümüştü, ben toplama bakıyordum.** Marka paketi ayrılınca logonun yolu, modülün başında çalışan bir hesap yüzünden her uygulamaya girdi. Kütüphanenin toplamı sınırın altındaydı, Button'ınki değildi. Kural: boyut değişince bütün sınırlar koşulur, yalnızca şüpheli olan değil.

**Yazı tipi inmeden ölçen testler yavaş makinede düştü.** Aynı üç test burada geçiyor, GitHub'da düşüyordu. Yazı önce yedek fontla çiziliyor, ölçü ondan alınıyordu. Artık test ekranı markanın fontları inince çizer.

**Hızlı makinede geçen hareket testi, yavaşında zamanı kaçırdı.** Test, hareketi durdurmadan önce odağı bekliyordu; o sırada hareket bitiyordu. Kural: önce hareket durdurulur, sonra beklenir.

**İlk ölçü kalıcı sanılmıştı.** Telefon ekranı açılırken ya da dönerken kap bir an sıfır ene iniyor. O an ölçülen yazı hep dar kaldı: "Mon" ortadan bölündü, buton yazısı yarı boyda durdu. Üç ayrı bileşende çıktı. Kural: ölçü ya eni sınırsız bir yerde alınır ya da kap değişince yeniden alınır; test önce dar, sonra geniş kapla koşar.

**%200 yazı denetimi yazıyı büyütmüyordu.** Native önizlemede ayar sayfa açılırken siliniyordu, denetim 821 hikâyede "sorun yok" dedi. Ayar düzelince gerçek kusurlar çıktı. Kural: denetçi neyi değiştirdiğini kendisi doğrular; yazı hiçbir hikâyede büyümezse düşer.

**Sayıyı sabit yazan test eskidi.** Üretilen dosyadaki süre ve renk sayısını elle yazmıştım, bir token eklenince test düştü. Belgede de "44 renk" yazıyordu. Kural: sayılan şey sabit yazılmaz; sayı gerekiyorsa kaynaktan okunur.

**Kısa nottan yazılan bulgu yanlış çıktı.** Üç bulgu satırını kendi özetimden yazdım, rapordaki ölçümle uyuşmuyordu. Kural: sayı, ölçümün kendisinden alınır.

**Kuru sandığım komut gerçekten çalıştı.** `--yaz` bayrağı olmayan bir betiği deneme diye koşturdum, dosyaları değiştirdi. Kaybolan iş olmadı. Kural: betiğin başı okunmadan "kuru koşu" denmez.

**Geçen denetim hiçbir şeyi ölçmüyormuş.** Native örnekler "yüzde 200 yazıda taşmıyor" diye geçiyordu. Oysa ayar sayfanın kök yazı boyunu değiştiriyor, native önizleme pikselle çiziyordu: ekranda tek harf büyümüyordu. Önizlemeye telefonun yazı boyunu verince 28 örnekte bölünen kelime ve taşan satır çıktı. Kural: bir denetim ilk kez geçince, ölçtüğü şeyin ekranda gerçekten değiştiğini gözle gör.

**Tek sütunda ölçülen kayma yanılttı.** Yeni başlık fontunun satır kaymasını ekranın tek bir sütununda ölçtüm; harfin eğik kenarına denk gelen sütun yanlış sayı verdi. Kural: hiza, yazının birçok yerinde ölçülür ve ortancası alınır.

**Eksik harf gözle görünmüyordu.** Pırpır'ın başlık fontunda Ş, ğ ve İ yoktu. Tarayıcı bu harfleri başka bir fontla tamamladığı için ekranda bir boşluk kalmadı, yalnızca ince duruyorlardı. Derleme artık fontun taşıdığı harfleri okuyor ve Türkçe harfi eksik olanı kabul etmiyor. Kural: font, ekrana bakarak değil, içindeki harf listesiyle denetlenir.

**Toplu test komutunun dışında kalan paket sessizce bozuldu.** Günlük test komutum çizim paketini koşmuyordu. Ayrıca denediğimde 23 test düştü. Bir kısmı gerçek kusurdu: telefon resimlerinde saydam çizgi, ilk yükte gereksiz kod. Kural: "bütün testler" diyen komut, depodaki test klasörlerini kendisi sayar.

**Kutunun eni aynı kaldı, içindeki değişti.** Buton grubu, sığıp sığmadığını kutunun boyu değişince ölçüyordu. Butonun yazısı uzayınca kutu aynı ende kaldı ve ölçü hiç yenilenmedi. Kural: ölçüm, kabın değil içindekinin değişmesine de bağlanır.

**Sıra bekleyen denetimler rastgele seçiliyordu.** Ağır komutlar aynı anda en çok üç tane koşuyor. Boşalan yeri kim kaparsa o giriyordu; kimi 38 dakika bekledi. Artık her bekleyen numara alıyor, sıra geliş sırasıyla işliyor.

**README'deki örnek kimsede çalışmazdı.** Kısa örnekler, yalnızca bu deponun içinde bilinen bir paket adını yazıyordu. Tip denetimi depoda koştuğu için geçti. Kitabın elle yazılan kodu ise hiç denetlenmiyordu; kancalar sayfası kaldırılmış bir işlevi anlatıyordu. Şimdi README'nin kodu boş projede açılıyor, kitaptaki her parça kütüphanenin tipleriyle derleniyor. Kural: kopyalanacak kod, kopyalayanın durduğu yerde denenir.

**Kılavuz eski sözcüklerle konuşuyordu.** Bileşenler "an" istemeye geçti, yazım kılavuzu hâlâ sesi ve titreşimi ayrı anlatıyordu. Denetim artık kılavuzun andığı her işlevi, bileşeni ve sınıfı kodda arıyor.

**Yuvarlak köşeli markada onay kutusu radyoya dönüştü.** Köşe kutunun yarısını geçince kare kalmıyor. Çocuk, biri çok seçimli öbürü tek seçimli iki kontrolü ayıramazdı. Köşe artık kutunun üçte birinde duruyor. Test de markanın sayısını beklemiyor, iki kontrolün ayrı biçimde durduğunu ölçüyor. Kural: sınırı olan ölçü, sınırıyla birlikte token olur.

**Hata cümlesi gelince buton kaydı.** Kopyalama başarısız olunca butonun yanına cümle geliyor. Buton satırın sonundaysa cümle onu itiyor, basılacak yer parmağın altından kaçıyor. Kelimeli butonda cümle alta indi; yalnızca ikonlu olanda sınır olarak yazıldı. Kural: sonradan gelen yazının yeri, basılan şeyi oynatmaz.

**Uydurma marka, gerçek kusurları buldu.** Pırpır'ın geniş kollu maskotu yazının üstüne bindi, döngüye giren geçişi şehir penceresini kilitledi. Kerte'nin renklerinde "doğru" kutusu sayfadan ayrılmadı. Hepsi TofyGo'da görünmüyordu, çünkü kod TofyGo'nun çizimine ve renklerine göre ayarlanmıştı. Kural: bir bileşen en az iki ayrı markayla çizilmeden bitmiş sayılmaz.

**Testler geçti, resim bozuktu.** Dar kartta çizimin arkasındaki daire elips oluyordu. Native'de resme `aspectRatio` verince bütün testler geçti ama daire upuzun bir hapa döndü: dosyanın kendi boyu öne geçiyor. Kare artık resmin kabındadır. Kural: boyuta dokunan değişikliğe testten sonra gözle bakılır.

**Ortak sandığımız sayı tek markanın sayısıydı.** Ses ile görüntü TofyGo'da 25 ms içindeydi, çünkü hareketler onun ses dosyasına bakılarak ayarlanmıştı. Kendi sesi olan Pırpır'da dört yer 28-80 ms ayrı düştü. Şimdi görüntünün vuruşu tek listede durur, sekerek oturan eğrinin değdiği yer markadan hesaplanır, sesi uymayan markada derleme durur. Kural: ortak kodda bir ölçü varsa nereden geldiği yazar ve ikinci markayla denenir.

**Seçili öge yeniden basılınca susuyordu.** Seçimin rengi ile basılı ton aynıydı; seçili çipe basınca hiçbir şey değişmiyordu. Gözle bakınca kolay kaçıyor, çünkü seçili hâl zaten renkli. Derleme artık her zeminin basılı tonunu kendi zemininden ayırt edilir mi diye ölçüyor ve Kerte'de iki yer daha buldu.

**Ses ile görüntü ayrı ayrı doğruydu, birlikte değildi.** Her bileşenin sesi ve hareketi kendi testinden geçiyordu. İkisi aynı zaman çizgisine konunca dört yer ayrı düştü: eşleşen kartlar 44 ms, "henüz değil" 100 ms, listedeki işaret bir nota, hızlı tanınan söz ise bütün bir ses kadar. Kural: iki kanalın testi, ikisini aynı saatle ölçer.

**Azaltılmış harekette bekleme kalmıştı.** Süreler sıfırlanıyor, gecikmeler kalıyordu: kutu hareketsiz ama 100 ms geç beliriyordu. Şimdi ikisi de sıfır.

**Düşen komutun nedeni görünmüyordu.** Paketleme betiği alt komutun yalnızca hata çıktısını yazıyordu; derleyici hatayı öbür çıktıya yazar. Artık ikisi de yazılıyor.

**Odak ikinci kutuya hiç gitmiyordu.** Native'de kutu kendi yerine yenisini koyunca hareket kütüphanesi değişen `ref`'i çağırmıyor. Ref artık hep aynı işlev, hangi kutuda durduğunu kendi içinde tutuyor.

**Marka adı bir kelimenin içinden çıktı.** Deneme markası Kerte depoya girince denetçi 22 yerde sızıntı buldu. Aradığı harfler `PickerTexts` adının içindeydi. Arama artık sözcük sınırına bakıyor ve bunun kendi testi var. Kural: ad arayan denetim, adı içinde taşıyan masum bir sözcükle de denenir.

**Sesin vurduğu yer yanlış yazılmıştı.** Titreşim, sesin başladığı an vuruyordu. Oysa görev sesinde damga 320, şehir sesinde 760 ms sonra iniyor. Vuruşlar artık dosyanın kendisinden ölçülüyor ve her sesin yanında yazıyor. Titreşim 25 ms'den fazla ayrılırsa derleme duruyor.

**İlk "yavaş çal" yavaş değildi.** Çocuk kelimeyi hiç dinlemeden yavaş isterse ses olağan hızda çalıyordu, çünkü hız yalnızca hazır oynatıcıya yazılıyordu. Kural: ayar, oynatıcı doğmadan önce istense de saklanır.

**Görünmeyen bir sayaç bütün harfleri yeniden çiziyordu.** SpellRow süreyi göstermese de her saniye baştan çiziliyordu. "Dokunulmadan geçen bir saniyede React çizmez" sorusu yakaladı. Sayaç kendi parçasına taşındı.

**Boşa geçen deneme.** Yeni denetçinin iki sorusu ilk koşuda bütün bileşenlerde geçti; menüler hiç açılmamıştı. Artık katman açılmazsa deneme düşüyor. Kural: deneme, baktığı şeyi gerçekten gördüğünü önce kanıtlar.

**Aynı değer değişiklik sayıldı.** "Yeniden çizince sayfa değişmesin" sorusu elli bileşeni suçladı. React giriş kutusunun `name` değerini her çizimde silip aynısını yazıyor. Denetçi artık özelliğin ilk ve son değerini karşılaştırıyor.

**Örnekteki saat sunucuda başka, tarayıcıda başkaydı.** İki belge örneği `Date.now()` kullanıyordu. Sunucuda çizilen sayfa tarayıcıda uyarı verirdi. Örnekler artık veritabanından gelen gibi sabit bir an yazıyor.

**Kitabın 35 görseli yeni adıyla yoktu.** Bileşenlerin ve örneklerin adı değişti, sayfalar yeni adı anıyordu, görseller eski adla duruyordu. Site ancak derlenirken, on dakika sonra düştü. Tazelik denetimi artık kitapta anılan her görselin dosyasını arıyor ve eksiği saniyede söylüyor. Kural: ad değişince o adı taşıyan dosyalar da listeye girer, yalnızca kod değil.

**Kendi "hepsi" komutum hepsini koşmuyordu.** Çizim, ikon, hareket ve kitap testleri listemde yoktu. Çizim paketinin ilk yükü 9.000 bayt sınırını 80 bayt aşmıştı ve bunu GitHub söyledi. Harf öbekleri artık yalnızca onları okuyan çekirdekte, marka paketinin ayrı bir girişinde. Kural: göndermeden önce `pnpm verify` içindeki adımlar koşulur, elle yazılmış bir liste değil.

**Safari motorunda bir test yanlış şeyi saydı.** Duran çubuğun hareketsiz olduğunu arıyordu; WebKit çubuğun boy değiştirirken yaptığı kısa geçişi de hareket sayıyor. Test artık yalnızca gidip gelen hareketi sayıyor.

**Kurulum yalnızca temiz makinede düştü.** Marka üreticisi hazır metinleri çekirdekten okuyor. Çekirdeğin bir uyarı işlevi de marka adını, yani üreticinin kendi çıktısını okur olmuş. Burada her dosya önceden üretildiği için görünmedi, GitHub'da üç koşu birden düştü. Zincir iki yerden kesildi: beceri adları ve sayı yardımcıları artık hiçbir şey içe aktarmayan iki dosyada. Yeni test, üreticinin okuduğu bütün dosyaları izliyor; ilk koşusunda ikinci zinciri o buldu. Kural: üretici kendi çıktısını okumaz.

**Yüz yirmi belge sayfası sessizce kayboldu.** Öbür markaların derlemesinde belge sayfası istemiyordum; koşulu Storybook'un `tags` satırına yazdım. Storybook o satırı çalıştırmaz, dosyadan okur. İfadeyi anlayamayınca bütün belgeyi bıraktı ve hiçbir hata vermedi. Yayından önce, başka bir şeyin görüntüsünü ararken gördüm. Koşul artık derleme ayarında duruyor. Kural: üretilen sitenin sayfa sayısı, bir önceki derlemeyle yan yana okunur.

**Denetçi kendi açtığı satırı suçladı.** "Ekranda dört kırmızı buton var" dedi, ekran görüntüsünde hiç yoktu. Dokunma alanını ölçerken öğeleri ortaya kaydırıyor, kaydırınca kapalı satırlar açılıyordu. Renge artık kaydırmadan önce bakılıyor. Kural: ölçüm, ölçtüğü şeyi değiştirmeden önce okunur.

**Testler yazılınca dört gerçek hata çıktı.** Kırmızı rol iki platforma elle eklenmişti ve gözle doğru görünüyordu. Aynı test iki pakette de koşunca telefondaki Checkbox'ın çocuk ekranında uyarmadığı, Toast'ın süreyi dinlemediği, ikonun iki satırda ortada durduğu ve kutuların kırılımı dış genişlikten aldığı görüldü. Kural: iki platforma giren her kuralın testi de iki platformda koşar.

**Kelime genişlikleri bir fontun sabitiydi.** Dar kartta yazıyı küçülten hesap, harflerin enini koddaki bir tablodan okuyordu. TofyGo'da doğruydu, başka fontlu bir markada kelime taşacaktı. Genişlikler artık markanın font dosyasından ölçülüyor.

## Son denemeler (24 Aralık, gece)

**Bir deneme yalnızca Firefox'ta düştü.** Rapor kartının butonu yerindeydi; Firefox kenarını 600 yerine 600,00002 ölçtü. Aynı kalıbı taşıyan üç deneme artık yarım piksel pay bırakıyor. Kural: konum karşılaştıran deneme yuvarlama payı bırakır.

**Öbür tarayıcılar son kodla koşmamıştı.** Yüzlerce görsel değişince GitHub dosya listesini kesiyor, iş akışı değişen paketi görmüyordu. Elle başlattım ve Firefox'taki düşüş böyle çıktı.

**Belirirken ölçülen yazı.** Safari motorunda bekleme ekranının yazısı düşük kontrastlı göründü. Yazı daha belirirken, yarı saydamken ölçülmüştü. Ortak yardımcı artık süren hareketin bitmesini bekliyor. Kural: kontrast yalnızca duran ekranda ölçülür.

**Şehirler bazen boş çekiliyordu.** Görsel karşılaştırma şehir penceresinde fark buldu; ilk açıklamam "makine yavaştı" oldu ve yanlıştı. Yerelde aynı fark aynı piksel sayısıyla çıktı. Fotoğraf aracı sayfayı bir an 1 × 1 piksele indiriyordu; pencere kendini çok dar sanıp şehirleri söküyor, sonra yeniden yüklüyordu. Kapalı bir sekmede de aynısı olurdu. Genişlik 0 gelince artık son karar durur, iki platformda da testi var. Boş görüntü bir referansa da girmişti, o yeniden çekildi. Kural: tek tük düşen denemeye "yavaşlık" demeden önce aynı hata yerelde aranır.

**iPhone'da kelime ikinci kez çalmıyordu.** Gerçek sesle dokunma denemesi iPhone'da ilk kez koştu ve orada düştü; Android'de geçiyordu. Kitaptaki ses kodu "başa sar" ile "çal" komutlarını peş peşe veriyordu. iPhone'da birincisi arka planda sürerken ikincisi hemen çalışıyor, sonda duran ses için boşa gidebiliyordu. Kod artık önce yerine varır, sonra çalar. iPhone gibi davranan bir sahteyle altı testi var, eski kod üçünden düşüyor. Kural: iki platformda aynı sırayla çalışan komut varsayılmaz, sözü biten komutun ardından öbürü verilir.

**O düzeltme Android'i susturdu.** Yeni kod, yer değiştirmeden önce çalıcının `isLoaded` özelliğine bakıyordu. Android bu özelliği ses bitince yanlış yapıyor, durum haberinde ise "yüklü" diyor. İkinci dinleme bu yüzden hiç başlamıyordu. Android turunu son kodla yeniden koşunca çıktı; birim testleri yalnızca iPhone'u taklit ettiği için geçiyordu. Yüklendiği artık bir kez akılda tutuluyor.

- *Kaynağı okurken bir kusur daha bulundu.* Android bitişte çalıcıyı durdurmuyor: biten ses ya da video geri alınınca ekran "durdu" derken kendiliğinden çalıyor. İki bağdaştırıcı da artık bitişte duraklatıyor. Ses senaryosuna bunu arayan adım eklendi; video cihazda denenmedi.
- *Efekt örneği çalıcı biriktiriyordu.* Ses sayfasındaki kod her efektte yeni bir çalıcı açıyor, hiçbirini bırakmıyordu; Expo da kendisi bırakmaz. Örnek artık ses bitince bırakıyor. Koddan okundu, cihazda ölçülmedi.
- *Kural:* bir telefon için yapılan düzeltme iki telefonda da koşulmadan bitmiş sayılmaz. Sahte çalıcı artık ikisini de taklit eder.

**iPhone'da düşen öbür dört senaryo denemenin hatasıydı.** Ekran görüntülerinde ürün doğruydu. iPhone konuşma balonunu "Tofy says: …" diye tek parça okur, kabın dışına kaymış satırı ekranda sayar, açık listenin arkasını okumaz, ekranın soluna kaymış ada dokunamaz. Senaryolar buna göre yazıldı. Kural: düşen senaryonun önce görüntüsüne bakılır, sonra ürün ya da deneme değişir.

**iPhone'da pasaportun damga sayısı başlıktan 13 pt yukarıda duruyordu.** iOS bir yazının taban çizgisini üst payını saymadan bildirir; başlığın kutusu ise Baloo 2 kırpılmasın diye üstten paylıdır. Aynı satırda `baseline` ile dizilen başlık bu yüzden aşağı kayıyordu, şehir penceresinin altındaki ad da 6 pt. Kutu artık yerleşimde pay kadar aşağıda duruyor, `top` onu yerine kaldırıyor: görünen yer ve boy aynı, bildirilen çizgi doğru. Hiçbir test düşmemişti, görüntüye bakınca bulundu.

**iPhone turu yarım kaldı, kod yüzünden değil.** Turun üç bölümünden biri hiç makine bulamadı: 636 hikâyenin 164'ü iPhone'da çizilmedi. Rapor bunu önce söylemiyordu, "472 hikâye hatasız" yazıyordu. Kural: bir sayı, bütünü yanında olmadan yazılmaz. GitHub `macos-26` ve `macos-15` makinelerini 15 dakikada veremeyip işi iptal etti. `macos-26-intel` geldi ama derlemenin 46. dakikasında sunucuyla bağlantısını yitirdi. Yeniden başlatmak için: `gh workflow run native.yml -f platform=iphone -f makine=macos-26`.

## Bağımsız tasarım eleştirisi (24 Aralık, gece)

Sistemi yapmayan bir ajan altı ekrana, 34 bileşene ve kitaba yalnızca görüntüden baktı: 10 üzerinden 7 verdi, 12 bulgu yazdı. Bir insan tasarımcı değildir. Bulgular düzeldi, iki öneri bilerek yapılmadı:

- **"Henüz değil" hareketinde uzanan pati, çocuk dokunana kadar dursun.** Marka kuralı bir kez oynayan her hareketin başladığı duruşta bitmesini istiyor. Azaltılmış harekette pati zaten duruyor.
- **Tofy'nin elindeki pasaportun kapağına pati konsun.** Tofy'yi yeniden çizmek yasak; bu marka ekibinin işi.

### Renk

**Koyu temada renkli kartlar çamura dönüyordu.** Sarı zeytin rengi, mercan bordo oluyordu. Renkli yüzeylerin hepsini aynı kuralla karartmıştım. Artık oda kararır, kart ışıklı kalır: renkli kart, balon ve sonuçlanan şık açık temanın rengini taşır, yalnızca bütün ekranı kaplayan zemin geceye döner. Kural: kontrastın geçmesi rengin güzel durduğunu göstermez, koyu temaya gözle de bakılır.

**Çizimin krem parçaları beyaz kartta siliniyordu.** Anahtarın halkası ve çayın buharı görünmüyordu; o ekranda resim cevabın kendisiydi. Çizime dokunulmaz, arkasına lila bir leke kondu.

**Kitabın görselleri lekeliydi.** Kayıplı sıkıştırma düz morun üstünde bulut, butonun kenarında gölge bırakıyordu. Gölgesiz bir markanın vitrini gölgeli görünüyordu. Görseller artık küçük paletli PNG'dir: renk tam, dosya hâlâ küçük.

**Işıklı kart kuralı ses çaları atladı.** Telefonda, koyu temada "Show the words" beyaz üstüne beyaz yazılıyordu. Kart ışıklı kalıyor, bileşenin kendi yazısı rengini kartın dışından alıyordu. GitHub'daki axe denetimi yakaladı. Yazı artık kartın renklerini okur, koyu temada bütün yazılarına bakan bir test var.

**Renk sayfasında 550 numaralı tonun adı okunmuyordu.** Orta tonların üstünde ne beyaz ne koyu yazı 4,5'i geçer. Adlar artık boya kartındaki gibi rengin altında yazar. Kitaptaki renk şeridi ayrı bir çizimdi, aynı hata orada da duruyordu. Kural: bir hata bulununca aynı bilgiyi gösteren öbür yerlere de bakılır.

### Yerleşim

**Soru ekranı kimsenin ekranıydı.** Logo kapanınca geriye mor bir buton kalıyordu. Dev izin parmakları artık dersin şehrine açılan pencerelerdir, şıklar ekrana yayılır.

**En büyük an en küçük kareydi.** Şehir damgasının kutlaması görev kutlamasından küçüktü, pasaportta damgalar telefonda 94 px kalıyordu. Damga artık yerinin onda dokuzunu doldurur.

**Söz ile resim tutmuyordu.** Karşılamada Tofy el sallarken "This is your passport." yazıyordu, pasaport daha yoktu. Kural: ekrandaki söz, o andaki kareyle birlikte okunur.

**Öğretmenin ana butonu üstteydi.** Alta alınca ikinci bir hata çıktı: iki yapışan çubuk üst üste biniyordu. Çubukları taşıyan kap artık kendisi yapışır.

**Çarpı içeriğin kenarında değildi, patiler kırıntı gibiydi.** Soru ekranının üst satırı iki bileşenle kuruluyordu, çarpı 20 px içeride kalıyordu. Satır artık tek bileşendir: `LessonProgress onClose`. Pati izleri de büyüdü.

**Koyu modun ilk örneğinin ortası boştu.** Eski bir butonun yeri kalmış, son şık kenara yapışmıştı. Testler geçiyordu, görüntüye bakınca göründü.

**Boş damganın patisi dar kapta küçülmüyordu.** Telefonda damga daralınca pati eski boyunda kalıyor, kesik çizgi inceliyordu. İki platformu yan yana koyunca göründü. Damga artık görünen boyunu ölçer.

**Kurulum denemesi eski ekranı kuruyordu.** Soru ekranına `city` eklenince denemenin kendi örneği derlenmedi. Belgedeki örnekler doğruydu, yalnız denemenin kabı eskiydi.

**Kitabın ana sayfasında üç ekran üç ayrı boydaydı.** Kapakların boyu içeriğe göre değişiyordu. Hepsi artık aynı boyda çekilir, uzun ekran kendi içinde kayar.

**Sayı, saydığı patiden 150 px uzaktaydı.** Rapor çubuğunda sayı sağ kenara yaslıydı. Artık son patinin yanında durur. Sıfırda çizgi yok, ikincil çubuğun kenarı yok.

## Son tur (24 Aralık, akşam)

**İki kat yazıda kelimeler ortadan bölünüyordu.** "Continu/e", "Wednes/day", "Flash/cards" gibi. Taşma olmadığı için hiçbir denetim görmedi. Dar telefon turunun 127 görüntüsüne tek tek bakınca gördüm. Denetçiye `word` kuralını ekledim; web'de 36 yer buldu. Neden hep aynıydı: esnek kutudaki yazıya `min-inline-size: 0` verilmişti, yazı yanındaki ikona yer açmak için kendi kelimesinden dar oluyordu. Artık yazı ya da yanındaki parça alta iner. Tek kelimelik ad da biraz küçülür, 15 px'in altına inmez. Kural: "taşmıyor" yetmez, kelimenin bütün kaldığı da ölçülür.

**Alttaki menünün dördüncü öğesi telefonda görünmüyordu.** İki kat yazıda dört öğe iki satıra iniyor, ikinci satır çubuğun dışına düşüyordu. Yoga, sarılan satırda taban genişlik 0 ise satırın bölündüğünü görmüyor. Telefon turu bu ekrana "hata yok" demişti, çünkü hiçbir şey çökmüyordu. Kural: turun sonucu görüntülere bakılmadan yazılmaz.

**Sonradan değişen `flexBasis` telefonda okunmuyordu.** Tam genişlikteki parça seçici ikinci satıra inince son parça satırı doldurmuyordu. React Native ilk düzenden sonra yeni tabanı kullanmıyor. Ölçüden gelen genişlik artık `width` ile verilir.

**Takvimin gün adları üst üste biniyordu.** İki kat yazıda "Mo…" diye kısalıyor, dar biçimde sayının üstüne biniyordu. Ad artık sütununa sığacak kadar küçülür.

**"14 ×" bir satırda, "6" öbür satırdaydı.** Ebeveyn kapısının sorusu ve "10 MB" gibi boylar da bölünüyordu. Sayı ile birimin arasına bölünmez boşluk kondu.

**Kutlamadaki buton kapalı gibi duruyordu.** Sistemi hiç görmemiş denekçi söyledi, ölçünce hak verdim: Passport zemininde ana butonun zemine kontrastı 2,11 idi. Kendi sınırımız 3. Kontrast listesi bu çifti hiç ölçmüyordu, o yüzden derleme durmadı. Ana dolgu bu yüzeyde zeminin tersine geçti, iki yeni çift listeye girdi. Kural: yüzey rengi değişiyorsa butonun zemine kontrastı da ölçülür.

**Telefon kapakları yetişkin yazı boyuyla çekilmişti.** Görsel betiği hikâyeden hikâyeye geçerken yalnızca temayı yeniliyordu. Yetişkin bir çizimden sonra gelen kapaklarda yazı bir boy küçük kaldı. Artık dört ayar da her geçişte baştan yazılır.

**Adım başlığı üç sütuna bölünmüştü.** Kurulum sayfasında "Uygulamayı `Root` ile açın" başlığı esnek kutuydu, içindeki kod ayrı sütuna düştü ve 320 px'te sayfa yana taştı. Sayfaya 1280 px'te bakıp geçmiştim, taşmayı GitHub'daki kitap denetimi buldu. Başlığın metni artık tek parçadır.

**Akış değişti, deneme eskisini bekledi.** İpucu ikinci yanlışa alınınca kabul yürüyüşü ve telefondaki dokunma senaryosu eski sözü aradı, ikisi de düştü. Kural: bir ekranın akışı değişince önce `scripts/acceptance.ts` ve `apps/mobile/touch/` aranır.

**Deneme kendi kaydırdığı sayfayı ölçtü.** Yatay telefonda "çubuk şıkkı örtüyor" diye düşen adımın önünde odak gezdiriliyordu; sayfayı kaydıran oydu. Ölçüm basışın hemen ardına alındı.

**Sığan kelime de küçülüyordu.** Kelimenin eni harf sayısıyla ve en geniş harfe göre hesaplanınca "Flashcards" kartta yeri varken yanındaki karttan küçük çıktı. Artık ince, orta ve geniş harfler ayrı tartılır. Hesap, tarayıcının ölçtüğü enle yirmi kelimede karşılaştırılır: hiçbirinde az değildir.

## Sistemi hiç görmemiş geliştirici (24 Aralık)

Kitaptan başka bir şey okumayan bir geliştirici yerine geçen ajan, web'de ve telefonda birer soru ekranı kurdu. Ekranlar çalıştı, ama yolda yanlış ve eksik yerler buldu. Bu ajan bir insan değildir; insanla deneme yapılmadı.

### Ses ve ipucu

**Dinle butonu gerçek sesle susuyordu.** Ekran kendi sesini `useAudio` ile çalınca dinle butonu "başka bir ses başladı" sanıp onu durduruyordu. Belgedeki örnek sessiz bir çalıcı kullandığı için kimse duymadı. Artık başlık ile çubuk aynı sesi paylaşır. Kural: sessiz örnek sesi kanıtlamaz, testte gerçek bir ses kapısı durur.

**"Show a hint" ipucunu kapatıyordu.** Çubuk ipucunu önerince ekrandaki ipucu gizleniyor, basınca iki ayrı "Show a hint" görünüyordu. Artık çubuk kapanır, ipucu şıkların altında açık gelir. Kural: bir butonun sözü, basınca olan şeyle karşılaştırılır.

**Olmayan ipucu öneriliyordu.** "Cevap" ekranı ikinci yanlışta ipucu vaat ediyor, hiçbir şey açmıyordu. Sesi olmayan soruda da çubuk "Listen" diyordu.

**Şıklar geniş ekranda zıplıyordu.** İçerik ortalandığı için ipucu gelince şıklar 65 px yukarı kayıyordu. Çocuk basacağı yeri arıyordu. Artık kıpırdamaz; akış dört ekran boyunda baştan sona yürütülüp yerleri ölçüldü. Yan tutulan telefonda ise ekran ipucuna iner.

### Kitap

**Telefon sekmesindeki dosya yolu telefonda çalışmıyordu.** Web'in `/audio/…` adresi olduğu gibi duruyordu. Artık `require` yazar. Aynı kural Storybook'ta, kitapta, yapay zekâ sunucusunda ve kurulum denemesinde tek işlevden gelir.

**Kurulum sayfası telefonu unutmuştu.** Expo projesinin açık temaya kilitli geldiği, mikrofon izninin kendiliğinden eklendiği ve sürüm aralıkları yazmıyordu. Tablodaki aralık artık paketin kendi dosyasından dolar.

**"Yalnızca kullandığınız ikon girer" telefonda doğru değildi.** Kütüphane ikonları kökten alıyordu, Metro da 225 ikonun hepsini koyuyordu. Derleme artık her ikonu kendi dosyasından alır. Küçük bir uygulama 139 KB hafifledi.

**Kancaların sayfası yoktu.** Dışa açık 29 kancanın çoğu kitapta hiç geçmiyordu. Artık her kancanın sayfada durduğunu bir test denetler.

### Android görüntüleri

**Açıklamalı liste satırı ekran boyu uzamıştı.** Öğlen yaptığım bir düzeltme web'de ve testlerde doğruydu, Android'de değildi. `width: 0` ile `minWidth: '100%'` yan yana gelince yazının boyu sıfır enle ölçülüyor. Tur "hata yok" dediği için görüntülere geç baktım; o arada paketler bu hatayla yenilendi. Kural: telefon turu bitince görüntüler önizlemeyle boy boy karşılaştırılır.

**Şehrin adı bölünüyordu.** Dar Android'de %200 yazıda "Istanb/ul" oldu. Ad artık sığana kadar küçülür.

**Kısa ses gözden kaçıyordu.** Telefondaki ses denemesi "çalıyor" yazısını arıyordu; üç saniyelik ses o ana kadar bitiyordu. Artık biten sesler sayılır.

### Denetim

**İç içe tema yalnızca Chromium'da deneniyordu.** 0003 üç tarayıcı sözü vermişti. Deneme artık Firefox'ta ve Safari'nin motorunda da koşar.

**Denetçi yuvarlamaya takıldı.** Safari'nin motoru 8 px'lik aralığı 7 ölçüyordu. Bir piksel pay verildi.

**Kitabın araması çok sözü bilmiyordu.** "Sekme", "düğme", "font", "ses çıkmıyor" yazan hiçbir şey bulamıyordu. Bileşenlerin Türkçe adı, sık sorulan sorular ve geliştiricinin yazacağı sözler artık aramada; testte de duruyor.

**Varsayılanı yazılınca başka davranan iki prop vardı.** `status="default"` "henüz değil" ikonu gösteriyordu, `maxColumns={Infinity}` ızgarayı bozuyordu. Bütün varsayılanlar bir kez açıkça yazılıp görüntüsü karşılaştırıldı.

## İkinci bağımsız denetim (24 Aralık)

Dört yeni denetçi 71 bulgu yazdı: native 16, ortak mantık 15, token ve üreticiler 12, belge ve kitap 28.

### Örnekler ve belge

**Örnek yayımlanmış, oynanmamıştı.** "İlk soru ekranı" derleniyor, ilk bakışta da çalışıyordu. Doğru cevaptan sonra "Next" hiçbir şey yapmıyor, ipucu da görünmüyordu. Tip denetimi ve ekran görüntüsü bunu yakalamaz. Kural: kopyalansın diye yazılan ekran, son sorusuna kadar oynanır.

**Kopyalanan kod eksikti.** Canlı örneğin altındaki kod, yazamadığı değeri sessizce atlıyordu; 39 sayfada zorunlu bir prop yoktu. Artık listeyi, nesneyi ve ikonu yazar, yazamadığını not eder. 104 örneğin kodu gerçek tiplerle derlendi. Kural: üretilen kod da derlenir.

**Eklenti, gösterilen kodu da çeviriyordu.** Storybook'un içe aktarmaları dosya yoluna çeviren eklentisi, bir kod kutusunun metnini de çevirmiş. Ses sayfası derleme makinesinin yolunu gösteriyordu. Artık yalnızca dosyanın başındaki satırlara bakar.

**Örnek yalnızca Expo'da derleniyordu.** Button örneği Expo'nun yönlendiricisini kullanıyordu. Düz React Native projesine kurunca ortaya çıktı. Kural: kurulum denemesi iki tür native projede koşar.

### Stil ve token

**Geçersiz satır sessizce atılıyordu.** `rotate` birimsiz sayı kabul etmez. Damga ve işaret tarifleri birimsiz token'ı olduğu gibi yazmıştı, tarayıcı satırı attı, damga dik bastı. `css-values.test.tsx` bütün stil satırlarında token'ı değeriyle çözer ve tarayıcıya sorar.

**Yastık zeminle aynı renkti.** Koyu temada Alert ve Banner'ın ikon yastığı kutunun zeminiyle aynı değere iniyordu. Yazının kontrastı ölçülüyordu, yastığınki değil. Artık o da testte.

**Okunmayan token birikmişti.** On iki bileşen token'ını hiçbir kod okumuyordu, 115 rolün açıklaması yoktu. İkisi de artık derlemeyi durdurur.

**Geliştirici uyarısı ürüne giriyordu.** Uyarıların Türkçe metinleri ürün paketinde yer tutuyordu. Kaynakta yalnızca `warnOnce` yazılır; derleme onu geliştirme koşulunun arkasına alır.

### Ölçmek ve görmek

**Görünmeyen başlık sayfayı genişletti.** Ekran okuyucu için gizlenen yazı, kaydırılan bir kutunun dışında konumlanıyor ve sayfayı yana taşırıyordu. Gizli yazı taşıyan kaydırma kutusu `position: relative` alır.

**Hâli taklit etme, stili çağır.** Hâller sayfası basılı görünümü elle çiziyordu, bileşen değişince ikisi ayrıldı. Artık bileşenin kendi stil kuralı çağrılır.

**Renk denemesi yazının kenarını ölçüyordu.** Yumuşatılmış harf kenarı ara renk verir. Ölçüm dolu alandan yapılır.

**Kod doğruyken iki Tofy görünüyordu.** Biri çıkarken öbürü giriyor, ikisi yaklaşık 100 ms yan yana duruyordu. Son kareye bakmak yetmez; ekrandaki Tofy her karede sayılır.

**Damga sayfayı 27 px genişletiyordu.** Basılmadan önce büyük duran damga, kutusundan taşıyordu. `contain: layout` taşmayı sayfaya geçirmez ve damgayı kesmez.

**Kapatma butonu içeriğe fazla yakındı.** Açılan panelde içeriğin ilk butonu, kapatma butonunun dokunma alanına giriyordu. Panel artık içeriği en az 8 px uzakta başlatır, `audit.ts` bunu ölçer.

**Firefox'ta test titriyordu.** Sekme tuşu test çerçevesinin dışına gidiyordu: çerçeve odağı hiç almamıştı. `test/render.tsx` önce odağı verir. Kural: titreyen test yeniden koşulmaz, nedeni bulunur.

### Alanlar ve telefon

**Silinen token telefonda okunuyordu.** Kullanılmayan token temizliği `safe-area-screen.room` değerini de sildi, native kaydırma onu okuduğu için kenar payları sayı olmaktan çıktı. Bir token silinmeden önce iki kütüphanenin kaynağı da aranır ve native tip denetimi koşulur.

**Üçüncü ref sessizce düştü.** Butona üçüncü bir `ref` verildi ama birleştiren işlev iki tane alıyordu; Popover ve menü butonunun yerini bulamazdı, jest testleri yine geçti. Tip denetimi yakaladı, iki ref'in aynı kutuyu gösterdiğini sınayan test eklendi. Testler yeşilken de tip denetimi koşulmadan iş bitmez.

**Tofy'nin yeri elle kaydırılarak bulunmadı.** Tofy bir boyda addan kaçınca öbür boyda ize basıyordu. Yol, Tofy'ye hep boş bir yer bırakacak biçimde çizildi ve genişlik, yazı boyu ve ad uzunluğu birlikte test edildi. Çakışma tek ekrana bakarak değil, bütün boyları deneyen bir testle çözülür.

**Form sıfırlanınca alan değişmiyordu.** Tarayıcı girişleri `reset` olayından sonra eski hâline döndürür; olayın içinde yapılan iş ezilir. React Aria da formu kendisi sıfırlayıp seçme sesini çaldırıyordu. Kural: sıfırlama işi olaydan bir adım sonra, tek ortak kancada yapılır.

**Çalıcıyı yayarak kopyalamak yöntemlerini düşürür.** `{...adapter}` yalnızca nesnenin kendi alanlarını alır, sınıftan gelen `play` ve `setRate` kaybolur. Örneklerimiz düz nesne olduğu için hiçbir test bunu görmedi. Kural: uygulamanın verdiği nesne kopyalanmaz, yöntemleri tek tek iletilir ve testte bir sınıf örneği de denenir.

**Uyarının koşulu ürün paketinde kalıyordu.** `if (koşul) warnOnce(…)` yazınca metin eleniyor ama koşul herkese iniyordu. Kural: koşul anahtarın önüne yazılır, `warnOnce(koşul && 'anahtar', '…')`, ikisi birlikte elenir.

## Bağımsız denetimden sonra (24 Aralık)

Üç bağımsız denetçi 86 bulgu yazdı. Düzeltirken öğrenilenler:

### Büyük yazı ve dar telefon

**Kelime ortadan bölünüyordu.** 320 px telefonda yüzde 200 yazıda "umbrel/la", "Pasapor/t" ve "passpor/t" görünüyordu. Taşma ölçümü bunu yakalamaz: bölünen kelime kutudan çıkmaz. Öğretilen kelime ve başlık artık en uzun kelime sığana kadar küçülür (`word-fit`). Alt menüde öğe en uzun kelimesinden dar olmaz, sığmayan öğe alt satıra iner. Kural: %200 yazıda yalnızca taşmaya değil, kelimenin bütün kaldığına da bakılır.

**Sütun yazıyla birlikte büyümüyordu.** Izgaranın sütunu piksel yazılmıştı; yazı iki katına çıkınca sütun aynı kaldı ve yazıyı ezdi. Yazı taşıyan genişliğin tokenına `com.tofygo.with-text` eklendi: CSS'e `rem` yazılır, native'de bileşen onu `fontScale` ile çarpar. Kural: içinde yazı duran bir genişlik yazının birimiyle ölçülür.

**Satırın boyunu hesaplamak yanıltıyordu.** Native'de satır boyunu `lineHeight * fontScale` diye buluyorduk. Android 14'ten beri büyük yazı doğrusal büyümez; hesap gerçek satırdan uzun çıkıyor, seçim kutusu yazının 9 dp altında duruyordu. Artık görünmeyen bir satır boyu telefona ölçtürür (`LineBox`, `BesideLine`). Kural: yazının boyu hesaplanmaz, ölçülür.

**Görünmeyen satırın boyu sıfırdı.** O satıra tek bir boşluk yazmıştım. Önizlemede tek satıra sıkışan boşluk yok sayıldı, bütün seçim kutuları yukarı kaydı; testler geçiyordu, görüntü gösterdi. Bölünmeyen boşluk yer tutar.

**Karşılamanın butonu ekranın dışındaydı.** Yatay telefonda (844 × 390) damga ve Tofy ekranı dolduruyor, "Press" görünmüyordu. Genişliğe bakan kırılım bunu göremez. `useAtLeast('md', 'height')` ekranın boyunu da sorar. Kural: ana buton yatay ve kısa telefonda da kaydırmadan görünür.

**Kutlama dizüstünde sığmıyordu.** 1280 × 720 ekranda başlık, Tofy ve buton için kaydırmak gerekiyordu. Çizimin saydam payı kırpıldı, boyu ekranın boyundan alındı.

**Sığma ölçülür, kırılım tahmin etmez.** Yatay seçenekler 480 px kırılımına bağlıydı. Yazının eni dile ve yazı boyuna göre değiştiği için bir satırda iki, altında bir seçenek kalabiliyordu. Artık dizi tek satırda ölçülür, sığan ilk görünüş seçilir. Ölçüye verilen yarım piksellik pay da hataydı: sığdı denen dizi 0,05 px yüzünden yine bölündü. Kural: içeriğe bağlı düzen ölçülür, payı toplama hatasından büyük olmaz.

**Kuralı uygularken yazıya da bak.** Menü öğelerinin arası 4'ten 8 px'e çıkınca 390 px'te "Pasaport" ikiye bölündü. Bütün testler geçiyordu, hatayı görüntü gösterdi. Yer çubuğun yan payından alındı, kelimenin tek satır kaldığı teste yazıldı. Kural: boşluk değişince en uzun Türkçe kelimeyle en dar telefona bakılır.

### Renk, yüzey ve işaret

**Yüksek kontrastta iki lila aynıydı.** Açık temanın yüksek kontrastında iki lila yüzey tek renge iniyordu, oyun kartının izi de koyuda mor-siyah görünüyordu. Kontrast ölçümü yazıya bakar, birbirine değen iki yüzeye bakmaz. Kural: yan yana duran iki yüzeyin ayrıldığı da teste yazılır.

**İz yazının altından boşluğa taşındı.** Dev pati izi bütün kartı kaplıyordu, uzun kelime onun üstüne düşüyordu. İzin kabı artık kartın boş kalan yeridir: yazı uzarsa kap daralır, iz küçülür ya da çizilmez. Kural: süs, yazının giremediği kendi yerinde durur.

**İşaret kartın enini yazının birimiyle ölçer.** "Henüz değil" sözü dar kartta ve yüzde 200 yazıda kartın öbür kenarından taşıyordu. Sınır px yerine `em` ile yazıldı; dar kart ve büyük yazı tek kuralla çözüldü.

**Aynı tonun içindeki kart.** Kâğıt ekrana kâğıt kart konunca kart görünmüyor, yalnızca 32 px'lik açıklanamayan bir girinti kalıyordu. Kural: yüzey tonunu bağlamla aşağı söyler, aynı tondaki kart zemin, köşe ve iç boşluk çizmez. Kendi zemini olan her kap bağlamı sıfırlar.

**Durum rengi seçimin üstüne biner, seçeneğin değil.** `correct` boş kutuları da yeşile çiziyordu, yanlış şık doğru görünüyordu. İlk denemede grup kuralı üzerine gelme ve kapalı renklerini de ezdi, bunu yeni test yakaladı. Kural: bir durumu sıfırlayan ikinci kural yazma, ilk kuralı daralt.

**Yüksek karşıtlıkta anlam tersine döndü.** Pati ve yıldızda dolu ile boş yalnızca dolgu rengiyle ayrılıyordu; saydam kenarlar da görünür olup her güne halka çizdi. Kural: durum dolgu ve çizgiyle ayrılır, yer tutmak için saydam kenar değil iç boşluk kullanılır, test `forced-colors` açıkken koşar.

### Klavye, dokunma ve okuyucu

**Çubuk kendi örttüğünü bildirir.** Alta yapışan çubuk Tab ile gelinen öğeyi örtüyordu. Belge payı uygulamanın vermesini istiyordu ve kimse vermiyordu. İlk çözüm yeni bir hata açtı: çubuğun kendi butonuna odaklanmak sayfayı kaydırdı. Kural: yer kaplayan bileşen bunu kendisi ölçer ve bildirir (`usePinned`), kullanana ödev bırakılmaz.

**Odak, yerinden sökülen güne verilmişti.** 320 px pencerede DatePicker açılınca odak seçili güne geçiyor, hemen ardından takvim dar biçime dönüyor ve o gün yok oluyordu. Testler 360 px'te kaldığı için bunu yalnızca görüntüdeki sarı çerçeve gösterdi. Kural: biçim değiştiren bileşen, sökülen parçadaki odağı yenisine kendisi devreder ve eşiğin iki yanı da denenir.

**Dokunma payını taşan parça ayırır.** Küçük çipin 48 px alanı görünen boyundan taşıyor, komşusuna giriyordu. Kural: dizi yalnızca boşluğu bilir, dokunma alanının yerini parça kendisi taşır.

**`aria-label` tek dillidir.** "Dinle: cat" adında "cat" Türkçe okunuyordu, çünkü öznitelik `lang` taşıyamaz. Kural: öğretilen kelime arayüz cümlesinin içindeyse ad görünmeyen yazıdan kurulur.

**Taşınan parça sayfayı da genişletiyordu.** Kaydırıcının dolgusu `transform` ile kayıyor, görünmeyen kısmı 390 px'te sayfayı yana kaydırıyordu. Raya `contain: layout` verildi. Kural: `transform` ile kayan parçanın kabı taşmayı kendi içinde tutar ve test sayfa genişliğini ölçer.

### Test ve araçlar

**Düşmeyen test bir şey kanıtlamaz.** Basılı tutulan Enter testi tuşu ikinci kez basıyor, tekrar üretmiyordu. ActivityRow testi eski kural geri konunca da geçti: seçilen genişlikler hatanın görüldüğü aralığın dışındaydı. Kural: düzeltme bir kez geri alınır; test o zaman kalmıyorsa henüz test değildir.

**Storybook eski dosyayı gösterdi.** Native Storybook yük altında değişen dosyaların eski hâlini sundu; denetim çoktan düzelmiş bir hatayı raporladı. Kural: görüntü kodla çelişiyorsa önce sunucunun verdiği dosyaya bakılır, sonra kod değiştirilir.

**React Native paketi web'in dosyalarını taşıyordu.** Metro parça ayırmaz: `loadMotion` gibi işlevler yüzünden web'in 3,7 MB hareket ve ses verisi uygulamaya giriyordu. `@tofygo/motion` ve `@tofygo/art` girişlerinde artık ayrı bir `react-native` yolu var. Kural: platforma özgü yükleyici, o platformun girişinde durur.

**Kitabın ana sayfası ürünü göstermiyordu.** İlk ekranda ürüne ait hiçbir görüntü yoktu, aynı iz on iki kez duruyordu ve mor zemindeki logo 2,06'ya 1 kontrasttaydı. Sayfa gerçek ekranlarla yeniden kuruldu. Kural: tanıtım sayfasına, sistemi hiç görmemiş biri gibi bakılır.

## Kalite kapısı GitHub'da ilk kez koşunca (24 Aralık)

- **Beş betik ve bir test yalnızca bu bilgisayarda çalışıyordu.** Tarayıcıyı `/opt/pw-browsers/chromium` yolunda arıyorlardı. Token testlerinin yedisi ve kitap denetimi GitHub'da düştü. Yol artık tek yerde (`scripts/lib/browser.ts`): hazır tarayıcı varsa o, yoksa Playwright'ınki açılır.
- **Düşen deneme günlükte görünmüyordu.** `pnpm verify` yalnızca son 40 satırı yazıyordu; o satırlar da özetti. Artık düşen denemeleri ve altındaki açıklamayı yazar. Bir paketin testi düşünce öbür paketlerinki de koşar.
- **Kitabın "bulunamadı" sayfası üç kırık bağlantı veriyordu.** Olmayan sayfanın Markdown hâline bağlanıyordu.
- **Kabul testi olmayan bir klasörü arıyordu.** `packages/tokens/src` bu bilgisayarda boş duruyordu; git boş klasör taşımaz.
- **Font denemesi makinenin kendi fontuna bağlıydı.** Satır sonuna tam denk gelen bir cümle, başka sürüm bir Arial'de üçüncü satıra iniyordu. Asıl kural duruyor: genişlik en çok %4 değişir. Satır değiştiren cümle en çok bir tane olabilir.
- **Belge sayfası yavaş bağlantıda odağı yine kaybediyordu.** Önlem ilk üç saniyeyle sınırlıydı. Çerçeveyi dinleyen satır ise hiç çalışmamıştı: `load` olayı pencereye ulaşmaz. Süre ve dinleme kaldırıldı; örnek artık kişi ona dokunana kadar odağı alamaz (`apps/docs/src/quiet-focus.ts`).
- **Kural:** Bir kapı, başka bir makinede koşana kadar kurulmuş sayılmaz.

**Eski saat yeni kaymayı bozuyordu.** Carousel, kaydırmanın durduğunu 120 ms'lik bir saatle anlar. Kart yeni durmuşken butona basılınca eski saat, yeni kaymanın ortasında doluyor ve hedefi siliyordu. Noktalar bir an önceki kartı gösteriyordu. Bu bilgisayarda hiç görünmedi, GitHub'ın yavaş makinesinde bir kez düştü. Rastgele düşen denemeyi yeniden koşturmak yerine olayların sırasını kare kare yazdırdım; artık aynı sırayı bilerek kuran bir deneme var. Kural: bir saat kuran iş, kendinden öncekinin saatini de durdurur.

## Uzun kelime, boş veri ve 99 öğe (24 Aralık)

- **Görev dosyasının istediği deneme hiç koşulmamıştı.** Uzun Türkçe etiketi ve %200 yazıyı deniyordum; bölünmeyen uzun kelimeyi, boş veriyi ve 99 öğeyi denememiştim. Kabul testine eklenince 320 px'te 50 bileşen hikâyesi taştı (web 34, native 16).
- **Web'de neden:** Tarayıcı bir kutuyu en uzun kelimesinden dar yapmaz. Yazı artık kökten bölünebilir (`overflow-wrap`), onu taşıyan ızgaralar `minmax(0, 1fr)` ile, esnek satırlar `min-inline-size: 0` ile daralabilir.
- **Native'de neden:** React Native'de satırdaki yazı kendiliğinden daralmaz. Toast, HiddenObject, Collapsible, ProgressBar ve durum ekranlarına üst sınır verildi.
- **Boş adım listesi native `Stepper`'ı çökertiyordu.** Web'de boş çiziliyordu. İkisi artık aynı davranıyor.
- **Önizleme cihazdan farklı davranıyordu.** React Native Web, yazıyı tarayıcı kuralıyla ölçüyor; 60 hikâye bu yüzden cihazda olmayan bir taşma gösteriyordu. `apps/docs-native/.storybook/yoga.css` önizlemeyi cihazın kuralına yaklaştırır.
- **Önlem:** `node scripts/acceptance.ts --only uzun` her bileşeni dört metinle, iki platformda dener.

## Görüntü karşılaştırması (24 Aralık)

Taşma düzeltmelerinden önceki ve sonraki derlemenin 1008 görüntüsü piksel piksel karşılaştırıldı. Testlerin görmediği dört şey çıktı:

- **Carousel geniş ekranda sondan geri çekiliyordu.** Son karta kaydırınca bileşen bir önceki kartı seçiyordu: kaydırma, son kart başa gelmeden biter ve kural bunu bilmiyordu. İki platformda düzeltildi, eski kuralla düşen testi yazıldı.
- **ThemeSwitch native'de "Automatic" kelimesini bölüyordu.** Yazının ölçüsü aşağı yuvarlanınca bir piksel eksik kalıyordu. Önizleme yazıyı kendiliğinden daralttığı için görünmemişti.
- **Kendi düzeltmem "Not yet" yazısını iki satıra indiriyordu.** Izgaradaki şıkta sonuca satırın yarısı veriliyordu.
- **Betiğin kendisi takılıyordu.** Ekranın altında kalan resim (`loading="lazy"`) çizilmeden `decode()` bitmez. Bekleme işareti de ilk saniyede bilerek görünmediği için aynı ekran iki türlü çekiliyordu. İkisi de betikte düzeltildi.

## Parça çizimleri (24 Aralık)

- **Beş sayfada çizim sıfır genişliğe inmişti, 13 sayfada numara eksikti.** Bileşen kendi boyuna büzülen bir kutuya konuyordu. Sahne artık kabını dolduruyor, belge isterse genişliğini yazıyor (`anatomy.width`).
- **Numaralar üst üste biniyor ya da çizimin dışına düşüyordu.** Yerleri artık hesaplanıyor (`apps/docs/src/doc/place.ts`). Kabul testi 744 numarayı iki genişlikte ölçüyor.
- **Panelde seçilen sayı bileşene yazı olarak gidiyordu.** `Heading.level` gibi yedi prop etkileniyordu.
- **Kaynaksız sayı.** Erişilebilirlik sayfasında renk körlüğü oranı yazıyordu; kaynağı yoktu ve yanlıştı. Kaldırıldı.

## Safari ve Firefox (24 Aralık)

- **Yalnızca Chromium'da denenen kütüphane.** Bütün web testleri GitHub'da Firefox ve WebKit ile koşuldu: 748 testten 9'u düştü. Üçü gerçek kusurdu, altısı testin tarayıcıya bağlı yazılmasıydı.
- **Safari `aspect-ratio` verilen kabı içeriğiyle uzatmıyor.** AspectRatio ve Image'da sığmayan yazı kesilirdi. Oranı artık içerideki boş parça taşıyor; satırın boyu oran ile yazıdan büyük olanıdır.
- **Firefox `auto-fill` sütunların en küçük genişliğini en büyük genişlikten hesaplıyor.** VisitedDays dar kapta 52 px taşıyordu. Kabın sütunu `minmax(0, 1fr)` oldu.
- **Testte düzelenler:** Playwright WebKit'te `hidden="until-found"` içeriği görünür sayıyor, Firefox `ClipboardEvent` kurucusunda `clipboardData` almıyor, WebKit'te sekme tuşu tek duraklı sayfadan çıkınca geri dönmüyor.
- **Önlem:** `.github/workflows/tarayicilar.yml` web testlerini ve bütün hikâyelerin denetimini Firefox ve WebKit'te koşar.

**Menü tuşu Mac'te ve Safari'de çalışmıyordu.** ContextMenu yalnızca tarayıcının `contextmenu` olayını dinliyordu; Safari `Shift + F10` için bu olayı vermez. Testler Chromium'da geçiyordu. Artık tuşu bileşen dinler. Kural: klavye işi, tarayıcının verdiği bir olaya bırakılıyorsa üç motorda da denenir.

**Firefox yarısı görünen öğeyi kaydırmıyordu.** Tab ile gelinen satırın altı, yapışan çubuğun arkasında kalıyordu. Çubuk artık bir kare sonra bakar ve öğeyi yerine kaydırır. Öbür tarayıcılarda iş kalmadığı için bir şey değişmez.

**Üç test yalnızca Chromium'da koşabiliyordu.** Yüksek karşıtlığı testten açan komut öbür tarayıcılarda yok. O testler artık açıkça atlanır (`canForceColors`). Kural: tarayıcıya özgü bir komut kullanan test, hangi tarayıcıda koştuğunu kendisi yazar.

**Aralık ölçümü Safari'de 7 px dedi, gerçek 8'di.** Kenar pikselin ortasına düşünce Safari o pikselin tamamını kutudan sayar. Denetçi artık bir sonraki tam pikselden başlar.

## Storybook'un menüsü ve paneli (24 Aralık)

- **Menü sırası yok sayılıyordu.** Storybook 11 sırayı `preview` içindeki `storySort` yerine `main` içindeki `storySorts` ayarından okur. Sıra `apps/docs/.storybook/order.ts` dosyasında.
- **Örneklerin altındaki panel `size`, `variant` gibi prop'ları tanımıyordu.** Tipler `core` paketinden geldiği için Storybook'un kendi okuyucusu göremiyordu. Bu yüzden adresteki `args` ve belgedeki telefon önizlemesi de bu değerleri almıyordu. Panel artık belgenin kullandığı prop verisinden doluyor (`arg-types.ts`).
- **Belge sayfası kendi ayarını kaybediyordu.** Sayfadaki telefon önizlemesi de bir Storybook'tur ve ayar olayını üst pencereye yollar. Sayfa o olayı kendisininki sanıp temayı, kitleyi ve platformu telefonunkine çeviriyordu. Artık olayın içeriğine değil, sayfanın kendi deposuna bakılıyor. Araç çubuğundaki web/native seçimi de belge sayfalarında geçerli.

## Belge sayfaları

**Üç bileşenin sayfası hiç yoktu.** Belge sayfaları web hikâyelerinden üretiliyor; yalnızca native olan `KeyboardAwareForm`, `PullToRefresh` ve `SwipeActions` bu yüzden ana Storybook'ta görünmüyordu. "120 bileşenin belgesi var" sözüm o ana kadar 117 için doğruydu. Sayfaları yazıldı. Kural: sayı sayılarak söylenir. `scripts/build-site.ts` artık matristeki her bileşenin sayfasını arar, eksik varsa durur.

**Belge sayfaları hiç denetlenmemişti.** Hikâyeleri dört modda denetliyordum, onları saran sayfaları değil. `scripts/audit-docs.ts` yazılınca 141 sayfanın 95'inde 119 bulgu çıktı: atlanan başlık sırası, büyük yazıda taşan listeler, klavyeyle kaydırılamayan kod kutuları, okunmayan renk etiketleri. Hepsi kaynağında düzeltildi. Kural: kullanıcının gördüğü her sayfa bir denetimden geçer.

- *Dev harf küçücüktü.* Yazı sayfasının kapağındaki "Aa" 240 yerine 36 px çiziliyordu: `font` kısaltması üstten gelen boyu eziyordu. Denetçi bunu göremez, görüntüye bakınca gördüm.

**Panel yanlış boyu seçili gösteriyordu.** Button sayfası `lg` çiziyor, prop panelinde `xs` seçili duruyordu. Varsayılanı kitleden gelen prop'un değeri belgede yazılı değildi. Artık `@default` etiketi zorunlu, `api.ts --described` eksik olanı yakalar.

**Örnekler çocuktan ad soruyordu.** İki form örneği "Your name" diye soruyordu ve çocuk görünümünde çiziliyordu. Bu, ilk kuralımıza aykırıydı. Metinler değişti; yetişkin ekranını anlatan kural çizimleri artık yetişkin kitlesiyle gösterilir.

**Kaybolan tıklama.** Web'de sayı alanına sınırı aşan bir sayı yazıp alttaki butona basınca, alandan çıkış cümlesi beliriyor, buton aşağı kayıyor ve tıklama boşa gidiyordu. Öbür yazı alanlarındaki aynı hatayı daha önce düzeltmiştim, `NumberInput` atlanmıştı. Kural: bir hata bulununca aynı kalıbı taşıyan bütün bileşenlere bakılır.

**Seçili satır açılışta görünmüyordu.** Native `Select` geniş pencerede listeyi seçili satıra kaydıramıyordu: kaydırma, panelin boyu belli olmadan çalışıyordu. Kaydırmayı artık panelin kendisi yapar.

- **Kural çiziminde büzülen bileşen.** Sahne içindekini ortalıyordu; kabına göre boylanan bileşenin (`container-type: inline-size`) kendi genişliği sıfırdır, bu yüzden ActionBar, LessonProgress, NavigationBar, Skeleton ve Select daralıp bozuluyordu. Sahneyi artık bileşen dolduruyor, yalnızca `center: true` olan küçük bileşen ortada duruyor.
- **Farkı görünmeyen kural.** Table ve Breadcrumbs dar sahnede iki yanda da aynı çiziliyordu. `wide: true` eklendi. Calendar'da fark yalnızca erişilebilir addaydı, duyulan cümle yazıldı. ScrollArea ve AspectRatio çizimleri neyi anlattığını göstermiyordu, yeniden çizildi. 367 kuralın iki yanı piksel piksel karşılaştırıldı.
- **ParentGate belgesi açılır açılmaz kapıyı açıyordu.** Parçalar bölümü `Open` hikâyesini, yani gerçek katmanı çiziyordu. `Overview` çizilir oldu.
- **Belge sayfası odağı örneğe kaptırıyordu** (Celebration, FeedbackBar, Toast, TofyStage, cevap ekranı). Bileşenler kendi ekranında odağı bilerek alır. Belge ilk üç saniyede, kullanıcı bir şeye dokunana kadar odağı geri bırakıyor. `audit-docs.ts` ikisini de denetliyor.
- **Tek başına duran Link kendi boyundaki kapta alt satıra iniyordu.** Yandan taşan 8 px'lik pay genişlikten düşülüyordu.
- **Telefonda cihaz çerçevesi 8 px sağa kayıyordu.** Çerçeve ızgarayla ortalandı.

## Telefonda denenirken

Bileşenler GitHub'daki Android emülatöründe ve iPhone simülatöründe çizildi. Aşağıdakilerin hiçbiri web önizlemesinde görünmüyordu. Son üçü dışında hepsi `packages/react-native` içinde düzeldi.

**iPhone'da her başlığın üstü kesikti.** "İstanbul" "Istanbul" görünüyordu, `i` harflerinin noktası yoktu. Baloo 2'nin kendi satırı yazı boyunun 1,6 katı, bizim başlık satırımız 1,1 ile 1,2 katı. Android ve tarayıcı aradaki farkı üstle alt arasında bölüyor, iPhone hepsini üstten kesiyor. Kural: başlık fontuyla yazılan yazı `useDisplayType()` alır.

**iPhone'da dış bağlantının oku cümlenin altına sarkıyordu.** Yazının içine konan parçayı Android taban çizgisine, iPhone satırın dibine oturtuyor. Ok artık iPhone'da aradaki fark kadar yukarı alınıyor (`useSunkenBy()`).

**Yazılar harf harf alt alta iniyordu.** Hizalı ya da yazısı kadar duran kapta `flex: 1` alan yazıya 0 genişlik kalıyor. Tarayıcı bunu kendisi toparlıyor, telefon toparlamıyor. Kural: yazı `flex: 1` değil `restOfRow` alır.

**Yazısı kadar durması gereken parçalar iki kenara geriliyordu.** Telefon `fit-content` değerini okuyor ama uygulamıyor. Kural: çip, etiket, bağlantı gibi parça `useFitItem()` alır.

**Uzun yazı ekranın sağından çıkıyordu.** Hizalı dizide sınır, ancak parçanın kendisinde yazılıysa işliyor. `useRowItem()` artık bunu da veriyor.

**Kart, ortalanmış bir dizinin içindeki dizide ekrandan taşıyordu.** Telefon, `width: '100%'` ile sayı olan bir `maxWidth` yan yana gelince yüzdeyi kaba göre değil o sayıya göre ölçüyor. MatchPair'in kelimeleri hiç görünmüyordu. Kural: kendi sınırı olan parça `useUpTo(sınır)` alır.

**Aynı yerde yazı alanları etiketleri kadar daralıyordu.** Tarayıcı girişe kendi enini veriyor, telefon vermiyor. Yazı alanı artık eni olan bir girişle başlıyor (`useRoomyInput()`).

**Düzeltirken yenisi çıktı: çipler görünmez oldu.** Taşmayı önleyen sınırı dizinin kendisine de yazmıştım. Yatay kayan alanda sekiz çipin yazısı 0 piksele indi. Testler geçiyordu, görüntüye bakınca bulundu. Sınır artık yalnızca hizalı dizide.

**Açılan hafıza taşı kendi gözünden taşıyordu.** Taşın iki yüzü üst üste durur; ikincisi `marginStart: '-100%'` ile kaydırılıyordu. Eni ile payı birbirini götürünce telefon "değişen bir şey yok" deyip yüzü ilk ölçüdeki eninde bırakıyor. Izgara kendi enini ölçüp daralınca açık taş yandakinin üstüne biniyordu; FlashCard da telefon yan çevrilince aynısını yapardı. Kural: üst üste binen parça kenar payıyla değil konumla (`start`) kaydırılır. Yerleşim denemem ağacı her seferinde baştan kurduğu için bunu göremiyordu, ekran görüntüsünde bulundu.

**Sığmayan buton alt satıra inmiyordu.** Satırda hem büyüyen hem daralan tek bir parça varsa telefon satırı bölmüyor, o parçayı eziyor. Kural: sarılan satırda büyüyen yazı `flexShrink: 0` ve `maxWidth: '100%'` alır.

**Panelin son satırı telefonun alt çubuğunda kalıyordu.** Ekranın içinden açılan Sheet, Dialog ve menü güvenli payı 0 okuyordu: `SafeAreaScreen` payı kendisi bırakıp içeriye sıfır bildiriyor, ama panel kendi penceresinde açılıyor. Kural: kendi penceresinde açılan parça payı `useWindowInsets()` ile okur.

**Carousel Android'de hep ilk karttan açılıyordu.** Android, kaydırma komutunu kartlar ekrana konmadan çalıştırıyor ve komut boşa gidiyor. iPhone'da sıra tersi. Kural: kaydırma, içeriğin boyu gelince istenir (`onContentSizeChange` ya da `onLayout`).

**Sığan menüde boydan boya gri çubuk vardı.** İçerik ile kutu arasındaki bir piksellik yuvarlama, Android'e "bu alan kayıyor" dedirtiyor. Kural: kaydırma çubuğu `useEdges` içindeki `scrolls` ile açılır.

**Menünün oku yukarıda kalıyordu.** Native'de biten hareketin son karesi, stilde `animationFillMode: 'none'` yoksa üstte duruyor.

**Dokunulan bir alanın adı yoktu.** ContextMenu'yü saran alan ekran okuyucuya adsız görünüyordu. Erişilebilirlik ağacının dökümü buldu.

**Mor ekranda saat ve pil zor okunuyordu.** Durum çubuğunun rengini uygulama temaya göre seçer: açık temada koyu. `tone="passport"` verilen `SafeAreaScreen` ise açık temada da koyu zemin çizer; Android'de saatin kontrastı 2,8'e 1 kalıyordu, beyazla 5,1'e 1. Kendi temasını kuran zeminde çubuğun rengini artık ekran verir.

**Combobox açılınca Android'de klavye gelmiyordu.** Arama kutusu odakta görünüyor, ama yazmak için ona bir daha dokunmak gerekiyordu. Android, açılan pencereye odağı bir an sonra verir ve o ana kadar istenen klavyeyi sessizce yok sayar. İlk düzeltme 300 ms bekleyip istiyordu; üç çalışmada geçti, dördüncüde emülatör yavaşladı ve klavye yine gelmedi. Android odağın geldiğini haber vermiyor, sabit bir bekleme de tahmindir. Artık klavye istenir, gelip gelmediğine bakılır, gelmediyse en çok iki kez daha istenir. Kural: panelin içindeki yazı alanı odağı `useTypeOnOpen()` ile alır. Dokunma denemesi paneli dört kez soğuk açıp klavyeye bakar.

**Combobox'ta oka uzanan parmak seçimi siliyordu.** Temizle butonunun dokunma alanı kendisinden geniştir ve native'de okun başladığı yerde bitiyordu. Aralık artık butonun kenarından değil dokunma alanının kenarından ölçülür, en az 8 dp'dir.

**Dar telefonda SegmentedControl’ün ikinci satırı altındakinin üstüne biniyordu.** 360 dp telefonda “Automatic” alt satıra iniyor, ama oluğun dışına çiziliyordu. Yoga satırı alt sınırlara göre böler, taşma var mı diye ise tabanların toplamına bakar. Tabanlar 0 olduğu için taşma görmüyor, her satırı bütün oluk kadar uzatıyordu. Emülatör 411 dp olduğu için turda hiçbir parça sarmadı; telefonun yerleşim motoru 360 dp’de çalıştırılınca bulundu. Kural: sarılan satırda parçanın tabanı kendi enidir.

**Dar telefonda video, kartının sağından taşıyordu.** Görüntü alanında 16:9 oran ile en küçük boy aynı kutudaydı. Boy 192’nin altına düşünce telefon boyu 192’ye çıkarıp eni orandan yeniden hesaplıyor, 312’lik kartta görüntü 341 oluyordu. Tarayıcı ene dokunmuyor. Kural: oran ile en küçük boy ayrı kutulara yazılır.

**En büyük pati dar kartta kabından genişti.** Web’de PawProgress kabına sığar, native’de eni ve boyu sayıydı: `xl` pati 360 dp telefonda kartın içinde 16 dp taşıyordu. Sınır dıştaki kutuya, oran içtekine yazıldı; ikisi aynı kutuda olunca telefon yalnızca eni küçültüyor.

**Altı iPhone görüntüsü önceki hikâyeyi gösteriyordu.** Hata veren bir hikâyeden sonra simülatörün ekranı 10-15 saniye donmuş, tur bu sürede üç hikâye geçip eski ekranı "çizildi" saymıştı. İki parçada altı görüntü böyle geçti; sayılar değil, görüntülere tek tek bakmak buldu. Neden donduğu bulunamadı. Tur artık önceki hikâyeyle birebir aynı kareyi hemen kabul etmez, aynı kalanı özette adıyla yazar.

**Android turunun bir parçasını baştan sona başka bir uygulamanın kutusu örtmüştü.** Emülatörün ana ekranı açılırken takılmış, Android "Pixel Launcher isn't responding" kutusunu bizim uygulamanın önüne koymuştu. 249 görüntü ve 41 erişilebilirlik ağacı böyle alındı, sayılar hepsine "çizildi" diyordu. `hide_error_dialogs` ayarı yeni kutuyu önlüyor, açık duranı kapatmıyor. Kutu artık iş başlarken kapatılır. Tur da her görüntüden sonra öndeki pencereye bakar: başkasınınsa kapatıp yeniden çeker, kapatamazsa hikâyeyi hatalı sayar. iPhone simülatörü öndeki pencereyi söylemez, orada görüntüye bakmak gerekir.

**Hikâyelerdeki HTML ve `toSorted` telefonda çöküyor.** Telefonda `<div>` yok, JavaScript motoru Hermes de `toSorted()` bilmiyor. Kural: örnek kod `[...liste].sort()` kullanır, kap `@tofygo/ui` ile çizilir. İkisini de artık makine yakalar: yeni dizi yöntemini tip denetimi, HTML etiketini lint.

## Paketler ve kalite kapısı

**"Yayındaki site" denemesi adından azını yapıyordu.** Yayından sonraki iş sayfaları yalnızca indiriyordu, hiçbirini tarayıcıda açmıyordu; betiği eksik bir Storybook da geçerdi. Raporu kapatırken işin günlüğünü okuyunca gördüm. Artık aynı iş kitabı ve iki Storybook'u tarayıcıda açar, kitabın sayfalarını dolaşır, soru ekranını açık adreste iki platformda oynar. Dosyaları eksik bir kopyada denendi ve düştü. Yeni işin özeti de ilk hâliyle "altı ekran" yazıyordu, oysa yalnızca soru ekranını oynamıştı; özet artık oynadığı ekranları tek tek sayar. Kural: bir denemenin adı ve özeti, gerçekten yaptığından fazlasını söylemez.

**"Derlendi" dedim, derlenmemişti.** İki Storybook'un yayın derlemesi hatayla durmuştu. Komut zincirinin sonunda başka bir komut vardı ve onun çıkış kodu 0'dı; ben onu okudum. Günlüğü açınca gördüm. Kural: çıkış kodu, sorulan komutun hemen ardından okunur. `scripts/build-site.ts` artık her derlemenin kodunu ayrı denetler.

- *Web:* Belgedeki kod kutusu bir CSS dosyasını metin olarak okuyordu, Vite onu gerçek stil sanıp küçültmeye çalışıyordu. Geliştirme sunucusunda görünmüyordu.
- *Native:* Paketlerin klasöründe `react-native-web` yoktu. Artık her içe aktarma uygulamanın tek kopyasına gider.

**Paket, tarayıcıda çalışmayacak bir satır taşıyordu.** React Aria'nın bir yardımcısı pakete `require('react')` ile giriyordu. Derleme uyarmıyordu. Kural: paket kendi testleriyle değil, boş bir projeye kurularak denenir (`pnpm test:install`).

**Her bileşen bütün metinleri taşıyordu.** İki dilin hazır metinleri tek nesneydi; tek buton 9,5 KB geliyordu. Metinler bileşen başına bölündü: buton 4,3 KB, soru ekranı 32,5 yerine 25,5 KB.

**Tarih kütüphanesi sekiz takvim getiriyordu.** Yalnızca miladi takvim kullanılıyor. Öbürleri derlemede ayıklandı.

**Boyut ölçen betik yanlış dosyayı sayıyordu.** Bütün bileşenler 4,4 KB çıkıyordu. Aynı sayının her satırda durması ele verdi: betik giriş yerine sonradan yüklenen parçayı okuyordu.

**Kurulum denemesi kendi kendini kilitledi.** Paketleri sunan sunucu ile kurulum aynı süreçteydi; kurulum sunucuyu durduruyor, sonra onu bekliyordu. Dokuz dakika boşa gitti. Kural: sunucusu aynı süreçte olan deneme hiçbir adımda bekletici çağrı kullanmaz, her adımın süresi sınırlıdır.

**Kurulan sayfanın çevresinde beyaz çerçeve vardı.** Tarayıcının 8 px sayfa payı sıfırlanmıyordu. Storybook kendi stiliyle kapattığı için görünmüyordu. Artık kitaplığın stili sıfır özgüllükle kapatır.

**Karışık sırayla açılan oyunlar sunucuda uyarı verdi.** MemoryTile ve SpellRow örneği her çizimde karıştırıyor; sunucunun ve tarayıcının sırası tutmuyor. Bileşenin değil örneğin özelliği. İki belgeye "sırayı veriyle birlikte gönderin" satırı eklendi.

**Belge stilinde eşleşmeyen seçici.** `:where(*, ::before, ::after)` içindeki sözde öğeler hiç eşleşmiyordu. Lint yakaladı.

**Toast testi makine doluyken düştü.** Süre 600 ms'ydi, fare üstüne gelmeden bildirim kapanıyordu. Süre ve bekleme üç katına çıktı.

## Ekranlar kurulurken

**Kod kutusu koyu temada boş görünüyordu.** Yazı rengi koyu temada koyulaşan bir token'dan geliyordu. Kod kutusu artık her zaman koyu temanın kendi renklerini kullanıyor. Görüntüye bakınca bulundu, hiçbir test yakalamamıştı.

**Uzun buton sayfayı 89 px taşırıyordu.** `PageHeader` içindeki yazılı buton, yazı %200 olunca ikinci satıra inmiyordu. Taşma denetimi öğretmen panelinde yakaladı, iki platformda düzeldi, testi yazıldı.

**Carousel kendiliğinden kayıyordu.** Pencere bir an daralıp eski boyuna dönünce kart yerinden oynuyordu. İlk düzeltme yetmedi: 40 denemenin 10'unda yine kaydı. Pencerenin `resize` olayı da dinlenince 40'ta 40 oldu.

**SegmentedControl yazıyı fontlar gelmeden ölçüyordu.** "Automatic" kenara dayanıyordu. Native önizleme artık fontları bekliyor. Uygulamada da ilk ekran fontlar yüklenince çizilmeli.

**Yan menü uzun sayfada yukarı kaçıyordu.** Menünün içi artık yerinde duruyor, testi yazıldı.

**Tam ekran durumlar içerikleri kadar kalıyordu.** `OfflineState` ve `DayDone` ekranı doldurmuyordu. Boyları artık `--tg-screen-height` değişkeninden geliyor, çerçeve içinde de doğru.

**Koyu temada menünün basılı satırı görünmüyordu.** Katman ile basılı ton aynıydı. Katmanın zemini kartla eşitlendi, seçim için ayrı bir ton (`surface.lifted`) eklendi.

**Kapıda aynı soru iki kez geliyordu.** Yanlış cevaptan sonra `ParentGate` aynı çarpmayı sorabiliyordu. Yeni soru artık öncekinden farklı.

**Yeni soruda eski cevap kalıyordu.** `useAnswerFlow` yeni soruyu anlamıyordu, ekranın `key` vermesi gerekiyordu. `questionId` değişince akış kendisi baştan başlıyor.

**Kap olan bileşen ızgarayı taşırıyordu.** Kapsayıcı sorgusu kullanan bileşen, kabı daralınca küçülmüyordu. Kural: kap olan web bileşeni `min-inline-size: 0` alır.

**Aynı mantık iki pakette ayrı ayrı duruyordu.** Beş dosya birebir kopyaydı. Hepsi `core` paketine taşındı.

**Matris dosyası baştan biçimlendi.** Bir betik 120 satırı alt alta dizdi, fark okunmaz oldu. Geri alındı. Kural: matriste metin değiştirilir, dosya yeniden yazdırılmaz.

**Denetçinin kendi hataları.**

- Sayfa geç açılınca denetim çöküyordu. Artık üç kez deniyor.
- Beliren yazıda kontrast hatası veriyordu. Artık hareketin bitmesini bekleyip yeniden bakıyor.

**Belge sayfalarında gözle bulunanlar.** Renk sayfası 390 px'te 12 px, başlangıç sayfası 1280 px'te 232 px taşıyordu. Kopyala butonu kod satırını kapatıyordu. Telefonda tablo kesiliyordu. Hepsi düzeldi, 15 sayfada taşma sıfır.

**Storybook'un ayar adı benimkiyle çakıştı.** Yeni sürüm `vision` adlı ayarı kendisi kullanıyor. Renk görüşü ayarının adı `sight` oldu.

## Bileşenler yazılırken

**Aynı hata üç yerde: hareket bitince bırakmıyordu.** Beliren parçaların CSS hareketi `both` ile yazılmıştı. Hareket bitse bile parça üstünde duruyor, testler "hareket sürüyor" sanıp bekliyordu. Hepsi `backwards` oldu. Kural: beliren parçada `both` yok, yalnızca kapanan parçada son kare tutulur.

**Etiketli ikon iPhone'da okunmuyordu.** Native `Icon`, adı verilince `role="img"` alıyordu ama `accessible` değildi; VoiceOver onu atlardı. Yeni test buldu. Kural: `role` tek başına yetmez, testte `getByRole` ile bulunabilmeli.

**Tarayıcı kare içindeki değişkeni okumuyor.** Chromium, `@keyframes` içindeki `animation-timing-function: var(--…)` satırını sessizce yok sayıyor. Eğriler artık derlemede yerine yazılıyor ve test, tarayıcının okuduğu eğriyi token'la karşılaştırıyor.

**Tofy bir an kayboluyordu.** Bir hareketten öbürüne geçerken yeni dosya çizilene kadar yaklaşık 150 ms boşluk vardı. Önceki kare artık yenisi çizilene kadar yerinde duruyor.

**Pati dosyalarının ölçeği bileşenden farklıydı.** Lottie dosyası parmağı yüzde 108 büyütüyordu, bileşen 112. Sabitler token'lara eşitlendi, testi yazıldı.

**Arka arkaya gelen iki değerden biri kayboluyordu.** `useControllableState` ikinci değeri eski değerle karşılaştırıyordu. Son değer artık anında saklanıyor; Slider'ı hızlı sürüklerken çıktı.

**Gizli girişler sayfayı taşırıyordu.** Slider'ın 48 px'lik görünmeyen girişi sayfayı 24 px, Tabs satırının eksi payı 8 px genişletiyordu. Leeward'daki "360 px'te taşma yaratan gizli metin" hatasının aynısı. Taşma denetimi yakaladı.

**Kimlikte boşluk vardı.** "New York" adlı sekmenin `aria-controls` bağı kopuyordu. Kimlikler artık sıra numarasından üretiliyor.

**Dokunma alanı yanlış ölçülüyordu.** Denetçi, alanın yalnızca ortadan iki yana eşit büyüdüğünü varsayıyordu. Kenara yaslı butonlarda yanlış alarm verdi. Artık iki yönün toplamı ölçülüyor.

**Yanlış cümleler, doğru testler.**

- *Toast'un "yukarı it" hareketi hiç oynamıyordu.* Testin hatası sanmıştım, kodun da hatasıymış.
- *Kendi raporumda sayı yanlıştı.* Oynatıcı kararına "12 ölçümün 11'inde" yazmıştım, doğrusu altı karşılaştırmanın beşi. Kural: sayı, çıktının yanına konup yeniden sayılır.

**Koyu modda yüzeyler birbirinin aynıydı.** Kâğıt, sarı, yeşil ve mercan tek mora, doğru şık da boş şıkkın zeminine düşüyordu. Kontrast ölçümü geçti, çünkü her çifti tek tek ölçer; iki yüzeyin birbirinden ayrılıp ayrılmadığına bakmaz. Bağımsız denetçi görüntüde gördü. Her yüzeyin artık kendi gece tonu var.

**Klavyeyle açılan katmanda odak görünmüyordu.** Panel açılınca odak içeri giriyor ama halkası çizilmiyordu. Klavyeyle açıldıysa halka artık görünüyor.

**Tooltip fareyle üstüne gidince kapanıyordu.** Balonun kendisi de tetikleyicinin parçası sayılıyor (WCAG 1.4.13).

**Ortak token dosyaları commit dışında kalmıştı.** Gönderme betiği dosyayı bileşenin adıyla arıyordu, ortak dosyaların adı başkaydı. Depoyu sıfırdan kuran biri derleyemezdi. Kural: her dalganın sonunda `git status` boş olmalı.

## Keşif

**Doğru sayı, yanlış ad.** Onay sayfası "çocuğun soru ekranı 38 KB" diyordu. Sayı doğruydu, ama ölçülen ekran değil, altı çıplak bileşendi. Şıklar, geri bildirim çubuğu ve Tofy içinde yoktu; tamamı için tahmin 48 KB. Koyduğum 45 KB sınırı ilk günden aşılacaktı. Aynı incelemede çıkan öbür dersler:

- *Bir test isteğin yarısına bakıyordu.* Matris "sürükleyerek de kapanır" diyor. Test, tabaka yavaş çekilince açık kaldığını yazıyor, yine de geçiyordu. Açığı bir ekle kapattım, test artık onu da arıyor. Kural: geçme ölçüsü, matristeki cümleyle yan yana okunur.
- *"Hepsi hazır" doğru değildi.* TagInput'un ekleme alanını ve duyurusunu ölçümde kendim yazmıştım, kararda hazır saymışım. Kural: "hazır" demeden önce düzenekteki dosyaya bakılır.
- *Bir seçeneği söylememiştim.* React Aria üstüne beş bileşeni elle yazan yol bütün testleri geçmişti; kararda yalnızca boyutu yazıyordu. Kural: denenen her yolun sonucu tabloda durur.
- *Sayfadaki arama Türkçe harfe takıldı.* `Icon`, Türkçe küçük harfe çevrilince `ıcon` oluyor; "icon" yazan bulamıyordu. Kural: arama iki yanda da `ı` ile `i`yi eşitler. `core` içindeki ortak arama bunu zaten yapacak.

**Kararı olduğundan güçlü anlatmıştım.** Son denetçi, React Aria önerisinin gerekçesinde dört hata buldu. Karar aynı kaldı, ama gerekçesi ve sayıları değişti:

- *Bütçe yanlış ölçüyle yazılmıştı.* Görev dosyasının boyutları gzip, benimkiler brotli idi. "150 KB yeter" demiştim; aynı ölçüyle 180 KB gerekiyor. Kural: bir sınır, yazıldığı ölçüyle karşılaştırılır ve ölçü her sayının yanında durur.
- *Radix en güçlü hâliyle denenmemişti.* Dışına dokunma açığını onun zayıflığı diye yazmıştım. 14 satırlık bir ek açığı kapatıyor. "En güçlü hâli denenir" kuralını kendim yazıp ikinci kez çiğnedim; artık elenen seçeneğin ekleri de düzenekte duruyor.
- *Karşı görüş saklı kalmıştı.* Ölçen ajan da denetleyen ajan da Radix demişti. Sayfada bu yazmıyordu. Kural: önerimle çelişen denetim sonucu, önerinin yanında yazar.
- *Satırlar iki yolda farklı sayılmıştı.* Radix'te bütün dosyalar, React Aria'da yalnızca ekler sayılıyordu: 165'e karşı 563. Eşit sayınca, o günkü kodla 392'ye karşı 716. Sayımı artık betik yapıyor.

**Eşit olmayan iki iş karşılaştırılıyordu.** Radix ile React Aria ölçümünde fark 47 KB (brotli) görünüyordu. Radix tarafında beş bileşen elle yazılmıştı, öbür tarafta kütüphaneden geliyordu. Bağımsız denetçi buldu; aynı 25 bileşende fark 17 KB (brotli), gzip ile 20 KB. Kural: iki seçenek ölçülürken ikisi de aynı işi yapar, yapmıyorsa fark yanına yazılır.

**Testler geçti, hata duruyordu.** Elle yazılan Combobox kendi testlerinden geçmişti. Denetçi listeyi yeniden açıp Enter'a basınca seçimin sessizce değiştiğini gördü. Dışına dokunma testi de alttaki butona basılsa bile geçiyordu. Kural: bir testin neyi yakalayamadığı da yazılır; test, olmaması gereken şeyi de sayar.

**Denetçilerin bulduğu yanlışlar.** Üç bağımsız denetçi, onay sayfası ve kararlar üzerinde 75 bulgu yazdı. Onaya sunulsaydı en çok zarar verecek dördü:

- *GitHub'ın paket kuralını yanlış yazmıştım.* Deponun paket adıyla aynı hesapta durması gerektiğini söylüyordum; bu şart yok. Eski sunucu sürümünün belgesini güncel sanmışım. Kural: belge okurken hangi sürüm için yazıldığına bakılır.
- *Tutulamayacak bir süre yazmıştım.* Cevap anı "toplam 900 ms" diyordu, oysa Tofy'nin dosyası tek başına 900 ms. Kural: süre bütçesi yazılırken parçaların süresi toplanır.
- *"En iyi hâliyle" sözü doğru değildi.* Alışılmış CSS yolunun 9.864 yanlış verdiğini yazmıştım. Daha iyi kurulunca iki katmanda sıfıra iniyor, üç katmanda yine yanılıyor. Kural: bir seçenek elenirken en güçlü hâli denenir, denenmediyse öyle yazılır.
- *Koyu mod eksikti.* Silme, doğru, henüz değil ve odak renkleri yalnızca açık mod için yazılmıştı. ilk dilim ikisini de istiyordu.

**Sayfa tablette taşıyordu.** Onay sayfasını 1280, 390 ve 320 px'te denemiştim; 761 ile 995 px arasında tablo dışarı çıkıyordu. Kural: sayfa 320, 390, 600, 768, 840, 1024 ve 1280 px'in hepsinde ölçülür. Sonradan dört sütunlu bir tabloda hücreler telefonda bir kelimelik genişliğe indi. Taşma olmadığı için ölçüm geçti, görüntüye bakınca gördüm. Artık hücre genişliği de ölçülüyor.

**Proje adı dış servise gitti.** Paket adının boş olup olmadığına bakarken npm kaydına içinde proje adı geçen altı sorgu gönderdim. Paket ya da hesap açılmadı, ama ad npm'in erişim kayıtlarına düşmüş olabilir ve bu geri alınamaz. Bütün komutları tarayıp başka böyle bir istek olmadığını doğruladım. Kural: proje, şirket ve kişi adı GitHub'daki kendi depoların dışında hiçbir sorguya yazılmaz.

**Eksik okunan tablo.** Eski kenar renginin "iki açık zeminde" yetmediğini yazmıştım; hesap çıktısında üç zemin vardı. Sayfayı çıktıyla yan yana koyunca gördüm. (O gün çizgi rengi `#D7CBF7` de zemin sayılıyordu; listeden çıkınca iki zemin kaldı.) Kural: sayı içeren cümle yazılırken betiğin çıktısı açık durur.

**Haksız karşılaştırma.** İç içe mod denemesinde alışılmış CSS yolunu eksik seçicilerle kurmuştum, 729 yerleşimin 604'ünde yanlış çıktı. Örnek hataya bakınca yöntemin değil denemenin bozuk olduğunu gördüm. Yolu daha iyi kurup kökü de on iki modda denedim. Kural: bir seçenek çok kötü çıkarsa önce ölçümden şüphelen.

**Yarıda kalan komut zinciri.** Leeward dosyalarını sayarken `wc` bir klasöre takıldı ve `&&` zincirinin geri kalanı çalışmadı. Eksik çıktıyı görünce kalan komutları ayrı çalıştırdım. Kural: dosya sayan komuta yalnızca dosya ver (`find -type f`).

**Ortak kural, uzaktaki bileşen.** 26 Aralık'ta iki ortak kuralı değiştirdim: yan yana dizide kim daralır ve basılan parça dışarıdan ne alır. Bütün birim testleri geçti. Önceki ve sonraki görüntüleri karşılaştırınca iki bileşenin bozulduğunu gördüm: `Skeleton` avatarı bir noktaya inmişti, `MemoryTile` kenarını yitirmişti. Aynı kusuru bütün hikâyelerde aratınca iki tane daha çıktı: silinebilen `Chip` basılınca ton göstermiyordu, basılabilen pasaport sayfası çizgi kalınlığını alamıyordu. Kural: ortak bir kural değişince görüntüler karşılaştırılmadan iş bitmiş sayılmaz. Aramanın kendisi de artık denetçide duruyor (`lost`).

**Gerçek ekran, bileşen denemesinin görmediğini buldu.** Aile hesabı ekranını kurarken on dört kusur çıktı, on beşincisini onları düzeltirken kodda gördüm. Hiçbiri tek bileşenin sayfasında görünmüyordu: koyu temada renkli zeminin üstünde kaybolan kart, kapalı bölümde kalan hatalı alan, pencerenin içindeki formun arkadaki ekranı kaydırması. Kural: yeni bileşen, kullanılacağı ekranın içinde de denenir.

**Figma'ya aktarırken çıkan kusurlar.** 30 Aralık'ta bileşenlerin her hâli tarayıcıda okunup Figma'da çizildi. Bu okuma sistemin kendi kusurlarını da gösterdi, kopyalamanın kusurları da oldu:

- *`closeAfter={0}` ekrana "0" yazıyordu.* `Banner`da süre `&&` ile denetleniyordu, sıfır da çizildi. İki platformda düzeldi. Kural: sayı `&&` ile çizim koşulu olmaz.
- *Kapalı `ContextMenu` önizlemesi boştu.* Belgenin sahnesi menüyü açmadan ölçüyordu.
- *Eksik panele "boş yuva" demiştim.* `Popover` ve `DropdownMenu` açıkken içleri çizilmemişti. Sayımda yuva olarak görünüyordu, görüntüye bakınca eksik olduğu anlaşıldı. Kural: boş görünen her yuvanın kaynaktaki hâline bakılır.
- *Telefon ekranları geniş pencerede okunuyordu.* Okuyucu pencereyi 1400 pikselde bırakmıştı, `useAtLeast` da geniş düzeni seçiyordu. Dört ekran yanlış çizilmişti.
- *138 bağlantı var olmayan sayfaya gidiyordu.* React Native Storybook'unda belge sayfası yoktur, notlardaki adres ise belge sayfasını gösteriyordu. Kural: bağlantı, derlenmiş sitenin dizininden üretilir ve ona karşı denetlenir.
- *Basılabilen kümelerde hâller eksikti.* `WordCard`, `JourneyMap`, `PassportPage` ve `ReportBars` ancak olay verilince basılır. Okuyucu olayı vermediği için üzerine gelme, basma ve odak hâlleri hiç çizilmemişti. Denetim de görmemişti, belge tablosundaki boş hücreler gösterdi. Kural: boş hücre betikte sayılır, sıfır olmadan yük gönderilmez.
- *Bekleme işareti okunmadan geçilmişti.* İşaret bir saniye sonra belirir, okuyucu 300 ms bekliyordu. `SearchField` ve `AudioButton` bekleyen hâlde duran hâl gibi çizildi. Okuyucu artık 1200 ms bekliyor.
- *Kelime ortadan bölündü.* `RadioGroup`ta "Med" ve "ium" iki satıra düştü, çünkü seçenek kabın en dar hâline kadar inebiliyordu. En az genişlik bağlandı, 150 sayfada bölünen kelime arandı, başka çıkmadı.
- *Kopya eski kümede kaldı.* Küme yeniden kurulunca `AvatarGroup`taki altı avatar silinen kümeyi gösteriyordu. Kural: her yeniden kurulumdan sonra kopyaların ana bileşeni bir sayfaya kadar izlenir.
- *Halka kartla büyümedi.* Kabına yaslanan 1.090 katmanın boyu ayrıca bir değişkene bağlıydı, bağ yaslanmayı eziyordu. Varsayılan boyda görünmedi, belgedeki kısa kart gösterdi. Kural: esneyen katmanın boyu bağlanmaz, `esnek.ts` bunu her kümede denetler.
- *Tam ekran bileşen şerit çıkmıştı.* Figma'daki `AppOpening` 128 piksel boyundaydı, çünkü okuyucu onu ekransız bir kapta ölçmüştü. Telefon örneğine konunca göründü. Kural: tam ekran bileşen telefon boyunda bir çerçevede denetlenir.
- *Küçük parça telefonda dev oldu.* Telefon örneği her bileşeni satır enine yayıyordu, `Spinner` 24 pikselden 326'ya çıktı. 200 pikselden dar parça artık kendi boyunda kalır.
- *Üç bileşen Figma'da yayımlanamadı.* `DropdownMenu`, `Popover` ve `PassportPage`'de hiçbir katmana bağlı olmayan özellik kalmıştı, denetim özelliklerin yalnızca adına bakıyordu. Dördü silindi, 587 bileşen tarandı. Kural: `bilesen.js` kurulumun sonunda bağsız özelliği siler.
- *Tip denetimi yalnızca GitHub'da düştü.* `scripts/figma/gorsel.ts` ikonları derlenmiş klasörden alıyordu. O klasör bende duruyordu, GitHub'da ise tip denetiminden sonra oluşuyor. Betik artık kaynaktan okuyor. Kural: betik, başka paketin `dist` klasöründen modül almaz; tip denetimi boş `dist` ile de geçer.

**Test, giriş hareketinin ortasında ölçtü.** 30 Aralık'ta Firefox'ta pasaport geçişinin testi 2,2 piksel farkla düştü. Karakter 240 ms'de tam boyuna gelir; test yerini bu sürede ölçüyor, bileşen birkaç milisaniye sonra ölçüyordu. Ürün doğruydu. Aynı fark yavaş makine taklidiyle Chromium'da da çıktı. Kural: bir yerin ölçüsü, oradaki giriş hareketi bitirildikten sonra alınır.

**Test, takvimde aradığı gün gelince düştü.** 31 Aralık 2026'da React Native'in dört `Calendar` testi düştü: hepsi o günün düğmesini adıyla arıyordu, takvim de bugünün adına “Today” ekler. Ürün doğruydu. İki kütüphanenin testleri artık hep 30 Aralık 2026'da koşar (`packages/core/test/fixed-day.ts`), saat akmaya devam eder. Kural: bileşen testi gerçek güne bakmaz.

**Bir kez düşen, tekrarlanmayan test.** Aynı gün iki test takımı aynı anda koşarken `MultiSelect`'in “temizleyince seçim boşalır” testi bir kez düştü: ikinci “Clear” basışının olayı beklenirken görünmedi. Tek başına 3, yük altında 50 tekrarda düşmedi. Nedeni bulunmadı. Yeniden görülürse önce panelin kapanış hareketine bakılır.

**Figma'da varyantlar kaymıştı, denetim görmemişti.** 31 Aralık'ta kullanıcı söyledi. Eski denetim katmanların ölçüsünü okuyordu, Figma'nın çizdiği görüntüye hiç bakmıyordu. 5.151 varyant bu kez piksel piksel kodla karşılaştırıldı.

- *Basınca inen parça sırayı bozdu.* Kod düğmeyi basınca 1-2 px aşağı iter. Dönüştürücü yeni yere göre sıralayınca komşusuyla yer değiştiriyordu. Kural: sıra, duran hâlden okunur.
- *Varsayılan, tablodaki yere bağlıdır.* Figma ilk satırın en solundakini varsayılan sayar. 70 kümede ekrana sürüklenen bileşen kodun varsayılanı değildi. Kural: tablonun ilk hücresi kodun varsayılanıdır.
- *Verilmeyen seçenek ilk değer sanıldı.* `CharacterStage`'de `pose` verilmeyince her hareket aynı pozla çizilmişti. Kural: verilmeyen seçeneğin görünüşü ayrıca çizilir ve değerlerle karşılaştırılır.
- *Kodun sahnesi de yanlış olabilir.* Boyunu kabından alan parça, sahnede sıfır boyda ölçüldü. `Divider`'ın dikey hâli görünmüyordu. Kural: fark çıkınca gerçek hikâyeye de bakılır, sıfır boylu varyant aranır.
- *Kabına yaslanan tek parça 1 px'e çöktü.* Saran kabın içinde yalnız esneyen parça varsa Figma kabı daraltır. Kural: böyle kapta en az bir parçanın kendi boyu olur.
- *`resetOverrides` ölçüyü de sildi.* Yazıyı düzeltmek isterken kopyaların eni ve boyu gitti. Kural: kopyada yalnızca değişen alan yazılır.
- *Eski kopya eski bağı tuttu.* Ana bileşenin içindeki resim bağı çözülünce belgedeki kopyalar eski resimde kaldı. Kural: ana bileşen değişince kopyalarına da bakılır.
- *Geç yüklenen resim boş alındı.* Kural: okuyucu resimler çözülünce ölçer.
- *Saydam görüntü siyah sayıldı.* Karşılaştırma bütün varyantları farklı gösterdi. `piksel.py` Figma'nın görüntüsünü önce beyaza oturtur.
- *Boş sahne gerçek kusurmuş.* `CharacterStage`'in `fill` boyu, yüksekliği belli olmayan kapta Chromium'da hiç çizilmiyor. Sahnenin hatası sanılmıştı, Storybook'ta da aynı çıktı. Düz akıştaki kutunun `cqb`si sıfırdır, tarayıcı en az boyu sonradan ekler. Kural: `cqb`ye bakan hesap en az boydan başlar (3.0.3).
