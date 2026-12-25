# Duolingo karşılaştırması

Duolingo'nun hissini inceledik, görüntüsünü almadık. Bu belge bütün tasarım sistemine bakar: renk, yazı, karakter, hareket, bileşen, ses, erişilebilirlik ve çalışma biçimi. Her konuda aynı dört soru var: ne yapıyor, neden işe yarıyor, bizde karşılığı ne, neyi almadık.

Aralık 2026. Rakamlar Duolingo'nun ya da iş ortağının kendi beyanıdır; bağımsız doğrulaması yoktur. Ekran görüntüsü ve çizim kopyalanmadı.

**Aceleniz varsa** iki bölüme bakın: [tek bakışta karşılaştırma](#tek-bakışta-karşılaştırma) ve [bileşen yazarları için yapılacaklar](#bileşen-yazarları-için-yapılacaklar).

**Kaynak kodundaki harf, güveni gösterir:**

| Harf | Anlamı |
|---|---|
| R, A | Tamamı okundu |
| B | Duolingo'nun kendi sayfası. Bu oturumda açılamadı, arama servisinin gösterdiği metinden okundu |
| D | Duolingo'nun eski tasarım kılavuzu. Metni yine aramadan geldi, bugün geçerli olup olmadığı bilinmiyor |
| O | İş ortağının sayfası: Figma, Rive, Monotype. Yine arama metninden |
| Ü | Üçüncü taraf. Zayıf dayanak, karar bunun üstüne kurulmaz |

"Neden işe yarıyor" satırında kaynak yoksa o cümle bizim yorumumuzdur. "Bizde" satırı kuralı anlatır; o bileşenin bittiği anlamına gelmez.

## Beş sonuç

1. **Duolingo'nun okuma uygulamasında seri yok.** En küçük öğrenciler için yapılan bu uygulamada serinin yerinde günlük bir şaka var [R, s. 6]. Seri ana uygulamada duruyor. Bu, "kayıp yok" kuralımıza uyan bir örnektir, kanıtı değildir.
2. **Hız, kutlamanın parçası.** Ders biter bitmez kutlama başlıyor, veri arkada gönderiliyor. Duolingo, hissedilen beklemenin %60'tan fazla azaldığını söylüyor [B1].
3. **Can düzeni yeni başlayanı cezalandırıyordu.** Duolingo'ya göre yeni başlayanların kalbi ders ortasında iki kat daha sık bitiyordu. Daha dengeli olsun diye kalpten enerjiye geçti [B2].
4. **Sayacın zararını kendisi de yazıyor.** Matematik uygulamasında hızlı tur süreli ya da süresiz seçiliyor. Gerekçesi: sayaç bazı öğrencileri olumsuz etkileyebilir [R, s. 13]. Bizde süre zaten yalnızca ileri sayar.
5. **Eğlence işin üstüne eklenmiyor, işin içinden çıkıyor.** Matematik ekranında her öğe göreve ya da öğrenmeye bağlı [R, s. 13]. Doğru cevapta karakterin küçük hareketi başlı başına ödül sayılıyor [A]. Biz de eğlenceyi pati izinden çıkarırız.

## Konu konu

### Renk ve token

- **Onlar:** Ana renkler doğrudan maskottan alınmış. Yeşil, markanın ana rengi; kararsız kalınca yeşile yaslanılıyor [D1]. Üçüncü taraf sayfalar `#58CC02` gibi kodlar veriyor, resmî metinde doğrulayamadık [Ü1].
- **Token düzeni:** kaynak yok. En yakın bilgi, sunucudan gelen ekran tarifi: bileşen, stil ve veri orada ayrı bölümler [B18].
- **Neden işe yarıyor:** Tek renk, uygulamayı logosuz da tanıtıyor.
- **Bizde:** Ana buton Passport, yazı Night Train, vurgu ekranda en fazla bir Street Light alanı. Token üç katmanlı ve tek kaynaktan çıkar: web, native, Storybook ve Figma aynı değeri okur.
- **Almadık:** Yeşili ana renk yapmak. City Park `#57B269` yalnızca doğru cevap ve onaydadır.

### Yazı

- **Onlar:** Başlık yazısı özel çizilmiş; harfleri baykuşun tüylerinden geliyor [O3]. Gövdede başka bir yuvarlak yazı kullanıldığını yazı arşivi söylüyor [Ü2]. Raporları, okunması zor yazıyı "istenmeyen zorluk" sayıyor ve kaçınıyor [R, s. 5].
- **Neden işe yarıyor:** Başlık kişilik taşıyor, gövde okunur kalıyor.
- **Bizde:** Baloo 2 yalnızca başlıkta. Soru, şık ve öğretilen kelime Atkinson ile yazılır; büyük I ile küçük l karışmaz.
- **Almadık:** Gövdede yuvarlak yazı.
- **Dikkat edilecek yer:** Baloo 2 de yuvarlak ve kalın. Logosu kapatılmış ekran bu gözle ayrıca incelenir.

### Boşluk ve biçim dili

- **Onlar:** Çizim üç biçimden kuruluyor: yuvarlatılmış dikdörtgen, daire, yuvarlatılmış üçgen. Sivri köşe marka dışı [D2]. 2026 başında ana sekmeleri yenilediler. Sekmeler tek başına çalışıyor, yan yana durunca birbirine ait görünmüyordu. Çözüm: ortak bir çerçeve, az sayıda yazı stili, yeri değişmeyen başlık, kutu yerine boşluk [B13].
- **Neden işe yarıyor:** Kural azalınca yeni ekran kendiliğinden tutarlı oluyor.
- **Bizde:** Boşluk 8'in katı, kontrol boyu tek ölçekte (32-64 px), kart köşesi 24, şık köşesi 16. `PageHeader` başlığı her ekranda aynı yerde tutar.
- **Almadık:** Onların biçim üçlüsünü. TofyGo'nun biçimi pati izidir: dört parmak ve bir yastık.

### İkon ve çizim

- **Onlar:** İlk yıllarda birkaç tasarımcı yılda yüzlerce çizim yapıyordu; sade üslup üretimi hızlandırmak için seçildi. Fazla ayrıntı küçük ekranda okunmuyor ve dersten uzaklaştırıyor [B14]. Maskot 2013'te yeniden çizilirken rengi ve türü kaldı, en çok silueti çalışıldı [B15]. İkon kuralı için kaynak yok.
- **Neden işe yarıyor:** Güçlü siluet her boyda tanınıyor.
- **Bizde:** Solar'ın Bold seti ve TofyGo'nun 19 ikonu; ikisi de dolu leke. En küçük boy 24 px. Yeni ikonu tek komut üretir, denetleyici kenar payını ölçer.
- **Almadık:** Çizim dilini. Tofy ve damgalar marka dosyasından gelir, yeniden çizilmez.

### Karakterler

- **Onlar:** Çoğu alıştırmada cümleyi bir karakter söylüyor. Doğru cevapta her karakterin kendi hareketi var; art arda doğruda ders ortasında da görünüyorlar [B16]. Soru sürerken göz kırpıyor, cevaptan sonra tepki veriyorlar [B3]. Aynı kişiler bütün uygulamada karşınıza çıkıyor [A].
- **Neden işe yarıyor:** Kendi kişiliği olan karakter ilgiyi canlı tutuyor [R, s. 7].
- **Bizde:** Tek karakter var: Tofy. Cevaptan sonra, kutlamada, yol haritasında ve boş ekranda görünür. Sırayı `CharacterStage` tutar.
- **Almadık:** Sorunun yanında duran karakter. Yüzü ipucu verebilir ve dikkati sorudan alır. Tofy kelime de söylemez; kelimeyi çocuk söyler.

### Hareket düzeni: Rive ve Lottie

- **Onlar:** Karakterler Rive ile çalışıyor. Hangi hareketten hangisine geçileceğini dosyanın içindeki bir durum şeması tutuyor; ağız, sesin zamanlamasını izliyor [B3]. Görüntülü aramadaki karakterde sekiz baş ve sekiz gövde hareketi 64'ten fazla bileşim veriyor. Dosyanın 1 MB'ın altında kaldığı yazılıyor [O1]. Animasyon ile kod arasında ayrı bir rol var: girdileri kuruyor ve belgesini yazıyor [O2]. Büyük kutlamada önce kaba denemelerle ritim aranıyor [B17]. Lottie kullandıklarına dair kaynak yok.
- **Neden işe yarıyor:** Hazır klip yerine parça ve durum olunca az dosyayla çok tepki çıkıyor.
- **Bizde:** 16 hareket Lottie ve SVG olarak gelir. Dört eğri ve süreler token'dır. Her hareketin girdisi, süresi ve kodu Storybook'ta yan yana durur.
- **Almadık:** Rive. Markanın hareketleri Lottie olarak hazır; ikinci bir oynatıcı yalnızca yük getirir.

### Bileşenler

| Bileşen | Onlar | Bizde | Almadık |
|---|---|---|---|
| Buton | Alt kenarı koyu ve kabarık; basınca dibine iniyor [Ü3]. Nedenini anlatan resmî yazı yok | `Button` düzdür: 2 px iner, ton koyulaşır, iz yavaş silinir | Kabarık kenar |
| Şık | Çocuk uygulamasında sonucu ses, renk ve hareket birlikte anlatıyor [R, s. 10]. Bileşen kuralı için kaynak yok | `AnswerOption`: dokunuş cevaptır, renk 100 ms içinde gelir | Yeşil parlama [R, s. 13]. Bizde renk gelir ve kalır |
| İlerleme | Yol üstünde ilerleme sürekli görünüyor [R, s. 6] | `LessonProgress` "6 / 10" yazar, `SkillProgress` dört parmağı doldurur | Yüzde |
| Geri bildirim çubuğu | Ekran kataloğuna göre altta yeşil çubuk ve "Continue" [Ü4]. Resmî anlatım yok | `FeedbackBar` beyazdır, renk yalnızca ikonda | Bütün çubuğu boyamak |
| Kart | Sekme yenilemesindeki ayrıntı iki aramada farklı özetlendi, bu yüzden yazmadık | `Card`: köşe 24, tek ikon, tek cümle, gölgesiz | – |
| Sekme | Ortak çerçeve, az yazı stili, sabit başlık yeri [B13] | `NavigationBar` ve `Tabs`: her öğede kelime, seçim biçimle de belli | – |
| Modal | Dersten çıkarken ikna cümlesi deneniyor [B9] | `Dialog` ve `Sheet`: çocukta "Emin misin?" yok | İkna sorusu |
| Liste | kaynak yok | `ListItem`: tek satır, tek iş, satırın tamamı dokunulur | – |
| Form | kaynak yok | `TextField`: etiket hep görünür. Çocuktan ad, okul ve adres istenmez | – |
| Kelime kartı | Bilinmeyen kart dönüyor, cevabı okunuyor ve destenin sonuna gidiyor [B19] | `FlashCard` aynı akışı kurar | Özette yanlışları gri ya da kırmızı kutuyla göstermek [B19] |
| Yol | Tek yol, adım adım; yeni konu ile tekrar karışık [B4] | `JourneyMap`: neredeydim, neredeyim, sırada ne var | Kilit simgesi |
| Sunucudan gelen ekran | Mağaza ekranını sunucu tarif ediyor, uygulama 12 yapı taşıyla çiziyor [B18] | Örnek ekranlar yalnızca sistem bileşenleriyle kurulur | Sunucudan değişen çocuk ekranı: önceden denenemez |

### Ders akışı

- **Onlar:** Bir ders ortalama birkaç dakika sürüyor; parça küçük olunca iş gözde büyümüyor [R, s. 6]. Yanlıştan sonra ipucu geliyor, aynı konu dersin sonunda yeniden soruluyor [R, s. 5]. Çocuk uygulamasında her alıştırma tek ve küçük bir iş, yönerge sesli [R, s. 10]. Alıştırma aralarındaki kısa animasyon hem kutluyor hem zihne mola veriyor [R, s. 11]. İlk dersin kayıttan önce geldiğini üçüncü taraf çözümlemeler yazıyor; artış rakamını doğrulayamadık [Ü8].
- **Neden işe yarıyor:** Çocuk izlemiyor, yapıyor. Sonunu görünce başlaması kolaylaşıyor.
- **Bizde:** Ekranda tek iş ve tek ana buton var. Yanlışta sıra değişmez: yeniden dinle, ipucu, cevap. Mola için `DayDone` ekranı ve `mola` hareketi bulunur. Hesap ebeveynin işidir; çocuk doğrudan "Where should we go today?" ile başlar.
- **Almadık:** Mola ekranından yeni derse çağrı. Kapatmak da başarıdır.

### Ses

- **Onlar:** Her alıştırmadan sonra hoş bir ses ve kısa bir karakter hareketi geliyor [R, s. 6]. Ses tasarımcısı, ders sesleri takımının 2024-2025'te tamamlandığını kendi sayfasında yazıyor. Art arda doğrular, doğru cevap sesinden büyüyen bir aile [Ü5]. Efekt kuralları için resmî yazı yok. Karakterlerin her birine ayrı ses hazırlanmış [B23].
- **Neden işe yarıyor:** Ekrana bakmadan da ne olduğu anlaşılıyor.
- **Bizde:** Pati bir melodidir: her parmağın notası var, dördü sırayla markanın ezgisini çalar. "Henüz değil" sesi yarım kalır, doğru cevap onu tamamlar. Ses olayları kapalı başlar; İngilizce kelime çalarken efekt çalmaz.
- **Almadık:** 5'te, 10'da ve "kusursuz ders"te büyüyen ses. Tek yanlışla sıfırlanan sayaç, geri alınan kazanımdır.

### Titreşim

- **Onlar:** Kısa ve hafif titreşim hoş bulunuyor, dikkati çekiyor [R, s. 7]. Matematikte parmak sayı doğrusunda aralıklara gelince titriyor [R, s. 4]. Cevap anındaki desen için kaynak yok.
- **Neden işe yarıyor:** Ekrandaki sınır, parmakta da hissediliyor.
- **Bizde:** Titreşim sesin vuruşuna düşer ve kapalı başlar. En doğru yeri `Slider` adımı ve pasaport damgasıdır.
- **Almadık:** Yanlışta uyarı titreşimi. "Henüz değil" ceza gibi hissedilmez.

### Koyu mod

- **Onlar:** iOS'ta 2020 baharında, sonra Android'de duyuruldu [B26]. Renkleri nasıl seçtiklerine dair kaynak yok.
- **Neden işe yarıyor:** Loş odada parlak ekran rahatsız ediyor. Bu bizim yorumumuz.
- **Bizde:** Koyu mod ayrı değerlerle kurulur, açık mod ters çevrilmez. Tofy ve damgalar rengini korur; en yakın mod kazanır. Kontrast bozulursa derleme durur.
- **Almadık:** Alınacak yazılı bir kural bulamadık.

### Erişilebilirlik

- **Onlar:** Dinleme alıştırması, ses efekti, titreşim ve animasyon ayrı ayrı kapanıyor [B5]. Dinleme sesi yavaşlatılabiliyor [B5]. Renk körlüğü, kontrast ve ekran okuyucu için resmî yazı bulamadık.
- **Uyarı niteliğinde iki örnek:** ABD'de bir okul bölgesi 2023'te web sürümünü "başarısız" yazdı: klavye, klavye tuzağı, görünen odak, öğe adı [Ü6]. Bir VoiceOver kullanıcısı ders sonu ekranında gezinmenin zor olduğunu yazıyor [Ü7]. İkisi de eski olabilir.
- **Neden işe yarıyor:** Ayrı anahtar, herkese kendi duyusuna göre ayar bırakıyor.
- **Bizde:** Şıklar gerçek radyo düğmesi gibi okunur. Sonuç duyurulur, odak çubuğun butonuna geçer. Durum renk, ikon ve kelimeyle birlikte anlatılır. Kutlama ekranı da klavyeyle ve ekran okuyucuyla denenmeli.
- **Almadık:** Yalnızca renkle ayrılan kutular.

### Metin sesi

- **Onlar:** Sesin dört niteliği var: duygusunu gösteren, oyuncu, kucaklayan, dünyaya açık. Ses değişmez, ton kişinin hâline göre değişir [D3]. Hatada büyük harfle "yanlış" yerine yeniden denemeye çağıran cümle öneriliyor [D3]. Hikâye oyununda karakter not vermiyor, dükkâncı gibi "şunu mu demek istedin?" diye soruyor [B27]. Övgü çabaya yapılıyor [R, s. 7].
- **Neden işe yarıyor:** Çabayı övmek sebatı artırıyor; dayanağı raporun andığı araştırma [R, s. 7].
- **Bizde:** Hazır cümleler `core` içinde tek yerde durur. Yanlışta: "Not yet. Listen once more." Çocuk cümlesi en fazla 8 kelimedir ve yapılan işi söyler.
- **Almadık:** Baykuşun şakacı sitemi, aciliyet bildirimi ve çıkarken ikna.

### Tasarım ve kod süreci

- **Onlar:** Mühendis ilk örneği tasarım sisteminin bileşenleriyle kuruyor; ekip deniyor, düzeltiyor, yeniden deniyor [O4]. Her haftalık sürümde 23 dil ve 11 cihaz ya da tarayıcıda ekran görüntüsü alınıp taranıyor [B20]. Yenilemede tasarımcı, tasarımı ekranın üstüne bindirip kendi denetliyor [B13]. İlk sürüm eksik değil, tamamlanmış olmalı [B24]. Kişiliği cümle, ses ve küçük etkileşimler taşıyor [B12].
- **Neden işe yarıyor:** Hata, kullanıcıdan önce resimde görülüyor.
- **Bizde:** Herkes aynı Storybook'a bakar. Görsel test tema, genişlik, dil ve yazı boyunu birlikte dolaşır. Bitmemiş bileşen dışa aktarılmaz.
- **Almadık:** Bütün görüntüleri gözle taramak. Bizde karşılaştırmayı test yapar, insan yalnızca farka bakar.

### Performans

- **Onlar:** Yavaş telefonları ayrıca ölçüyorlar. "Uygulama açıldı mı" oranı bütün şirketin koruduğu bir ölçü. En çok kazandıran iş, acil olmayanı açılıştan sonraya bırakmak [B1]. Android'de hazır derleme profiliyle açılışın yaklaşık %30 kısaldığını yazıyorlar [B21].
- **Neden işe yarıyor:** Ucuz telefonda açılmayan uygulamanın tasarımı görülmüyor.
- **Bizde:** Boyut sınırı `pnpm verify` içindedir. Her ikon ayrı gelir. Bileşen ağı beklemez, sonucu dışarıdan alır. Yükleme göstergesi ilk 1 saniye hiç görünmez.
- **Almadık:** Para gerektiren işlemi önceden olmuş göstermek; bunu onlar da önermiyor [B25].

### Ölçüm

- **Onlar:** Aynı anda birkaç yüz deneme sürebiliyor; tek bir buton bile deneniyor [B22]. Günlük etkin öğrenci gibi ölçülerin yanında "iyi geçen süre" ölçüsü var [B7]. Sekme yenilemesinde öğrenme ölçüsünün düşmediğine ayrıca bakılmış [B13].
- **Neden işe yarıyor:** Fikir tartışması yerine sonuç konuşuyor.
- **Bizde:** Tasarım sistemi kendi kalitesini ölçer: kontrast, taşma, boyut, erişilebilirlik, yarıda kesme.
- **Almadık:** Çocuğun geri dönme isteği üstünde deneme. Başarı ölçümüz, uygulamada geçen süre değildir.

## Almadıklarımız

| Duolingo'da | Onların gerekçesi | Bizde neden yok |
|---|---|---|
| Seri ve seri dondurma | "Kaybetme korkusu" alışkanlığı sürdürüyor. İki dondurma hakkı, günlük etkin öğrenciyi %0,38 artırmış [B6] | Çocuğun kaygısını ürüne bağlar. `VisitedDays` toplam günü sayar, zinciri değil |
| Lig ve sıralama | "Elinden geleni yap" hedefinden daha etkili bulunmuş [R, s. 6]. Aynı şirket, artışın en çok zaten çok çalışan küçük gruptan geldiğini de yazıyor [B7] | Kıyas yok. Duolingo'nun yardım sayfası da 13 yaş altına sıralamayı kapattığını söylüyor [B8] |
| Geri sayım: Match Madness ve Side Quests süreye karşı [B11] | Kaynak nedenini yazmıyor. Rapor, sayacın bazı öğrencilere zarar verebileceğini kabul ediyor [R, s. 13] | Süre çocuğu acele ettirir. Spell Sprint'te süre ileri sayar |
| Kalp, şimdi enerji | Enerjiyle daha çok kişi dersi bitiriyormuş [B2] | İkisi de bitince ders durur. TofyGo'da hak bitmez |
| Art arda doğru sayacı | Büyüyen ses ve ders ortası kutlama [B16, Ü5] | Tek yanlış sayacı sıfırlar; bu, geri alınan kazanımdır |
| Beklenmedik anda gelen övgü [R, s. 13] | Etkisini artırmak için | Çocuğun dikkati işte kalır. Övgü her zaman yapılan işin ardından gelir |
| Ders yapılmadıkça paniğe kapılan maskot, ana ekran aracında [B28] | Harekete geçirmek | Tofy'nin yüzü çocuğu suçlamaz. Uzun arada da aynı karşılar |
| Çıkarken ikna: "Pes etme!" ile başlayan soru | Dersi bırakanları azaltmış [B9] | Çocuk çıkarken soru sorulmaz. İlerleme kendiliğinden saklanır |
| Aciliyet duygusu veren bildirim [R, s. 6] | Harekete geçiriyor | Suçlayan ya da acele ettiren cümle yok |

Yardım sayfası ile gizlilik politikası sıralama konusunda çelişiyor. Politika, çocukların sıralamayı özel kurallarla kullandığını söylüyor [B10]. Bu yüzden 13 yaş bilgisini tek başına dayanak saymıyoruz.

## Karıştırılmayalım diye

Bunlar Duolingo'nun tanınan izleri. TofyGo'da hiçbiri bulunmaz:

- Altı koyu, kabarık buton. Bizde buton düzdür, basınca 2 px iner.
- Parlak yeşil ana renk. City Park yalnızca doğru cevap ve onayda görünür, ana buton olmaz.
- Baykuş, atkılı ayı ve onların şakacı sitem dili.
- Alevli seri ve harcanan oyun parası [B17; R, s. 6]. TofyGo markası alevi bu benzerlik yüzünden kaldırdı (`tofygo-marka-tr.md:1248`). Mürekkep harcanmaz, yalnızca artar.

## Tek bakışta karşılaştırma

| Konu | Duolingo | TofyGo | Karar |
|---|---|---|---|
| Renk | Yeşil, maskottan | Passport moru, pati izinden | Kendi rengimiz |
| Token | kaynak yok | Üç katman, tek kaynak, dört çıktı | Bizim düzenimiz |
| Yazı | Özel başlık yazısı | Baloo 2 başlıkta, Atkinson her yerde | İlke alındı |
| Biçim | Üç yuvarlak biçim | Dört parmak ve yastık | Uyarlandı |
| Boşluk | Kutu yerine boşluk, sabit başlık | 8'in katı, sabit başlık yeri | İlke alındı |
| Çizim ve ikon | Sade leke, güçlü siluet | Solar Bold ve 19 TofyGo ikonu | İlke alındı |
| Karakter | Kalabalık kadro, soruda da var | Tek Tofy, cevaptan sonra | Uyarlandı |
| Hareket aracı | Rive, durum şeması | Lottie ve SVG, sırayı `CharacterStage` tutar | Uyarlandı |
| Buton | Kabarık, dibine iner | Düz, 2 px iner, iz bırakır | Uyarlandı |
| Cevap anı | Ses, renk ve hareket birlikte | Renk, işaret, çubuk, sonra Tofy | Uyarlandı |
| Kutlama | Sık ve büyüyen | İşin büyüklüğü kadar: görev ve şehir | Uyarlandı |
| Ders akışı | Kısa ders, ipucu, sonda tekrar | Tek iş; dinle, ipucu, cevap | Alındı |
| Alışkanlık | Seri, lig, bildirim | Toplam gün, damga, mola | Alınmadı |
| Ses | Ayrı ses takımı, büyüyen aile | Dört nota, yarım kalan ve tamamlanan ezgi | Uyarlandı |
| Titreşim | Kısa ve hafif, aralıklarda | Adımda ve damgada, kapalı başlar | İlke alındı |
| Koyu mod | Var; kararı yazılmamış | Ayrı değer, ölçülen kontrast | Bizim düzenimiz |
| Erişilebilirlik | Ayrı anahtarlar | Ayrı anahtarlar, WCAG 2.2 AA, renk körlüğü denemesi | Alındı ve genişletildi |
| Metin | Cesaret veren, oyuncu | Kısa, sakin, çabayı söyleyen | Uyarlandı |
| Süreç | Bileşenle ilk örnek, sürüm başına görüntü taraması | Storybook, görsel test, bitmeyen çıkmaz | Alındı |
| Performans | Yavaş telefon ölçüsü, acil olmayan sonra | Boyut sınırı, ağı beklemeyen bileşen | Alındı |
| Ölçüm | Yüzlerce deneme | Kalite kapıları; çocuk üstünde ikna denemesi yok | Kısmen |

## Bileşen yazarları için yapılacaklar

TofyGo'nun eğlencesi kendi dünyasından gelir: dev pati izi, damga, parmaktan görünen şehir, iz bırakan geçiş, sırayla dolan dört parmak. Aşağıdaki fikirler bu beşinden ya da markanın ritminden doğar: ağır kalkar, hızlı basar, iz bırakır.

**Her satırda geçerli kurallar**

- Yalnızca `transform` ve `opacity` canlanır. Süre ve eğri token'dan gelir.
- Dokunuş hareketi keser ve son duruma getirir. Buton ilk andan dokunulur.
- Azaltılmış harekette son durum 150 ms'lik `opacity` ile gelir. Tabloda başka bir şey yazıyorsa o geçerlidir.
- Ses ve titreşim olayı renkle aynı anda verilir, işaret hemen ardından gelir. Hiçbiri ağdan cevap beklemez.
- Ses ve titreşim kapalı başlar. İngilizce kelime çalarken efekt çalmaz.
- İşaret eğik gelir, düz oturur: giriş eğimi `child` için 8°, `adult` için 0°. Yalnızca damga eğik kalır.
- Her simge tek iş yapar: parmak beceri, iz gezilen gün, mürekkep XP, damga şehir, yıldız görev. Süs olsun diye kullanılmaz.
- Pati izi yalnızca dev iz, yol, desen ve pencere olarak çizilir. Dev iz ekranda tektir, 12-20° eğik durur ve zeminin bir ton yanındaki renktedir.

### Önce bunlar: imza anları

| Bileşen | Kurulacak etkileşim | Hareket ve bütçe | Not |
|---|---|---|---|
| `Button`, `IconButton` | Basış hızlı, iz yavaş. Koyu ton hemen gelir, parmak kalkınca yavaşça silinir | Basış `press` 100 ms, 2 px. Dönüş `settle` 180, iz `opacity` 180 | Kabarık kenarın verdiği "bastım" hissini biz izle veririz |
| `AnswerOption` | Tik damga gibi eğik gelir, basınca düzelir. "Henüz değil"de ok bir tur döner, şık yerinde durur | Renk 100. Tik `press` 80 ve `settle` 180. Ok `flow` 420 | Sallanma ve parlama yok |
| `AnswerGroup` | Şıklar birlikte belirir, teker teker gelmez. Denenen şık işaretli kalır, öbürleri açıktır | Giriş `opacity` 150 | Sırayla gelen şık çocuğu bekletir ve sırası ipucu sanılır |
| `FeedbackBar` | Cümle aynı kalır, doğru sesinin dört hâli sırayla çalar. "Henüz değil" sesi yarım kalır; sonraki doğru onu tamamlar | Çubuk `flow` 280, ardından Tofy 900 ya da 1500 | Dört hâl markanındır, sıra rastgele değildir. Uygulama kendi cümlesini verebilir; işi över, çocuğu değil |
| `LessonProgress` | Geçilen her soru çubukta küçük bir çentik bırakır. Doğru ile "henüz değil" aynı çentiği bırakır | "Next" ile birlikte `flow` 360, sonra çentik `opacity` 150 | Cevap anında kıpırdamaz; göz tek yere gider |
| `SkillProgress` | Dolan parmak kendi notasını çalar. Dolu parmağa dokununca yeniden basar; dördü sırayla markanın ezgisini verir | Parmak 340 (120 + 80 + 140), arada 110 | İsteğe bağlı prop; açıkken parmaklar gerçek buton olur, kapalıyken görsel. Ödül vermez, sayı tutmaz |
| `Stamp`, `PassportPage` | Damga yukarıdan iner, sayfa 2 px birlikte basılır, mürekkep halkası açılır, damga eğik kalır. Eski damgaya dokununca kalkar, şehri ve günü söyler | `lift` 240, `press` 80, halka 380. Bütün sahne en çok 2800 | Çocuk toplamayı seviyor [R, s. 11]. Boş yer kesik çizgidir, "eksik" denmez |
| `ScreenTransition` | Sayfa yana kayarken gidilen yöne doğru birkaç adım izi görünür ve silinir | `flow` 280, izler aynı sürenin içinde `opacity` | İz burada "yol"dur. Yalnızca `child`, hiç bekletmez |
| `AudioButton`, `QuestionHeader`, `LearningImage`, `SpeechBubble` | Okunan kelimenin altı çizilir, ses ilerledikçe çizgi sonraki kelimeye geçer | Kelime başına `opacity` 100. İkon dalgası başlangıçta bir kez, 420 | Anlatılan kelimeyi göstermek onların da yöntemi [R, s. 3]. Kelime zamanlaması verilmemişse çizgi hiç çıkmaz |
| `CharacterStage` | Soru olmayan ekranda Tofy'ye dokununca selam verir. Ödülü ve sayacı yoktur | `merhaba` 2,2 sn, arada en az 400 ms nefes | Gerçek butondur, adı "Say hi to Tofy". Ses çalarken cevap vermez. `merhaba` bugün yalnızca karşılamada; karar 0011 güncellenmeli |

### Oyun ve yolculuk

| Bileşen | Kurulacak etkileşim | Hareket ve bütçe | Not |
|---|---|---|---|
| `WordCard` | Kelime çalarken çizim hafifçe kalkar, ses bitince yerine basar; çizim adını söylüyor gibi olur | `lift` 160, `press` 80 | Kelime Atkinson ile, her oyunda aynı çizim |
| `ProcessFrames` | Kareler doğru sıraya girince soldan sağa birer kez basar; süreç oynamış gibi görünür | Yerine `settle` 240. Sıra 110 ms arayla, toplam en çok 900 | Sürüklemenin buton karşılığı var |
| `HintButton` | İpucu cevabı söylemez; soruda ya da metinde bakılacak kelimenin altını çizer | Çizgi `scaleX` ile `flow` 360, sonra `dusun` bir tur | Çocuk uygulamasında ipucu ilk harfleri parlatıyor [R, s. 10] |
| `SpeakButton`, `Waveform` | Konuşunca zemin sesle büyür. Kayıt bitince çubuklar düz çizgiye iner: "We heard you." | Sesle `scale` ve `scaleY`, bitişte `settle` 240 | Not ya da puan değildir. Azaltılmış harekette dalga yerine kelime |
| `FlashCard` | Bilinmeyen kart döner, okunur, destenin altına kayar: "We'll see it again." | Dönüş `flow` 360, kayma `flow` 280 | Özet tek renktir; dönecek kelimede geri ok ve kelime bulunur |
| `MemoryTile`, `MatchPair` | Eşleşen iki kart arka arkaya basar: önce biri, sonra öbürü, sanki iki pati | Dönüş `flow` 280. Eşleşme `settle` 240, ikinci kart 80 ms sonra | Eşleşmeyen kart sessizce kapanır |
| `LetterTile`, `SpellRow` | Harf yerine oturur. Kelime tamamlanınca harfler soldan sağa sırayla basar, sonra kelime okunur | Harf `settle` 240. Dalga harf başına 40 ms arayla, toplam en çok 900 | Süre ileri sayar. Doğru harf yerinden oynamaz |
| `HiddenObject` | Bulunan nesne kalkar, listeye gider; eski yeri soluk kalır | `lift` 200, `flow` 360, sonra `sasir` 1500 | Listede adı ve tiki belirir; sürüklemeye gerek yok |
| `GameCard` | Dokununca kart iner, üstündeki çizim bir an geride kalıp yerine oturur | Basış 100, çizim `settle` 240 | Kilit yok. Sırası gelmemiş oyunun adı okunur ve ne zaman geleceği yazar |
| `JourneyMap` | Yalnızca yeni yürünen yol adım adım çizilir; eski izler durur. Gezilen şehre dokununca penceresi açılır | Adım başına 170, Tofy `yuru` | Sıradaki durak bir kez öne çıkar (`settle` 240), yanıp sönmez |
| `CityWindow` | Parmağın içinden şehre girilir. Şehirde dokunulan her nesne adını söyler | Giriş 3000, dokununca biter. Nesne `lift` 160 | Aynı anda tek kelime çalar |
| `VisitedDays` | Bugünün izi günün sonunu beklemez, ilk görev bitince basılır | `settle` 240 | Toplam günü yazar. Boş gün adlandırılmaz |
| `InkCounter` | Mürekkep damlası biten görevden kalkar, sayaca düşer, rakam yukarı kayar | `lift` 160 ve `settle` 240 | Yalnızca artar. Ekran okuyucu bir kez duyurur |
| `Celebration` | "Pati çak" çocuğun dokunmasını bekler; çocuk çakınca yıldızlar sırayla basılır. Cümle yapılan işi söyler. Zeminde tek dev iz birkaç derece dönerek yerleşir | Görev 1900, şehir 2800. Yıldız `press` 80 ve `settle` 180, arada 110. Bir kez | Çocuk dokunmazsa da biter. Ağdan veri beklemez [B1] |
| `NavigationBar` | Seçilen ikon basar, altında yastık biçimli bir işaret belirir | İkon en çok 420, işaret `settle` 240 | Bir kez oynar. Kelime koyulaşır; kalınlaşırsa genişlik değişir |
| `LoadingState` | 8 saniyeden uzun beklemede çocuk patiyi çalabilir: "Tap the paw while we pack." | Parmak 480. İlk 1 saniye boş | Dokunuş yüklemeyi etkilemez. Tofy yok. Azaltılmış harekette parmaklar sabit, yazı değişir |
| `DayDone` | Zeminde dev iz, önünde dinlenen Tofy. Tek buton kapatır; yeni ders butonu yok | `mola` bir tur, sonra durur | Mola da kutlanır [R, s. 11] |

### Genel bileşenler

| Bileşen | Kurulacak etkileşim | Hareket ve bütçe | Not |
|---|---|---|---|
| `Slider` | Topuz her adımda hafif bir titreşim olayı verir | Parmağı izler, bırakınca `settle` 180 | Titreşim için elimizdeki en sağlam dayanak [R, s. 4] |
| `Checkbox`, `RadioGroup`, `Switch` | İşaret damga gibi eğik gelir, düz oturur | `settle` 180-240 | Eğim yalnızca `child` için |
| `Tabs`, `SegmentedControl` | Seçim zemini kayar, ulaştığı yazı koyulaşır | `flow` 280 | Seçim biçimle de belli olur |
| `Stepper` | Biten adımın numarası tike döner, tik basılır | `settle` 240 | Kalan adımın kontrastı düşmez |
| `Carousel` | Son kartta durur, başa sarmaz. Bulunulan nokta genişler | `flow` 280, nokta `opacity` 150 | Kendiliğinden ilerlemez. Yuvarlak nokta; parmak biçimi beceriye ayrıldı |
| `PinInput` | Rakam gelince kutu dolar | `opacity` 100 | Yanlış kodda sallanma yok; cümle söyler |
| `PullToRefresh` | Çektikçe dört parmak sırayla dolar | Parmağı izler, bırakınca `settle` 180 | Yenileme butonu da bulunur |
| `EmptyState` | Tofy kenardan bir kez bakar, sonra durur | `giris` 2,0 sn, bir kez | Yalnızca `child`. İlk adımı söyler |
| `ReportBars` | Çubuklar ilk açılışta bir kez uzar | `flow` 360, çubuk arası en çok 60 | Sonraki açılışta hareketsizdir |
| `Icon` | Yalnızca durum anlatan ikon canlanır: dinle, yeniden, doğru, konuş, favori, indir | En çok 420, tek tur | Süs ikonu kıpırdamaz |

### Eğlenceli yapılmayacaklar

`ParentGate`, `Dialog`, `Alert`, `Banner`, `OfflineState`, `ReportCard`, `ChildRow`, `ActivityRow`, `FileUpload` ve yetişkin form alanları sakin kalır; yukarıda yazılandan fazlası eklenmez. `ParentGate` çocuğa çekici gelirse işini yapamaz. Hata, silme ve rapor ekranında Tofy ve şaka yoktur.

### Bitti saymadan önce

- [ ] Hareketin her karesinde dokununca son durum geliyor.
- [ ] Hareket yavaş telefonda ve %200 yazıda da denendi.
- [ ] Ses kapalıyken ve gri tonda anlam eksilmiyor.
- [ ] Kutlama ekranı yalnızca klavyeyle ve ekran okuyucuyla geçiliyor.
- [ ] Aynı anda ikinci bir hareket başlamıyor.
- [ ] Cümlede "wrong", "lost", "fail", "hurry", "perfect" geçmiyor.

## Kaynaklar ve güven

**Tamamı okundu**

- [R] [The Duolingo Method for App-based Teaching and Learning](https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_duolingo_method_2023.pdf), Duolingo'nun kendi raporu, Ocak 2023, 19 sayfa. Hakemli makale değil.
- [A] [Behind the Design: Duolingo](https://developer.apple.com/news/?id=jhkvppla), Apple'ın tasarım başkan yardımcısıyla söyleşisi, Haziran 2023.

**Duolingo'nun kendi sayfaları, arama metninden.** Bu oturumun ağ izni Duolingo'nun sitesini kapsamıyor. Bir rakam karar verdirecekse önce sayfası açılmalı.

- [B1] [Android performance](https://blog.duolingo.com/android-app-performance/)
- [B2] [Why Duolingo switched from hearts](https://blog.duolingo.com/duolingo-energy/)
- [B3] [Lip syncing lessons](https://blog.duolingo.com/world-character-visemes/)
- [B4] [Home screen redesign](https://blog.duolingo.com/new-duolingo-home-screen-design/)
- [B5] [Learning with hearing aids](https://blog.duolingo.com/learning-with-hearing-aids/)
- [B6] [The streak and habit research](https://blog.duolingo.com/how-duolingo-streak-builds-habit/)
- [B7] [Time Spent Learning Well](https://blog.duolingo.com/time-spent-learning-well/)
- [B8] [Help Center: leaderboards](https://www.duolingo.com/help/leaderboards-and-league)
- [B9] [Copy testing](https://blog.duolingo.com/copy-testing-experiments/)
- [B10] [Privacy policy](https://www.duolingo.com/privacy)
- [B11] [7 ways to switch up your practice](https://blog.duolingo.com/ways-to-practice-in-duolingo/)
- [B12] [Duologues: tasarım ekibi yazıları](https://blog.duolingo.com/duologues-design-conversations/). Cümle arama metninde geçti, hangi yazıdan alındığı kesin değil.
- [B13] [How we refreshed our core tabs](https://blog.duolingo.com/core-tabs-redesign/), 4 Şubat 2026. Kart ayrıntısı iki aramada farklı çıktı.
- [B14] [Shape language](https://blog.duolingo.com/shape-language-duolingos-art-style/)
- [B15] [Reshaping Duo](https://blog.duolingo.com/reshaping-duo/)
- [B16] [Building character](https://blog.duolingo.com/building-character/)
- [B17] [Streak milestone animation](https://blog.duolingo.com/streak-milestone-design-animation/)
- [B18] [Server-driven UI](https://blog.duolingo.com/server-driven-ui/)
- [B19] [Flashcards](https://blog.duolingo.com/duolingo-flashcards/)
- [B20] [Bird's Eye](https://blog.duolingo.com/birds-eye-a-powerful-tool-for-exploring-app-screenshots/)
- [B21] [Baseline Profiles](https://blog.duolingo.com/slashed-android-startup-time-baseline-profiles/)
- [B22] [Improving Duolingo, one experiment at a time](https://blog.duolingo.com/improving-duolingo-one-experiment-at-a-time/). Deneme sayısı [öğrencilerle çalışma yazısında](https://blog.duolingo.com/how-duolingo-works-with-learners/) geçiyor olabilir.
- [B23] [Giving our characters voices](https://blog.duolingo.com/character-voices/)
- [B24] [The Duolingo Handbook](https://blog.duolingo.com/handbook/). "Tamamlanmış ilk sürüm" cümlesi ikinci elden bir özetten okundu.
- [B25] [Frontend prediction](https://blog.duolingo.com/frontend-prediction/)
- [B26] Koyu mod duyuruları: [iOS, Mayıs 2020](https://x.com/duolingo/status/1258411479453368320), [Android](https://twitter.com/duolingo/status/1309120060934492165)
- [B27] [Adventures](https://blog.duolingo.com/adventures/)
- [B28] [Widget](https://blog.duolingo.com/widget-feature/)
- [D1] [Kılavuz: renk](https://design.duolingo.com/identity/color)
- [D2] [Kılavuz: çizim](https://design.duolingo.com/illustration)
- [D3] [Kılavuz: ses](https://design.duolingo.com/writing/voice) ve [ton](https://design.duolingo.com/writing/tone)

**İş ortakları, arama metninden**

- [O1] [Rive: Lily'nin görüntülü araması](https://rive.app/blog/duolingo-s-ai-powered-video-call-brings-lily-to-life). Rakamlar satıcının anlatımı.
- [O2] [Rive: tasarımcı ile yazılımcı arasındaki rol](https://rive.app/blog/creative-technologists-duolingo-s-solution-to-the-designer-to-developer-handoff)
- [O3] [Monotype: Feather](https://www.monotype.com/resources/duolingo-custom-font-inspired-their-owl-mascot-duo)
- [O4] [Figma: The Duolingo method](https://www.figma.com/blog/the-method-duolingo/), Ağustos 2025

**Üçüncü taraf, zayıf dayanak**

- [Ü1] [Renk kodları](https://brandpalettes.com/duolingo-colors/)
- [Ü2] [Yazı arşivi](https://fontsinuse.com/uses/59497/duolingo-app). Bir okur yorumu gövde yazısının değiştiğini öne sürüyor, doğrulanamadı.
- [Ü3] [Buton, kare kare](https://60fps.design/shots/duolingo-button-tactile-interaction)
- [Ü4] [Ekran kataloğu](https://screensdesign.com/apps/duolingo-language-lessons/)
- [Ü5] Ses tasarımcısının kendi sayfaları: [ders sesleri](https://ambroseyu.com/work/duolingo-core-product-sounds), [ses kimliği](https://ambroseyu.com/work/duolingo-sonic-identity). Rolü bağımsız doğrulanmadı.
- [Ü6] [Okul bölgesinin web denetimi, Mart 2023](https://www.berkeleyschools.net/wp-content/uploads/2023/05/Web-Accessibility-Testing-Checklist-v3-Duolingo-1.pdf)
- [Ü7] [AppleVis: VoiceOver kullanıcısının yorumu](https://applevis.com/forum/ios-ipados/duo-lingo-accessible-voiceover)
- [Ü8] [Uygulama karşılama örnekleri](https://uxcam.com/blog/10-apps-with-great-user-onboarding/)

**Kaynağı bulunamadı.** Bu konularda iddia yazılmadı:

- Token adları ve düzeni, Figma değişkenleri
- Kabarık butonun gerekçesi, liste ve form kuralları, ikon kuralları
- Ses efektlerinin süresi, cevap anındaki titreşim
- Koyu modun renk kararları
- Renk körlüğü, kontrast ve ekran okuyucu çalışması
- Hareket süreleri ve eğrileri
