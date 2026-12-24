# TofyGo Design System: son tur

Design system'i baştan sona tara, kusurları düzelt, eksikleri tamamla ve hepsini canlıya çıkar. Dört şey kusursuz olacak:

1. **Arayüz ve deneyim.** Ödül jürisinin önüne konacak kalitede.
2. **Mimari.** Yarın aynı sistemden, yalnızca marka paketi değiştirilerek başka markalı klon ürünler çıkabilecek.
3. **Ses ve titreşim.** Görüntüyle aynı anda, tek bir dil gibi çalışacak.
4. **Dokümantasyon.** Her şeyi göstererek anlatacak.

Önce oku: `CLAUDE.md`, `docs/BRIEF.md`, `docs/ilerleme.md`, `docs/kabul-listesi.md`, `docs/build-log.md`, `docs/bilesen-yazimi.md`, `docs/decisions/`.

## Çalışma biçimi

- **Faz ve onay noktası yok.** İşin tamamı bitene kadar bana onaya gelme, soru sorup bekleme. Bu dosya `CLAUDE.md` içindeki DUR noktalarının, "onaysız yayın yok" satırının ve `docs/BRIEF.md` 15 ile 16. bölümdeki faz, PR ve onay kurallarının yerine geçer.
- **`main` dalına doğrudan yaz ve canlıya çıkar.** Storybook, kitap ve GitHub sürümü dahil. npm'e yayın, başka depoya yazma, geçmişi silme ve ücretli servis bu işin dışında.
- **Takılınca seçimini yap.** En mantıklı yolu seç, nedenini `docs/decisions/` içine yaz, devam et. Erişemediğin bir şey varsa işin kalanını bitir ve sonda tek listede bildir.
- **Önce ölç, sonra düzelt.** Bulguları `docs/son-tur/bulgular.md` içine yaz: nerede, ne oluyor, nasıl görülür, durumu. Aynı hata birden çok yerdeyse ortak parçada çöz ve tekrarını yakalayan test ekle.
- **Görüntüye bak.** Test geçti diye bitti sayma. Değişen her şeyi web ve native önizlemesinde, açık ve koyu modda, 375 × 667, 390 × 844, 768 ve 1280 px'te aç ve gözünle kontrol et.
- **Denemediğini "geçti" diye yazma.** Bu ortamda denenemeyenleri (gerçek cihaz, titreşim hissi, elle VoiceOver ve TalkBack, orta sınıf telefonda kare hızı) ayrı listele.
- **Marka kuralları geçerli.** Yalnızca kırmızı kuralı değişiyor (2. bölüm). Gölge, gradyan, ince ikon, siyah ve gri yok; Tofy yeniden çizilmez; çocuk ekranında baskı dili yok.

## 1. Bilinen kusurlar

24 Aralık sabahı `main` dalında görüldü. Bu arada düzelttiklerin varsa geç.

| Kusur | Beklenen |
|---|---|
| `CLAUDE.md` ve `docs/BRIEF.md` hâlâ faz ve DUR kuralı taşıyor | İkisi de bu dosyayla aynı şeyi söyler. Matristeki `phase` alanı ve belgelerdeki faz dili de kalkar |
| `pnpm verify` içinde `taze` düşüyor: üretilen dosyalar eski | Üretilen dosyalar kaynağıyla aynı |
| `tip` düşüyor: `apps/kitap` içinde yalnızca `package.json` ve `tsconfig.json` var, kaynak kodu depoda yok | Kitap sitesi var, derlenir, `kitap` ve `site` adımları geçer |
| Depoda siteyi yayınlayan bir iş akışı yok, ama kurulum linkleri GitHub Pages'e gidiyor | 9. bölüm |
| Görsel karşılaştırmanın referans görüntüleri yok | Son görünüm oturunca üretilir |
| `docs/kabul-listesi.md` sonuç sütunu boş | Her satırda sonuç ve kanıtın yolu |
| 375 × 667 px'te `FeedbackBar`, seçilen kartın kelimesini ve "Not yet" yazısını örtüyor | Çubuk açılınca seçilen kart ve yazısı görünür kalır, %200 yazı dahil |
| Durum yazısı çıkınca yan yana kartların kelimeleri farklı yüksekliğe kayıyor | Yazının yeri baştan ayrılır, hiçbir şey zıplamaz |
| 1280 px'te soru, cevap ve pasaport ekranlarında içerik üstte küçük kalıyor, ekranın yarısı boş | Tablet ve masaüstü için o genişliğe göre kurulmuş düzen |
| "Ses ve titreşim" sayfasındaki kopyalanabilir kodda paket adı yerine bilgisayarın dosya yolu çıkıyor | Bütün kod örnekleri taranır, dosya yolu içeren örnek denetimi düşürür |
| Aynı sayfada ilk ses grubunun başlığı görünmüyor, diğerlerininki görünüyor | Hepsi görünür |

## 2. Kırmızı danger

Bu benim kararım: sistemde kırmızı danger olacak. Bugünkü `critical` rolü mor çiziliyor ve 0007 numaralı karar kırmızıyı yasaklıyor. Onun yerine geçen yeni bir karar kaydı yaz ve kırmızıyı yasaklayan her yeri güncelle: `CLAUDE.md`, `AGENTS.md`, `DESIGN.md`, `docs/BRIEF.md`, kabul listesi, yazım kılavuzu, matris, ilgili belge sayfaları, lint, marka denetçisi, MCP verisi. Lint artık danger token'ı dışındaki kırmızıyı yakalar.

- **Ad:** `critical` her yerde `danger` olur. İki ad kalmaz.
- **Tehlikeli eylem:** silme, hesabı kapatma, geri alınamayan işlem.
- **Hata:** geçersiz alan, başarısız yükleme, kaydedilemeyen değişiklik, ödeme hatası.
- **Yalnızca yetişkin ekranı.** Çocuğun yanlış cevabı sarı `not-yet` kalır. `child` içinde `danger` geliştirme modunda uyarı verir. Yetişkin formundaki hata `not-yet` değil `danger` olur.

Başlangıç renkleri. Oranlar ölçüldü; kontrast denetimi geçmezse tonu değiştir, kuralı gevşetme.

| Rol | Açık | Koyu |
|---|---|---|
| Dolgu | `#C62838`, beyaz yazı 5,58 | `#FF8E93`, Night Train yazı 5,93 |
| Basılı dolgu | `#A31C2F`, beyaz yazı 7,60 | `#FFB3B6`, Night Train yazı 7,69 |
| Açık zemin | `#FFE4E3` | `#5E2145`, Morning yazı 10,94. Yüzeyden zor ayrılır, kenarla kullan |
| Metin | `#A31C2F`, en kötü zeminde 5,62 | `#FF8E93`, en kötü zeminde 4,80 |
| Kenar ve ikon | `#C62838`, en kötü zeminde 4,13 | `#FF8E93` |
| Yüksek kontrast | `#7A1424`, en kötü zeminde 7,96 | `#FFCFD0`, en kötü zeminde 7,59 |

**Token'lar:** `ref.red.*`, `fill.danger.{default, pressed, subtle}`, `text.{danger, on-danger, on-danger-subtle}`, `border.danger`, `icon.danger`, sonra bileşen token'ları. Dört modda değer ver, çiftleri `contrast.json` dosyasına ekle.

**Bileşenler:**

- Eylem: Button, IconButton, Link, DropdownMenu, ContextMenu, SwipeActions, ActionBar, silme onayı penceresi
- Hata: bütün form alanları, Checkbox, CheckboxGroup, RadioGroup, Fieldset, FileUpload
- Mesaj: Alert, Banner, Toast, Badge, başarısız ProgressBar

**Kurallar:** Renk körlüğünde bu kırmızı koyu yeşile ve koyu sarıya yaklaşıyor, bu yüzden danger her yerde ikon ve kelimeyle gelir. Buton ne sileceğini söyler ("Sınıfı sil"). Onay penceresinde odak güvenli seçenekte başlar. Geri alınabilen işlemde onay yerine "Geri al" sunulur. Ekranda en çok bir dolu danger butonu olur. Titreme ve kırmızı parlama yok.

## 3. Mimari: atomik yapı ve değişebilen marka

Hedef: aynı sistemden, bileşen koduna dokunmadan, bambaşka görünen ikinci bir ürün çıkarabilmek. TofyGo ilk marka paketidir, sistemin kendisi değildir.

**Bugün ne var.** Temel sağlam: 1.358 bileşen token'ının hiçbiri ham değere atlamıyor, bileşen kodunda elle yazılmış renk yok. Klon için eksik olanlar:

- Token'larda marka ekseni yok. Yalnızca tema, kontrast ve kitle var.
- 29 anlamsal renk adı TofyGo'nun dünyasını taşıyor: `tone.passport.surface`, `ink.city-park.fill`, `logo.tofy`, `border.empty-stamp`.
- Dışa açık prop değerleri de öyle: `avatarInks` ve `surfaceTones` içinde `passport`, `dusk`, `street-light`, `night`.
- Genel bileşenler markanın çizimini içinden çağırıyor: EmptyState, HintButton ve FeedbackBar Tofy'yi, Spinner ve Surface pati izini çiziyor.
- Marka çizimlerinin rengi dosyada sabit, token değişince değişmiyor.
- Hazır metinlerde ve sağlayıcı bileşenin adında marka adı geçiyor.

**Kurulacak yapı.** Bağımlılık yalnızca aşağı doğru gider, ters yöndeki içe aktarma denetimi düşürür.

| Katman | İçinde | Marka bilir mi |
|---|---|---|
| Ekran örnekleri | Soru, rapor, panel | Evet |
| Ürün bileşenleri | Tofy, pasaport, damga, şehir, pati, mürekkep | Evet |
| Birleşik bileşen | Dialog, DatePicker, Table, NavigationBar | Hayır |
| Temel bileşen | Button, TextField, Badge | Hayır |
| Temel parça | Basma, odak, alan çerçevesi, yazı, yüzey | Hayır |
| Bileşen token'ı | `button.fill.primary` | Hayır |
| Anlamsal token | `fill.primary.default` | Hayır, adlar iş söyler |
| Marka paketi | Ham renkler, font, köşe karakteri, hareket eğrileri, sesler, titreşim, logo, maskot, imza biçim, çizimler, hazır metinler, dil kuralları | Kendisi |

- **Adlar iş söyler, renk ya da marka söylemez.** `tone.passport` yerine rolü anlatan bir ad seç. Değişikliği ilk sürümden önce yap, eski adı yaşatma.
- **Marka tek klasördür:** `brands/tofygo/`. Şeması var; eksik ya da kontrastı yetmeyen değerde derleme durur ve neyin eksik olduğunu söyler. Önek ve paket adı da buradan gelir.
- **Maskot ve imza biçim takılıp çıkarılır.** Genel bileşen "karakter", "yükleme işareti", "boş ekran çizimi" yuvası ister; TofyGo oraya Tofy'yi ve patiyi koyar. Maskotu olmayan markada bileşen eksik görünmez.
- **Her marka kendi CSS ve native çıktısını üretir.** Kullanılmayan marka pakete girmez, 15 KB sınırı marka başınadır.
- **Token sayısı gerektiği kadar.** Hiç kullanılmayan ya da aynı işi iki adla yapan token'ı temizle.

**Kanıt.** Sözle değil, çalışan iki deneme markasıyla göster. Adlarını ve görünüşlerini sen uydur, gerçek bir markaya benzemesinler:

- Biri keskin köşeli, maskotsuz, tek fontlu ve ciddi. Diğeri hap köşeli, canlı ve kendi basit maskotu olan.
- `packages/` içindeki bileşen kodunda tek satır fark yok. Yalnızca marka klasörü eklenir.
- Aynı on ekran üç markada yan yana çizilir. Dört mod, bütün erişilebilirlik ve taşma denetimleri üçünde de geçer.
- Sızıntı testi: deneme markasının çıktısında TofyGo'nun adı, rengi, çizimi ya da sesi bulunursa düşer.
- Dönüşümden önceki ve sonraki TofyGo ekranları karşılaştırılır. TofyGo'nun görünüşü değişmez.
- `pnpm marka:yeni <ad>` komutu boş paketi açar, eksikleri sırayla söyler. Storybook araç çubuğunda marka seçimi bulunur.

**Token bağını dene.** Bir ham değeri geçici değiştir; web, native ve Figma çıktısında onu kullanan her yerin değiştiğini, başka hiçbir yerin değişmediğini göster. Renk, boşluk, köşe, yazı, süre, ses ve titreşim için tekrarla.

## 4. Bileşenler

**Tarama.** Her bileşen için bir satır: `docs/son-tur/bilesen-karnesi.md`. Hücreler "geçti", "düzeltildi" ya da "uygulanmaz, çünkü ...".

| Açı | Bakılacaklar |
|---|---|
| UI | Hizalama, boşluk, köşe, ikon ağırlığı, aynı boydaki kontrollerin aynı yüksekliği, uzun metin, tek harf, boş içerik |
| UX | İşi ilk bakışta belli mi, her dokunuşun cevabı var mı, hatadan dönüş yolu var mı, 48 × 48 px dokunma, tek elle kullanım |
| Durum | Varsayılan, üzerine gelme, basılı, odak, seçili, pasif, salt okunur, yükleniyor, boş, doğru, henüz değil, danger ve birleşimleri. Hikâyesi olmayan durum denetimi düşürür |
| Mod | Açık, koyu, ikisinin yüksek kontrastı, iç içe tema, açılan katmanda tema, tema değişirken parlama olmaması |
| Kod | İki kütüphanede aynı prop ve varsayılan, aynı kavrama aynı ad, ref, kontrollü ve kontrolsüz kullanım, sunucuda çizim, gereksiz yeniden çizim olmaması |
| Erişim | Klavye, ekran okuyucu, odağın geri dönüşü, %200 yazı, azaltılmış hareket |
| Platform | Web ve native yan yana. Fark ya düzelir ya nedeni yazılır. Android ve iOS simülatöründe çalışır, `native-kanit` dalındaki iş biter |

**Hap biçim.** Button ve benzerlerine hap (pill) sürümü ekle.

- `shape="rounded" | "pill"` propu: Button, IconButton (daire), ButtonGroup, ToggleButton, SegmentedControl, Tabs, SearchField, tek satırlı alanlar, Select, Pagination.
- Marka paketi varsayılan biçimi seçer, böylece bir klon tek değerle baştan sona hap olabilir. TofyGo'nun varsayılanı bugünkü köşesi olarak kalır.
- Hap biçimde yan boşluk artar, iç içe köşeler eş merkezli olur, odak halkası ve iskelet aynı biçimi izler. Yazı iki satıra inerse köşe tek satırın yarıçapında kalır, şekil bozulmaz.
- Şık, Textarea ve çok satırlı parçalarda hap yok. Aynı grupta iki biçim karışmaz.
- Bütün boylar, çeşitler, durumlar ve modlar matrise, testlere ve belgeye girer.

**Eksik bileşenler.** `https://component.gallery/components/` ve `https://designsystem.gallery/components` listelerinin tamamını bizimkilerle eşleştir: `docs/son-tur/galeri-karsilastirmasi.md`. Karar: var, başka adla var, eklendi, gerek yok ve nedeni. Ölçü sayı değil: bu üründe ya da olası bir klonda onu kullanacak ekran var mı?

- **Güçlü adaylar:** AlertDialog, Form ve ErrorSummary, ButtonGroup, ToggleButton, MultiSelect, FilterBar, DateRangePicker, CopyButton, QRCode, CoachMark (Tofy'nin var olan `point` hareketiyle), Timeline, Timestamp, Footer; Label, HintText ve FieldMessage ortak alan parçaları olarak.
- **Büyük olasılıkla gereksiz:** zengin metin ve kod düzenleyici, renk seçici, ağaç görünümü, aktarma listesi, yıldızlı puan, yapay zekâ sohbeti.
- Önce var olan bileşenle kurulabiliyor mu bak. Eklenen her bileşen diğerleriyle aynı seviyede biter.

## 5. Hareket ve mikro etkileşim

Matriste 38 bileşenin hareketi "Yok". Her biri için karar ver: gerçekten durgun mu olmalı, yoksa eksik mi? Text ve Divider durgun kalabilir; TextField, Alert, TagInput, Skeleton, EmptyState, OfflineState ve ReportCard için gerekçesiz "Yok" kabul etme.

Her hareket dokunuşu onaylar, değişeni gösterir, nereden geldiğini anlatır ya da bir başarıyı kutlar. Hiçbirini yapmıyorsa ekleme. Özellikle bak:

- Basma, bırakma, seçme ve anahtarların aynı elden çıkmış gibi hissettirmesi
- Hatanın belirmesi ve düzelince kaybolması; listeye ekleme, çıkarma, sıralama, geri alma
- Pencere ve menünün açıldığı yerden çıkıp oraya dönmesi, yarıda kesilebilmesi
- Yüklemeden içeriğe geçişte zıplama olmaması
- 16 Tofy hareketinin ve üç pati hareketinin doğru bileşende, doğru anda kullanılması

Süre ve eğri yalnızca token'dan gelir. Aynı anda bir büyük hareket olur. Azaltılmış harekette son durum 150 ms'de belirir. Animasyon `transform` ve `opacity` kullanır, istisnanın nedeni yazılır.

## 6. Ses ve titreşim

Burada bir ses tasarımcısı, bir UX tasarımcısı ve bir sesli arayüz (VUI) uzmanı gibi düşün. Çocuk ekrana bakmadan da doğru yaptığını, damganın bastığını ve sıranın kendisinde olduğunu anlayabilmeli. Sesi ve titreşimi kapatan da hiçbir bilgi kaybetmemeli.

**Bugün ne oluyor.** Web kütüphanesinde görüldü, native'de de bak:

- Titreşimi gerçekten çalan kod yok. Sistem yalnızca ad veriyor, gerisini uygulamaya bırakıyor.
- Belgedeki örnek her dokunuşta yeni bir ses oynatıcı kuruyor. Native örneği hep ilk çeşidi çalıyor, dört çeşitli "doğru" sesi dönmüyor.
- Ana buton ile "henüz değil" aynı titreşimi veriyor. "Doğru" ile şehir kutlaması da aynı.
- İngilizce kelime çalarken ya da çocuk konuşurken sesler susuyor ama titreşim susmuyor. Titreşim mikrofona karışabilir.
- `mic-on` sesiyle kayıt aynı anda başlıyor, ses kaydın içine girebilir. `mic-off` hiç duyulmuyor, çünkü ses kapısı o sırada kapalı.
- Şehir kutlamasında `city-done` ile `tofy-jump` 20 ms arayla üst üste biniyor. Görev kutlamasında damganın sesi var, titreşimi yok.
- `passport-open`, `app-open`, `signature` ve `signature-short` seslerini hiçbir bileşen çalmıyor. 10 müzik dosyası sistemde hiç yok.

**Tek an, tek zaman çizgisi.** Bileşen ayrı ayrı ses ve titreşim istemez, bir an ister: "doğru", "damga", "sıra sende". O anın görüntüsü, sesi ve titreşimi aynı zaman çizgisinden, hareketin vurduğu karede başlar. Zaman farkı token'dır.

- Ses ile titreşim arasındaki hedef 25 ms'nin altı. Fark kaçınılmazsa titreşim önce gelir; sesin önden gelmesi daha kolay fark edilir.
- Bluetooth kulaklıkta ses gecikir. Görüntü ve titreşim onu beklemez.
- Aynı anda tek efekt çalar. Öncelik: öğretilen kelime, çocuğun konuşması, sonuç, kutlama, dokunuş, müzik.
- Art arda hızlı dokunuşta ses ve titreşim yığılmaz. Sayfa kaydırma ve kendiliğinden olan hiçbir şey titremez.

**Titreşim dili.** Aşağıdaki başlangıçtır; hisleri sen kur, adları ve değerleri token yap. Farklı anlam farklı his verir, aynı anlam her yerde aynı hissi verir.

| An | His | Sesle ilişkisi |
|---|---|---|
| Seçim, kaydırıcı adımı | Çok hafif tek tık | Sesin başlangıcıyla |
| Ana buton | Net, kısa tek vuruş | Butonun oturduğu anda |
| Doğru | İki kısa vuruş, ikincisi güçlü | Melodinin iki notasıyla |
| Henüz değil | Tek, yumuşak, yuvarlak | Butondan ayırt edilir, uyarı ya da hata deseni değildir |
| Pati parmağı | Yumuşak basış | Dört beceride aynı aile |
| Damga | Ağır ve tok | Kâğıda değdiği karede |
| Görev ve şehir bitti | Melodinin vurgularını izleyen kısa desen | Şehir görevden zengin |
| Sıra sende, kayıt bitti | Birer tık | Kayıt açılmadan önce, kapandıktan sonra |
| Danger | Geri alınamayan işlem onaylanınca tek net vuruş | Ses yok |

**Cihaza göre.**

- iOS: sistem titreşimlerini belgelenmiş anlamıyla kullan. Özel desen gerekiyorsa Core Haptics.
- Android: önce sistemin hazır eylem sabitleri. Cihaz net bir tık veremiyorsa uğultulu titreşim yerine hiç titreşim verme.
- Web: Android Chrome'da var, Safari'de yok. Desteklenmeyen yerde sessizce atlanır, sesin ve görüntünün zamanı değişmez.
- Oynatıcı ayrı, hazır bir pakettir ve sağlayıcıya tek satırla takılır. Sesleri önceden yükler, oynatıcıları yeniden kullanır. Bileşen paketleri küçük kalır. 0005 numaralı kararı buna göre güncelle.

**Konuşma akışı.** Çocuk bir konuşma sınavına hazırlanıyor, bu akış sistemin en hassas anı.

1. Örnek kelime çalar ve biter. Mikrofon kendiliğinden açılmaz, çocuk dokunur.
2. `mic-on` sesi ve tık tamamen biter, **sonra** kayıt başlar. Halka "sıra sende" der.
3. Dinlerken efekt, müzik ve titreşim yok. Duyduğunu yalnızca halka gösterir.
4. Sessizlikte hemen kapanmaz. Çocuk düşünür ve duraksar; bekleme süresi yetişkinden uzundur ve token'dır. İstediği an kendisi bitirebilir.
5. Kayıt kapanır, **sonra** `mic-off` duyulur.
6. Duyulmadıysa bu yanlış cevap değildir. `not-yet` sesi ve rengi kullanılmaz.
7. Yardım basamak basamak artar: önce örnek yeniden çalar, sonra yavaş çalar ve kelime parçalanır, sonra suçlamadan başka bir yol önerilir.
8. İzin yok, mikrofon yok, ortam gürültülü ve bağlantı yok ayrı ayrı anlatılır.

**Ayarlar.** Kütüphanede ses ve titreşim kapalı başlar. Uygulama için hazır bir ilk açılış anı ekle: kısa bir örnek çalar, kullanıcı seçer. Efekt, müzik ve titreşim ayrı ayrı açılıp kapanır, her birinin yanında dene butonu vardır. Öğretilen kelimenin sesi bunlara bağlı değildir. Cihazın sessiz moduna saygı gösterilir.

**Dosyalar.** Kaynak marka sitesi deposunda: `site/kit/ses/` ve `TofyGo-ses-tablosu.csv` (54 ses). Ses üretme, var olanı değiştirme.

- `docs/son-tur/ses-eslesmesi.md`: 54 sesin her biri için dosya, kod adı, çalan bileşen, an, titreşim karşılığı, web'de ve native'de çalıyor mu. İki imza sesi reklam ve video içinse öyle yaz.
- Sistemde yalnızca `.m4a` var. Kısa seslerin iOS, Android ve tarayıcılarda açıldığını göster.
- 10 müzik için ayrı bir oynatıcı: başlat, durdur, yumuşak geçiş, kelime çalarken 12 dB kıs, arka planda sus. `.m4a` döngüde küçük boşluk bırakabilir; kaynakta `.ogg` ve `.wav` da var, kesintisiz döneni platforma göre seç. Müzik istendiğinde yüklenir.
- Sesler ve titreşimler marka paketindedir. Klon kendi sesini takar ya da sessiz kalır.

**Ses ve titreşim stüdyosu.** Belgede, her anın hareketini, ses dalgasını ve titreşim vuruşlarını aynı eksende gösteren, oynatılabilen bir sayfa. Titremeyen bilgisayarda vuruşlar görünür.

**Denetim.** Her anın zaman çizgisini kaydeden test yaz. Üst üste binen efekt, kayıt sırasında ses ya da titreşim, sırası bozuk `mic-on` ve `mic-off` testi düşürür. His burada denenemez: iki telefonda on dakikada bitecek bir deneme kartı hazırla.

## 7. Dokümantasyon

Tasarımcı, geliştirici ve ürün yöneticisi aradığını iki tıkta bulur. Bir şey gösterilebiliyorsa yazıyla geçiştirilmez.

- **Her bileşen sayfasında:** ilk ekranda canlı örnek ve ne zaman kullanılacağı; numaralı parça çizimi; ölçü ve boşluk çizimi; bütün çeşit, boy, biçim ve durumların tek bakışta görüldüğü tablo; doğru ve yanlış örnekleri; kullanıldığı gerçek ekran; web ve native kodu yan yana; klavye ve ekran okuyucu davranışı; ses ve titreşimi.
- **Token izi:** bileşenin bir parçasına dokununca zinciri görünür: ham değer, anlamsal token, bileşen token'ı. Tersi de çalışır: bir token seçilince onu kullanan bütün bileşenler listelenir.
- **Atomik harita:** hangi bileşen hangi parçadan kurulu, tıklanabilir bir çizimle. Koddan üretilir, elle çizilmez.
- **"Yeni marka çıkarma" kılavuzu:** boş paketten çalışan ekrana adım adım, üç markanın yan yana görüntüsüyle.
- **Çizimler gerçek bileşenden üretilir.** Kod değişince eskimez, açık ve koyu modda okunur, 390 px'te küçülüp okunmaz olmaz.
- Her kod örneği boş projede çalışır ve testte derlenir. Cümleler kısa ve düz Türkçe. Prop açıklaması adını tekrar etmez, ne yaptığını söyler.
- Uzun sayfada yol kaybolmaz; Button sayfası bugün yaklaşık 15.700 px.
- `AGENTS.md`, `llms.txt` ve MCP sunucusu aynı bilgiyi verir.

## 8. README

Deponun vitrini. Baştan yaz.

- **İlk ekran:** ad, tek cümlede ne olduğu, açık ve koyu temaya uyan gerçek bir ürün görseli, canlı linkler (belge, web Storybook, native önizlemesi).
- **Bir dakikada başla:** web ve React Native kurulumu, çalışan en küçük örnek.
- **İçinde ne var:** bileşen, token, ikon, hareket ve ses sayıları. Elle yazılmaz, kaynaktan üretilir.
- **Kim nereye bakar:** tasarımcı, geliştirici, ürün yöneticisi, yapay zekâ aracı.
- **Mimari çizimi** ve yeni marka çıkarmanın özeti.
- Tema, kitle, biçim, danger, ses ve titreşim için birer kısa örnek.
- Klasörler, komutlar, desteklenen tarayıcı ve cihazlar, sürüm ve katkı düzeni, bilinen sınırlar.
- Depoda lisans dosyası yok. Lisans seçme; TofyGo adının, logosunun ve Tofy'nin haklarının saklı olduğunu yaz ve lisans kararını sonda bana hatırlat.
- Süs rozeti yığını, emoji ve ölçüsüz övgü yok. GitHub'da açık, koyu ve telefonda aç, bak. Link, sayı ve kod örneği her değişiklikte denetlenir.

## 9. Canlıya çıkış

- `main` dalına her yazışta kapılar koşar. Geçerse belge, web Storybook ve native önizlemesi GitHub Pages'te kendiliğinden güncellenir. Geçmezse canlıda son sağlam sürüm kalır.
- Her yayından sonra canlı adresi telefon ve masaüstü genişliğinde aç: link, font, görsel, ses, koyu mod. Altlıkta sürüm ve commit yazar, eski derleme hemen anlaşılır.
- İş bitince `Sürüm` iş akışıyla GitHub sürümünü çıkar, paketleri boş bir web ve boş bir telefon projesine kurup dene, sürüm notunu yaz.
- GitHub'da yalnızca benim açabileceğim bir ayar varsa (Pages gibi) kalan her şeyi hazırla, son raporun en üstüne hangi düğmeye basacağımı yaz.

## 10. Bitti sayılması için

1. `pnpm verify` içindeki bütün adımlar, hiçbir eşik gevşetilmeden, aynı commit'te geçer.
2. Canlı belge, iki Storybook ve GitHub sürümü bu commit'ten çıkmıştır.
3. İki deneme markası çalışır, bileşen kodunda fark yoktur.
4. `docs/son-tur/` tablolarında boş hücre yoktur, kabul listesi kanıtıyla doludur.
5. Boyut bütçeleri korunur. Aşan varsa küçültülür; küçülmüyorsa ölçümüyle karar kaydına yazılır.
6. Güncel kural ve belgelerde faz, DUR ya da "onay bekleniyor" diyen satır kalmaz.

## 11. Son iş: görsel ve deneyim önerileri

Bana ilk kez burada gelirsin. Her şey canlıdayken bütün sistemi, işi ilk kez gören bir ödül jürisi gibi gez: bileşenler, ekranlar, belge, web, telefon, ses.

**İki ölçüyle puanla.** Awwwards canlı web sitesini tasarım %40, kullanılabilirlik %30, yaratıcılık %20 ve içerik %10 ağırlığıyla puanlıyor; bizde karşılığı belge sitesi. Red Dot fikir, biçim ve etkiye bakıyor; arayüz deneyimi ile ses tasarımı ayrı kategoriler. Puan ödül sözü değildir, zayıf yeri bulmak içindir. Her puanın yanında ekran görüntüsü ve nedeni olur.

**Hiçbir alanı atlama.** Her biri için bugünkü hâli, puanı ve önerisi yazılır. Öneri yoksa neden yeterli olduğu yazılır.

- Renk ritmi (ekranların çoğu bugün lila), yazı ve başlık ölçeği, boşluk, biçim dili, ikon ve çizim
- Her ekran örneği: telefon, tablet, masaüstü, açık, koyu
- Soru, cevap, damga, gün sonu ve konuşma anları
- Boş, yükleniyor, hata, çevrimdışı ve ilk açılış
- Hareket, ses ve titreşim
- Yetişkin ekranları: rapor, öğretmen paneli, formlar
- Belge sitesinin girişi, gezinmesi, bileşen sayfası, araması
- Ödüllü örneklerle dürüst karşılaştırma: nerede gerideyiz, bizi ne ayırıyor

**Üç büyük fikir.** Bu sistemin akılda kalacak tek anı ne olabilir? Birbirinden gerçekten farklı üç cevap getir. Üçü de telefonda ve masaüstünde sesi ve hareketiyle çalışsın.

**Her öneri eksiksiz gelir:**

| Alan | İçinde |
|---|---|
| Sorun | Bugünkü hâli, ekran görüntüsüyle |
| Öneri | Aynı ekranın çalışan önce ve sonra hâli, kaydırarak karşılaştırılır. Açık, koyu, telefon, masaüstü |
| Neden | Kullanıcıya ve markaya ne kazandırır, hangi ölçüyü yükseltir |
| Bedel | İş miktarı, boyut ve hız etkisi, bozabileceği yer |
| Klonlara etkisi | Marka paketinde mi değişir, çekirdekte mi |

Önerileri canlıda ayrı bir sayfada topla (`/oneriler/`). Telefondan da açılsın, her öneri numaralı olsun. Etkisine göre sırala, kendi seçimini ve uygulama sıranı söyle, vazgeçtiğin fikirleri birer satırla yaz. Göstermeden önce taze gözle bir daha bak: ekranda görmediğin, marka kuralını, okunurluğu, erişilebilirliği ya da hızı bozan ve "daha modern" gibi ölçüsüz kalan hiçbir öneri listeye girmesin.

Önerilerin kodu ayrı dalda kalır, ana sisteme uygulanmaz. Ben numaralarla seçeceğim.

Son mesajın kısa olsun: canlı linkler, ne düzeldi, ne eklendi, ne denenemedi, benim yapmam gereken ne, öneriler sayfası.
