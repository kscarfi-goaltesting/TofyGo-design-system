# Bileşen seçimi

## Yazı ve düzen

### Heading
Ekranın, bölümün ya da kartın adı.
- Kullan: Her ekranın en üstünde bir tane.
- Kullanma: Sorunun cümlesiyse → QuestionHeader
- Kullanma: Geri butonu ve bir işle birlikte duruyorsa → PageHeader

### Text
Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.
- Kullan: Okunacak her cümle için.
- Kullanma: Ekranın ya da kartın adıysa → Heading
- Kullanma: Dokununca bir yere götürüyorsa → Link

### Icon
Bir işi, bir nesneyi ya da bir durumu tek bakışta anlatan küçük çizim.
- Kullan: Kelimenin yanında anlamı hızlandırmak için: dinle, ara, takvim.
- Kullanma: Dokununca bir iş yapacaksa → IconButton
- Kullanma: Yeni bir şey olduğunu haber verecekse → Indicator

### Stack
Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.
- Kullan: Bir ekranın ya da kartın içini dizmek için.
- Kullanma: Aynı genişlikte kutular satırlara bölünecekse → Grid
- Kullanma: Liste ile ayrıntısı yan yana duracaksa → SplitView

### Card
İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.
- Kullan: Bir şehri, oyunu ya da sınıfı özetlemek için.
- Kullanma: Alt alta çok sayıda benzer satır varsa → ListItem
- Kullanma: Bir oyuna girilecekse → GameCard

### Divider
Aynı kutudaki iki grubu ince bir çizgiyle ayırır.
- Kullan: Bir kartın içinde konusu değişen iki grubu ayırmak için.
- Kullanma: Boşluk iki parçayı zaten ayırıyorsa → Stack
- Kullanma: Parçalar birbirinden bağımsızsa → Card

### Image
Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.
- Kullan: Kartta, listede ya da pasaportta bir çizim ya da fotoğraf göstermek için.
- Kullanma: Görsel sorunun kendisiyse → LearningImage
- Kullanma: Yan yana dört adım anlatılacaksa → ProcessFrames

### Avatar
Kişinin damga ya da daire biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası.
- Kullan: Bir satırda ya da başlıkta kimin olduğunu göstermek için.
- Kullanma: Birden çok kişi yan yana duracaksa → AvatarGroup
- Kullanma: Kazanılan bir damga gösterilecekse → Stamp

### AvatarGroup
Bir sınıfı ya da aileyi yan yana duran işaretlerle gösterir, sığmayanı sayıyla yazar.
- Kullan: Bir kartta "bu sınıfta kimler var" sorusuna bir bakışta yanıt vermek için.
- Kullanma: Her kişiye ayrı ayrı dokunulacaksa → ChildRow
- Kullanma: Tek kişi varsa → Avatar

### Badge
Bir şeyin durumunu ya da türünü bir iki kelimeyle söyleyen, dokunulmayan küçük etiket.
- Kullan: Bir kartın ya da satırın durumunu söylemek için: "Done", "New".
- Kullanma: Dokunulacak ya da seçilecekse → Chip
- Kullanma: Yalnızca yeni bir şey olduğunu gösterecekse → Indicator

### Indicator
Bir parçanın köşesinde duran ve orada yeni bir şey olduğunu söyleyen küçük nokta.
- Kullan: Çocuğun henüz görmediği bir şey varsa: yeni damga, yeni şehir.
- Kullanma: Durumun kelimeyle okunması gerekiyorsa → Badge
- Kullanma: Hemen bakılması gereken bir haber varsa → Alert

### Grid
Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.
- Kullan: Kelime kartları, oyunlar ya da pasaport sayfaları gibi eş parçalar dizilecekse.
- Kullanma: Parçalar farklı işlerse ve alt alta duracaksa → Stack
- Kullanma: Satırlarda karşılaştırılacak sayı varsa → Table

### AspectRatio
İçindekini belli bir en boy oranında tutan boş çerçeve.
- Kullan: Bir harita, video ya da çizim alanı yer kaplamadan önce de aynı boyda duracaksa.
- Kullanma: İçinde yalnızca bir görsel varsa: oranı kendisi tutar → Image
- Kullanma: Video konacaksa: çerçevesi hazırdır → VideoPlayer

### ScrollArea
Uzun içeriği ekranın bir bölümünde kaydıran, devamı olduğunu gösteren alan.
- Kullan: Kartın içindeki kelime listesi ekranı itecekse.
- Kullanma: Bütün ekran kayacaksa: sayfanın kendisi kayar → SafeAreaScreen
- Kullanma: Kartlar tek tek gezilecekse → Carousel

### SplitView
Solda kayıtların listesi, sağda seçilen kaydın ayrıntısı.
- Kullan: Öğretmen birçok kaydı art arda açar: çocuklar, raporlar, mesajlar.
- Kullanma: Solda uygulamanın sayfaları olacaksa → SideNavigation
- Kullanma: Ayrıntı bir iki satırsa → Accordion

### VisuallyHidden
Ekranda görünmeyen, yalnızca ekran okuyucunun okuduğu yazı.
- Kullan: Anlam yalnızca çizimle veriliyorsa: üç yıldız, dolan pati.
- Kullanma: Yazı herkese gerekliyse → Text
- Kullanma: İkonun adıysa: ikonun kendi `label` prop’u vardır → Icon

### SafeAreaScreen
Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.
- Kullan: Her ekranın en dışında bir kez. Aynı kod telefonda ve web’de çalışır.
- Kullanma: Ekranın içindeki renkli bölüm için → Surface
- Kullanma: Tek bir kart için → Card

### Surface
Markanın tek renkli büyük yüzeyi: kapakta köşesinden dev pati izi taşar.
- Kullan: Karşılama, kutlama ve gün sonu gibi bir anı tam ekran anlatmak için.
- Kullanma: İlgili bilgiler bir kutuda toplanacaksa → Card
- Kullanma: Bir uyarı verilecekse → Alert

### Logo
TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.
- Kullan: Açılış, giriş ve paylaşım ekranında uygulamanın kim olduğunu söylemek için.
- Kullanma: Çocuk zaten uygulamanın içindeyse: her ekranda logo durmaz → PageHeader
- Kullanma: Tofy bir şey anlatacaksa → CharacterStage

## Eylem

### Button
Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.
- Kullan: Ekrandaki ana işi başlatmak için.
- Kullanma: Yalnızca başka bir sayfaya götürüyorsa → Link
- Kullanma: Yazıya yer yoksa ve ikon tek başına anlaşılıyorsa → IconButton

### IconButton
Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.
- Kullan: Yer darsa ve ikonu herkes biliyorsa: kapat, geri, dinle.
- Kullanma: İkonun anlamı tek başına belli değilse → Button
- Kullanma: Ekranın ana işiyse → Button

### Link
Başka bir sayfaya ya da belgeye götürür.
- Kullan: Cümlenin içinde adı geçen bir sayfayı açmak için.
- Kullanma: Bir iş yapıyorsa: kaydetmek, göndermek, başlatmak → Button
- Kullanma: Satırın tamamı bir sayfaya gidiyorsa → ListItem

### Chip
Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.
- Kullan: Çocuk birden çok konu seçecekse: "Animals", "Food".
- Kullanma: Yalnızca bir seçenek seçilecekse ve seçenek beşten azsa → SegmentedControl
- Kullanma: Yalnızca durum söylenecekse → Badge

### Toolbar
Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında.
- Kullan: Üç ya da daha çok küçük iş aynı şeye yapılıyorsa: bir ders, bir rapor.
- Kullanma: Ekranda tek ana iş varsa → ActionBar
- Kullanma: İşler seyrek kullanılıyorsa → DropdownMenu

### SwipeActions
iOS ve Android’de satırı kaydırınca çıkan ve satırdaki menüde de duran en fazla iki iş.
- Kullan: Öğretmen aynı işi art arda birçok satırda yapar.
- Kullanma: İkiden çok iş varsa → DropdownMenu
- Kullanma: Silinen geri gelmeyecekse önce sorulur → AlertDialog

### PullToRefresh
iOS ve Android’de listeyi aşağı çekerek ya da butona basarak yenileme.
- Kullan: Liste sunucudan gelir ve ekran açıkken eskiyebilir.
- Kullanma: Sayfa ilk kez yükleniyorsa → Skeleton
- Kullanma: Yükleme başarısız olduysa → Alert

### ButtonGroup
Aynı şey üstünde çalışan butonları bir arada tutar: bitişik ya da aralıklı.
- Kullan: İki ya da üç buton aynı şeyi değiştiriyorsa: yazıyı büyütmek ve küçültmek.
- Kullanma: Seçeneklerden biri seçiliyorsa → SegmentedControl
- Kullanma: İkonlu işler çoksa ve sığmayanlar bir menüye girecekse → Toolbar

### ToggleButton
Basınca açık kalan, yeniden basınca kapanan buton: altyazı, yavaş ses.
- Kullan: Bakılan şeyin bir özelliği hemen açılıp kapanacaksa: "Captions", "Slow".
- Kullanma: Ayarlar ekranında kalıcı bir tercihse → Switch
- Kullanma: Seçeneklerden yalnızca biri açık olacaksa → SegmentedControl

### CopyButton
Kısa bir yazıyı panoya alan buton: sınıf kodu, davet bağlantısı.
- Kullan: Yetişkin bir kodu ya da bağlantıyı başka bir yere yapıştıracaksa.
- Kullanma: Bağlantı başka bir telefonda açılacaksa → QRCode
- Kullanma: Bağlantı buradan bir kişiye gönderilecekse → Button

## Form

### TextField
Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.
- Kullan: Bir satırı geçmeyen yazı için: sınıf adı, e-posta, kelime.
- Kullanma: Birkaç cümle yazılacaksa → Textarea
- Kullanma: Az sayıda hazır seçenek varsa → RadioGroup

### Textarea
Birkaç cümlelik yazı alır ve yazı geldikçe uzar.
- Kullan: Çocuk bir iki cümle yazacaksa.
- Kullanma: Cevap bir iki kelimeyse → TextField
- Kullanma: Çocuk bir kelimeyi harf harf kuracaksa → SpellRow

### SearchField
Bir listede ad ya da kelime aratır; yazdıkça sonuç gelir.
- Kullan: Liste bir ekrana sığmıyorsa ve aranan şeyin adı biliniyorsa.
- Kullanma: Aranan şey seçilip forma yazılacaksa → Combobox
- Kullanma: Birkaç seçenek hep göz önünde durabiliyorsa → SegmentedControl

### NumberInput
Bir sayıyı yazarak ya da iki butonla değiştirten alan.
- Kullan: Yetişkin küçük bir sayıyı ayarlıyorsa: günlük süre, sınıf mevcudu.
- Kullanma: Yaklaşık bir değer yetiyorsa → Slider
- Kullanma: Telefon ya da okul numarasıysa: o bir sayı değil, yazıdır → TextField

### Checkbox
Tek bir evet ya da hayır sorar: kutu işaretliyse evet, boşsa hayır.
- Kullan: Kaydedince ya da gönderince uygulanan tek bir seçim için.
- Kullanma: Dokunduğu anda uygulanıyorsa → Switch
- Kullanma: Birkaç kutu aynı soruya birlikte cevap veriyorsa → CheckboxGroup

### CheckboxGroup
Aynı soruya birden çok cevap verilebilen kutular.
- Kullan: Bir soruya hiç, bir ya da birkaç cevap verilebiliyorsa.
- Kullanma: Yalnızca biri seçilebiliyorsa → RadioGroup
- Kullanma: Tek bir evet ya da hayır soruluyorsa → Checkbox

### RadioGroup
Birkaç seçenekten yalnızca birini seçtirir.
- Kullan: İki ile beş arasında seçenek varsa ve hepsi yan yana görülmeliyse.
- Kullanma: Birden çok cevap verilebiliyorsa → CheckboxGroup
- Kullanma: Bir sorunun şıklarıysa → AnswerGroup

### Switch
Bir özelliği açar ya da kapatır ve hemen uygular.
- Kullan: Ayar dokunulduğu anda uygulanıyorsa: ses, müzik, hatırlatma.
- Kullanma: Seçim ancak kaydedince uygulanıyorsa → Checkbox
- Kullanma: İki hâlin adı "açık" ve "kapalı" değilse → SegmentedControl

### Slider
Bir aralıktan yaklaşık bir değeri kaydırarak seçtiren şerit.
- Kullan: Kesin sayı önemli değildir, etkisi hemen duyulur ya da görülür: ses düzeyi.
- Kullanma: Kesin bir sayı gerekiyorsa → NumberInput
- Kullanma: İki ile beş ayrı seçenek varsa → SegmentedControl

### SegmentedControl
İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.
- Kullan: Seçenek az ve kısaysa: "Easy, Medium, Hard".
- Kullanma: Beşten çok seçenek varsa → Select
- Kullanma: Birden çok seçim yapılacaksa → Chip

### Select
Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.
- Kullan: Altı ile yirmi arasında seçenek varsa ve hepsi birden görünmek zorunda değilse.
- Kullanma: Beş ya da daha az seçenek varsa → RadioGroup
- Kullanma: Liste uzunsa ve aranan ad biliniyorsa → Combobox

### Combobox
Uzun bir listede yazarak seçim, yalnızca yetişkin ekranında.
- Kullan: Liste yirmi satırdan uzunsa: il, okul, öğrenci.
- Kullanma: Liste kısaysa → Select
- Kullanma: Listede olmayan bir şey de yazılabilecekse → TextField

### Calendar
Ayın günlerini gösterir ve bir gün seçtirir.
- Kullan: Gün, haftadaki yeriyle birlikte düşünülür: bir sonraki salı, ayın ilk haftası.
- Kullanma: Formda tek bir tarih isteniyorsa → DatePicker
- Kullanma: İki gün arasındaki aralık seçilecekse → DateRangePicker

### DatePicker
Formda bir gün: elle yazılır ya da takvimden seçilir.
- Kullan: Formda tek bir gün sorulur: rapor günü, ilk ders.
- Kullanma: Takvim hep açık duracaksa → Calendar
- Kullanma: İki gün arasındaki aralık sorulacaksa → DateRangePicker

### Fieldset
İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.
- Kullan: Uzun bir formda birkaç alan aynı şeyi anlatıyorsa: ad, okul, sınıf.
- Kullanma: Tek bir alan varsa: etiketi yeter → TextField
- Kullanma: Yalnızca seçenekler varsa → RadioGroup

### FileUpload
Yetişkinin dosya verdiği alan: seçer ya da bırakır, her dosya bir satır olur.
- Kullan: Öğretmen kelime listesi ya da sınıf listesi yükler.
- Kullanma: Çocuk ekranında. Çocuktan dosya ve fotoğraf istenmez
- Kullanma: Çocuğun resmi gösterilecekse. Fotoğraf yerine hayvanlı avatar vardır → Avatar

### PasswordField
Şifreyi gizli yazdırır, istenince gösterir.
- Kullan: Ebeveyn ya da öğretmen hesabına girerken.
- Kullanma: Çocuk giriş yapacaksa: çocuk şifre yazmaz, kod girer → PinInput
- Kullanma: Kısa bir sayı kodu isteniyorsa → PinInput

### PinInput
Kısa bir kodu karakter karakter gösteren tek alan.
- Kullan: Çocuk öğretmeninin verdiği sınıf kodunu yazıyorsa.
- Kullanma: Uzun ya da uzunluğu belli olmayan bir şey yazılacaksa → TextField
- Kullanma: Yetişkin şifre girecekse → PasswordField

### TimePicker
Günün bir saati: elle yazılır ya da listeden seçilir.
- Kullan: Bir şeyin günün hangi saatinde olacağı sorulur: hatırlatma, rapor saati.
- Kullanma: Süre sorulacaksa: 20 dakika sonra mola → NumberInput
- Kullanma: Gün sorulacaksa → DatePicker

### TagInput
Yazarak eklenen kısa etiketler, yalnızca yetişkin ekranında.
- Kullan: Kişi birkaç kısa şey yazacaksa: konu, öğrenci adı, e-posta.
- Kullanma: Seçenekler belli ve kısaysa → CheckboxGroup
- Kullanma: Listeden tek şey seçilecekse → Combobox

### RangeSlider
Bir aralığın iki ucunu aynı şeritte seçtiren yetişkin alanı.
- Kullan: Bir liste iki sınır arasında süzülecekse: 9 ile 12 yaş.
- Kullanma: Tek bir değer seçilecekse → Slider
- Kullanma: Kesin sayılar yazılacaksa → NumberInput

### LanguageSwitch
Arayüzün dilini değiştirir; üç dile kadar hepsi görünür, fazlası listededir.
- Kullan: Uygulama birden çok dilde açılıyorsa.
- Kullanma: Öğrenilen dil seçilecekse → RadioGroup
- Kullanma: Uzun bir metnin yalnızca bir parçası başka dildeyse → Text

### ThemeSwitch
Açık, koyu ya da cihazın ayarı; yetişkinin ayarlar ekranında durur.
- Kullan: Ayarlar ekranında, bir kez.
- Kullanma: Çocuk ekranında → ParentGate
- Kullanma: Dil değişecekse → LanguageSwitch

### KeyboardAwareForm
iOS ve Android’de klavye açılınca odaktaki alanı ve ana butonu görünür tutan form kabı.
- Kullan: Ekranda en az bir yazı alanı vardır.
- Kullanma: Yazı alanı bir pencerenin içindeyse. Pencere klavyeyi kendi izler → Dialog
- Kullanma: Yalnızca rakam girilecekse → NumberPad

### NumberPad
Sayıyı büyük tuşlarla yazdırır, telefonun klavyesini açmaz.
- Kullan: Çocuk bir soruya sayıyla cevap veriyorsa.
- Kullanma: Yetişkin bir ayarı değiştiriyorsa → NumberInput
- Kullanma: Uzunluğu belli bir kod yazılacaksa → PinInput

### Form
Birlikte gönderilen alanları denetler, hatayı alanına götürür, kaydın sonucunu söyler.
- Kullan: Birkaç alan tek butonla gönderilecekse.
- Kullanma: Çocuk bir soruyu cevaplıyorsa → AnswerGroup
- Kullanma: Seçim dokununca hemen geçerliyse → Switch

### ErrorSummary
Formun üstünde düzeltilecekleri sayar, her satır kişiyi kendi alanına götürür.
- Kullan: Gönderilen formda iki ya da daha çok alan düzeltilecekse.
- Kullanma: Tek hata varsa: odak alana gider, cümle orada okunur → FieldMessage
- Kullanma: Form bileşenini kullanıyorsanız: listeyi o çizer → Form

### MultiSelect
Bir listeden birden çok seçim; seçilenler tek satırda ilk adla ve kalanın sayısıyla özetlenir.
- Kullan: Beş ya da daha çok seçenekten birkaçı seçilecekse: sınıflar, günler, iller.
- Kullanma: Beşten az seçenek varsa → CheckboxGroup
- Kullanma: Yalnızca biri seçilecekse → Select

### DateRangePicker
Yetişkinin formunda iki gün arası: elle yazılır, takvimden ya da hazır aralıklardan seçilir.
- Kullan: Bir raporun, listenin ya da iznin hangi günleri kapsadığı sorulur.
- Kullanma: Tek bir gün sorulacaksa → DatePicker
- Kullanma: "Bu hafta" ve "geçen hafta" yetiyorsa → SegmentedControl

### FilterBar
Uzun listenin üstünde durur, seçileni hemen uygular ve kalan sayıyı yazar.
- Kullan: Listede yirmiden çok kayıt varsa ve kişi bir bölümünü arıyorsa.
- Kullanma: Kişi aradığının adını biliyorsa → SearchField
- Kullanma: Tek ayrım varsa ve üç dört değeri varsa → SegmentedControl

### Label
Kendi kurduğunuz alanın adını yazar ve hazır alanların etiketiyle aynı görünür.
- Kullan: Sistemde hazırı olmayan bir kontrol kurduysanız: rozet seçici, imza kutusu.
- Kullanma: Alan hazırsa: etiketi zaten içindedir → TextField
- Kullanma: Birkaç alanın ortak adı yazılacaksa → Fieldset

### HintText
Kendi kurduğunuz alanın adı altında, doldurmadan önce bilinmesi gerekeni söyler.
- Kullan: Sistemde hazırı olmayan bir kontrol kurduysanız ve adı tek başına yetmiyorsa.
- Kullanma: Alan hazırsa: `description` aynı işi yapar → TextField
- Kullanma: Sonuç ya da hata söylenecekse → FieldMessage

### FieldMessage
Kendi kurduğunuz alanın altında sonucu ikon ve tek cümleyle söyler.
- Kullan: Sistemde hazırı olmayan bir kontrolün cevabı denetleniyorsa.
- Kullanma: Alan hazırsa: `status` ve `message` aynı işi yapar → TextField
- Kullanma: Doldurmadan önce bilinmesi gereken yazılacaksa → HintText

### SoundSettings
Ses efektlerini, titreşimi ve müziği ayrı ayrı açıp kapatır; her biri açılmadan önce denenir.
- Kullan: Ayarlar ekranında, `ParentGate` arkasında ya da çocuğun kendi ayarlarında.
- Kullanma: Uygulama ilk kez açılıyorsa: tek soru yeter → SoundWelcome
- Kullanma: Açılacak şey ses değilse: hatırlatma, haftalık rapor → Switch

## Gezinme

### NavigationBar
Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.
- Kullan: Telefonda uygulamanın üç ile beş ana sayfası vardır.
- Kullanma: iPad’de ve masaüstünde, kap 840 pikselden genişse → SideNavigation
- Kullanma: Aynı sayfanın bölümleri arasında geçilecekse → Tabs

### PageHeader
Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.
- Kullan: Her ekranın en üstünde bir kez.
- Kullanma: Sayfanın içindeki bölümün adı için → Heading
- Kullanma: Sayfa yolun derininde duruyorsa üstüne eklenir → Breadcrumbs

### Tabs
Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.
- Kullan: Bölümler aynı konunun farklı yanlarıdır: damgalar, kelimeler, günler.
- Kullanma: Uygulamanın ana ekranları arasında geçilecekse → NavigationBar
- Kullanma: Aynı içeriğin görünüşü değişecekse → SegmentedControl

### Breadcrumbs
Yetişkin ekranında bulunulan sayfanın yolu ve üst sayfalara dönüş.
- Kullan: Sayfa en az iki düzey derindedir: raporlar, sınıf, çocuk.
- Kullanma: Tek üst sayfa varsa → PageHeader
- Kullanma: Adımlar sırayla yapılıyorsa → Stepper

### Pagination
Uzun bir listeyi sayfalara böler ve sayfalar arasında gezdirir.
- Kullan: Yetişkin listesinde bir ekrana sığmayan kayıt vardır: raporlar, kelime listeleri.
- Kullanma: Sırayla geçilen kurulum adımlarında → Stepper
- Kullanma: Birkaç kart yana kayacaksa → Carousel

### Stepper
Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.
- Kullan: İş iki ile beş adımda biter ve sırası bellidir: sınıf kurmak.
- Kullanma: Bir dersin soruları ilerliyorsa → LessonProgress
- Kullanma: Yalnızca bir oran gösterilecekse → ProgressBar

### SkipLink
Klavyeyle gelen kişiyi menüyü atlayıp doğrudan içeriğe götüren, yalnızca web’de bulunan bağlantı.
- Kullan: Her web sayfasında, gövdenin ilk öğesi olarak.
- Kullanma: Uygulamada: ekran okuyucu başlıktan başlığa kendisi atlar → PageHeader
- Kullanma: Sayfanın içinde bir bölüme gidilecekse → Link

### SideNavigation
iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.
- Kullan: Kap 840 pikselden geniştir.
- Kullanma: Telefonda. Aynı öğe listesi alttaki menüye verilir → NavigationBar
- Kullanma: Aynı sayfanın bölümleri arasında geçilecekse → Tabs

### ActionBar
Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır.
- Kullan: Ekranda bir ana iş varsa: "Check", "Continue", "Save".
- Kullanma: Cevabın sonucu gösterilecekse → FeedbackBar
- Kullanma: Uygulamanın bölümleri arasında geçilecekse → NavigationBar

## Açılır katman

### Dialog
Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.
- Kullan: Sayfadan ayrılmadan kısa bir form doldurulacaksa: sınıfın adını değiştirmek.
- Kullanma: Geri alınamayan bir iş onaylanacaksa → AlertDialog
- Kullanma: Yalnızca bir şeyin olduğunu söylüyorsanız → Toast

### Sheet
Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.
- Kullan: Bulunulan ekrana bağlı bir liste ya da seçim gösterilecekse.
- Kullanma: Bir karar isteniyorsa → Dialog
- Kullanma: Bir butona bağlı kısa bir açıklamaysa → Popover

### Popover
Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.
- Kullan: Bir kelimenin anlamı ya da kısa bir açıklama gerekiyorsa.
- Kullanma: Bir karar verilmesi gerekiyorsa → Dialog
- Kullanma: Yalnızca iş listesiyse → DropdownMenu

### DropdownMenu
Bir butondan açılan işler listesi.
- Kullan: Bir satır ya da kart için üçten çok iş varsa.
- Kullanma: Yalnızca bir ya da iki iş varsa → Button
- Kullanma: Formda bir değer seçilecekse → Select

### Tooltip
Bir butona bağlı, bir cümlelik açıklama.
- Kullan: Yazısız bir ikon butonunun işi daha açık anlatılacaksa.
- Kullanma: Bilgi olmadan iş yapılamıyorsa, onu ekrana yazın → Text
- Kullanma: İçinde buton, bağlantı ya da resim olacaksa → Popover

### Toast
Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.
- Kullan: İş bitti ve ekranda başka bir işareti yok: "Report saved".
- Kullanma: Bilgi okunmadan gitmemeliyse → Alert
- Kullanma: Sayfanın tamamını ilgilendiriyorsa → Banner

### Alert
Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.
- Kullan: Sayfanın bir bölümünü etkileyen durumu anlatmak için: mikrofon kapalı, dosya büyük.
- Kullanma: Birkaç saniye görünüp gidecek kısa haberse → Toast
- Kullanma: Bütün ekranı ilgilendiriyorsa, örneğin internet yoksa → Banner

### Banner
Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir.
- Kullan: Durum ekrandaki her şeyi etkiliyorsa: internet yok, yeni sürüm hazır, site bakımda.
- Kullanma: Sayfanın tek bir bölümüyle ilgiliyse → Alert
- Kullanma: Biten bir işi söyleyip gidecekse → Toast

### ContextMenu
Bir satır ya da kart için sağ tıkla, uzun basarak veya üç noktayla açılan menü.
- Kullan: Bir listedeki her satırın aynı birkaç işi varsa.
- Kullanma: Tek bir buton yetiyorsa → Button
- Kullanma: Menü bir satıra değil sayfaya aitse → DropdownMenu

### AlertDialog
Geri alınamayan işten önce yetişkine bir kez soran, yalnızca iki çıkışı olan pencere.
- Kullan: Silinen şey geri gelmeyecekse: sınıf, hesap, kayıt.
- Kullanma: İş geri alınabiliyorsa sormayın: hemen yapın, "Bring it back" butonunu gösterin → Toast
- Kullanma: Form doldurulacaksa ya da ikiden çok seçenek varsa → Dialog

### CoachMark
İlk kez gelene tek bir öğeyi gösteren, öğeyi kapatmayan balon.
- Kullan: Çocuk bir ekranı ilk kez açtıysa ve başlayacağı yer kendiliğinden anlaşılmıyorsa.
- Kullanma: Soru cevaplanmadan önce sorunun ya da şıkların yanında: cevabı gösterdiği sanılır → HintButton
- Kullanma: Açıklama her gelişte gerekliyse → Tooltip

## Veri ve içerik

### ListItem
Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.
- Kullan: Ayarlar gibi, her satırı bir sayfaya giden listelerde.
- Kullanma: Resimle anlatılan az sayıda seçenek varsa → Card
- Kullanma: Sorunun cevabıysa → AnswerOption

### Table
Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir karta ya da sıkı bir satıra döner.
- Kullan: Yetişkin birkaç kaydı aynı sütunlara bakarak karşılaştırır: kelime listeleri, haftalar.
- Kullanma: Tek bir kaydın bilgileri gösterilecekse → DescriptionList
- Kullanma: Satırda yalnızca bir ad ve bir ok varsa → ListItem

### Accordion
Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik.
- Kullan: Okuyan bütün bölümleri değil, birini arıyorsa: sorular ve yanıtlar.
- Kullanma: Tek bir parça açılacaksa → Collapsible
- Kullanma: Bölümler arasında sık sık gidip gelinecekse → Tabs

### ProgressBar
Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.
- Kullan: Haftanın kelimesi, dosyanın yüklenmesi gibi sayılabilen bir iş sürerken.
- Kullanma: Görevin içindeki soru sayısı gösterilecekse → LessonProgress
- Kullanma: Okuma, dinleme, konuşma ve yazma gösterilecekse → SkillProgress

### Spinner
Bir şey beklenirken pati izinin dört parmağını sırayla doldurur.
- Kullan: Bir parça bir saniyeden uzun sürede gelecekse.
- Kullanma: Bütün ekran beklenecekse → LoadingState
- Kullanma: Gelecek içeriğin yeri belliyse → Skeleton

### Skeleton
İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim.
- Kullan: Sayfanın düzeni belliyse ve yalnızca bilgisi bekleniyorsa.
- Kullanma: Bütün ekran yükleniyorsa → LoadingState
- Kullanma: Beklenen şey butona basınca başladıysa: butonun kendi `loading` hâli vardır → Button

### EmptyState
Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.
- Kullan: Pasaportta ilk damga, listede ilk kayıt beklenirken.
- Kullanma: İçerik yoldaysa → Skeleton
- Kullanma: Bağlantı yoksa → OfflineState

### Collapsible
İçeriğin devamını yerinde açan tek buton.
- Kullan: Ana içerik kısadır, devamı isteyen içindir.
- Kullanma: Birden çok bölüm alt alta geliyorsa → Accordion
- Kullanma: Okunması zorunlu bir uyarıysa → Alert

### Carousel
Aynı türden birkaç kartı yana dizer; parmakla ya da butonla tek tek gezilir.
- Kullan: Aynı türden kartların bakılması isteğe bağlıdır: şehirler, evde yapılabilecekler.
- Kullanma: Kartların hepsi görülmek zorundaysa → Grid
- Kullanma: Yetişkin uzun bir listede gezecekse → Pagination

### DescriptionList
Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.
- Kullan: Profil, sınıf ya da plan bilgisini okutmak için.
- Kullanma: Aynı bilgi birçok kayıt için yan yana karşılaştırılacaksa → Table
- Kullanma: Değerler burada değiştirilecekse → TextField

### AudioPlayer
Hikâye gibi uzun bir sesi çalar ve yazılı hâlini gösterir.
- Kullan: Çocuk bir hikâye ya da uzun bir metin dinleyecekse.
- Kullanma: Tek bir kelime ya da cümle çalınacaksa → AudioButton
- Kullanma: Görüntü de varsa → VideoPlayer

### VideoPlayer
Kısa bir anlatım videosunu altyazısıyla oynatır.
- Kullan: Bir şeyin nasıl olduğu hareketle daha iyi anlaşılıyorsa.
- Kullanma: Yalnızca ses varsa → AudioPlayer
- Kullanma: Tek kare yetiyorsa → LearningImage

### Timeline
Olanları gün gün, en yenisi başta anlatan yol.
- Kullan: Bir çocuğun ya da sınıfın geçmişi okunacaksa: ders, damga, rapor.
- Kullanma: Yapılacak adımlar gösterilecekse → Stepper
- Kullanma: Satıra basılıp ayrıntısına gidilecekse → ActivityRow

### Timestamp
Bir anı okuyanın saatine göre yazar ve kendisi tazeler.
- Kullan: Son dersin, raporun ya da bildirimin zamanı için.
- Kullanma: Olanlar sırasıyla anlatılacaksa → Timeline
- Kullanma: Gün seçilecekse → DatePicker

### QRCode
Telefonun kamerasıyla okunan kare kod: sınıfa katılmak ya da uygulamayı indirmek için.
- Kullan: Öğretmen sınıf kodunu tahtada ya da kâğıtta paylaşacaksa.
- Kullanma: Kodu okutacak telefon, onu gösteren telefonsa → Button
- Kullanma: Aynı ekranda başka bir sayfaya gidilecekse → Link

### FoldCard
İşi bitince tek satıra katlanan ve istenince yeniden açılan kart.
- Kullan: Kaydedilen form yerini sıradaki işe bırakıyorsa: katılma kodu, davet, gönderme.
- Kullanma: İçerik isteğe bağlı bir ayrıntıysa → Collapsible
- Kullanma: Birden çok bölüm alt alta geliyorsa → Accordion

### PagePreview
Basılacak kâğıdın ilk yüzünü küçük bir resim olarak gösterir.
- Kullan: Öğretmen ya da ebeveyn bir çalışma kâğıdı basacaksa. Ne çıkacağını basmadan görür.
- Kullanma: Kelimeyi ekranda çocuğa göstermek için → WordCard
- Kullanma: Fotoğraf ya da başka bir resim için → Image

## Soru

### QuestionHeader
Soru cümlesi ve onu okuyan dinle butonu.
- Kullan: Şıklı, eşlemeli ya da yazmalı her sorunun başında.
- Kullanma: Ekranın ya da bölümün adı yazılacaksa → Heading
- Kullanma: Yalnızca bir kelime çalınacaksa → AudioButton

### SceneCard
Konuşmanın geçtiği yer: şehrin sahnesi, konuşan komşu ve dinle butonu.
- Kullan: Dinleme sorusunun üstünde: çocuk kimi, nerede dinlediğini görür.
- Kullanma: Çocuk cevabı resme bakarak bulacaksa → LearningImage
- Kullanma: Nesneler sahnenin içinde aranacaksa → HiddenObject

### LearningImage
Sorunun ya da metnin büyük görseli ve altındaki tek cümle.
- Kullan: Soru bir görsele bakılarak cevaplanacaksa.
- Kullanma: Bir iş adım adım anlatılacaksa → ProcessFrames
- Kullanma: Tek kelime öğretiliyorsa → WordCard

### ProcessFrames
Bir işin adımlarını kare kare gösterir, istenirse çocuk kareleri sıraya koyar.
- Kullan: Bir şeyin nasıl olduğu okunurken: göl nasıl oluştu, bitki nasıl büyüdü.
- Kullanma: Tek görsel yetiyorsa → LearningImage
- Kullanma: Çocuğun kendi ilerlemesi gösterilecekse → Stepper

### AnswerOption
Sorunun bir şıkkı; dokunmak cevap vermektir.
- Kullan: İki ile dört şıktan biri doğruysa.
- Kullanma: Soru şıkları, denemeleri ve sırasıyla birlikte kurulacaksa → AnswerGroup
- Kullanma: Doğru cevabı olmayan bir seçimse → RadioGroup

### AnswerGroup
Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.
- Kullan: Doğru cevabı olan bir soru sorulacaksa.
- Kullanma: Doğru cevabı yoksa → RadioGroup
- Kullanma: Harf harf yazılacaksa → SpellRow

### FeedbackBar
Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.
- Kullan: Çocuk bir soruyu cevaplayınca, her seferinde.
- Kullanma: Görev ya da şehir bittiyse → Celebration
- Kullanma: Kısa bir haber verilecekse → Toast

### HintButton
İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.
- Kullan: Çocuk aynı soruyu iki kez denediyse.
- Kullanma: Cevaptan hemen sonra tek cümle söylenecekse → FeedbackBar
- Kullanma: Bir alanın ne istediği anlatılacaksa → Tooltip

### LessonProgress
Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.
- Kullan: Soru ekranının en üstünde, dersin başından sonuna kadar.
- Kullanma: Dört becerinin ilerlemesi gösterilecekse → SkillProgress
- Kullanma: Bir dosya ya da indirme beklenecekse → ProgressBar

## Ses ve konuşma

### AudioButton
Bir kelimeyi ya da cümleyi çalan büyük buton.
- Kullan: Çocuk bir kelimeyi ya da kısa bir cümleyi duyacaksa.
- Kullanma: Ses bir hikâye kadar uzunsa → AudioPlayer
- Kullanma: Çocuk kendisi konuşacaksa → SpeakButton

### SpeakButton
Çocuğun konuşmasını dinleyen büyük mikrofon butonu.
- Kullan: Çocuk bir kelimeyi ya da cümleyi sesli söyleyecekse.
- Kullanma: Çocuk yalnızca dinleyecekse → AudioButton
- Kullanma: Cevap seçerek verilebiliyorsa → AnswerGroup

### Waveform
Sesin sürdüğünü gösteren çubuklar.
- Kullan: Çocuk konuşurken onu duyduğumuz görünecekse.
- Kullanma: Bir işin sürdüğü gösterilecekse → Spinner
- Kullanma: Görevde ilerleme gösterilecekse → LessonProgress

## Oyun

### WordCard
Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.
- Kullan: Yeni bir kelime tanıtılırken.
- Kullanma: Kart dönüp arkasında anlamını gösterecekse → FlashCard
- Kullanma: Bir sorunun şıklarıysa → AnswerGroup

### FlashCard
Dokununca dönen büyük kelime kartı: önünde çizim ve kelime, arkasında anlamı ya da örnek cümlesi.
- Kullan: Çocuk yeni kelimeleri tek tek çalışırken.
- Kullanma: Kart dönmeyecekse → WordCard
- Kullanma: Kapalı kartlar arasından eş aranacaksa → MemoryTile

### MemoryTile
Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır.
- Kullan: Çocuk kelime ile çizimi hafızadan eşleştirecekse.
- Kullanma: Bütün parçalar baştan görünüyorsa → MatchPair
- Kullanma: Tek kart dönüp anlamını gösterecekse → FlashCard

### MatchPair
Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.
- Kullan: Üç ile altı kelime birlikte tekrar edilirken.
- Kullanma: Parçalar kapalı duracaksa → MemoryTile
- Kullanma: Tek bir soru sorulacaksa → AnswerGroup

### LetterTile
Tek harflik taş: dokununca kelimedeki yerine gider, geride yuvası kalır.
- Kullan: Çocuk bir kelimeyi harf harf kurarken.
- Kullanma: Kelimenin tamamı kurulacaksa → SpellRow
- Kullanma: Kelime parçaları seçilecekse → Chip

### SpellRow
Harf dizme oyunu: çocuk kelimeyi dinler ve tepsideki harflerden kurar.
- Kullan: Çocuk bildiği bir kelimenin yazılışını çalışırken.
- Kullanma: Kelime çizimiyle eşleştirilecekse → MatchPair
- Kullanma: Bütün bir cümle yazılacaksa → Textarea

### HiddenObject
Gizli nesne oyunu: çocuk adını okuduğu nesneyi şehrin sahnesinde bulur.
- Kullan: Çocuk kelimeyi bir sahnenin içinde ararken.
- Kullanma: Tek bir görsel hakkında soru sorulacaksa → AnswerGroup
- Kullanma: Kelime çizimiyle eşleştirilecekse → MatchPair

### GameCard
Oyun seçme kartı: tek renkli büyük yüzey, damga biçiminde ikon ve oyunun adı.
- Kullan: Çocuk bugün oynayacağı oyunu seçerken.
- Kullanma: Tek bir ana iş varsa → Button
- Kullanma: Uzun bir ders listesi gösterilecekse → ListItem

## Yolculuk

### SkillProgress
Bir şehrin dört becerisini patinin dört parmağıyla gösterir.
- Kullan: Çocuk şehirde hangi becerilerin bittiğini görecekse.
- Kullanma: Dersteki soru sayısı gösterilecekse → LessonProgress
- Kullanma: Bekleme gösterilecekse → LoadingState

### Stamp
Biten bir şehrin damgası ve henüz basılmamış damganın yeri.
- Kullan: Çocuk bir şehri bitirince.
- Kullanma: Damgaların tamamı gösterilecekse → PassportPage
- Kullanma: Kazanılan damgayı çocuk basacaksa → StampPress

### PassportPage
Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.
- Kullan: Çocuğun pasaport ekranında.
- Kullanma: Yeni kazanılan damgayı çocuk basacaksa → StampPress
- Kullanma: Tek bir damga gösterilecekse → Stamp

### StampPress
Kazanılan damgayı çocuğun kendi eliyle bastığı pasaport sayfası.
- Kullan: Çocuk bir şehri yeni bitirdiyse.
- Kullanma: Yalnızca basılmış damgalar gösterilecekse → PassportPage
- Kullanma: Tek bir damga gösterilecekse → Stamp

### JourneyMap
Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.
- Kullan: Uygulamanın ana ekranında.
- Kullanma: Toplanan damgalar gösterilecekse → PassportPage
- Kullanma: Bir şehrin içindeki beceriler gösterilecekse → SkillProgress

### VisitedDays
Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir.
- Kullan: Pasaportun ya da ana ekranın üstünde.
- Kullanma: Tarih seçtirilecekse → Calendar
- Kullanma: Şehrin ilerlemesi gösterilecekse → SkillProgress

### InkCounter
Çocuğun görevlerden topladığı mürekkep damlalarını sayar.
- Kullan: Ana ekranın ya da pasaportun üstünde toplam mürekkep görünecekse.
- Kullanma: Gelinen günler sayılacaksa → VisitedDays
- Kullanma: Bir görevin sonucu gösterilecekse → TaskStars

### TaskStars
Biten bir görevin dört üzerinden kaç yıldız aldığını gösterir.
- Kullan: Görev bitince sonuç ekranında.
- Kullanma: Şehrin becerileri gösterilecekse → SkillProgress
- Kullanma: Toplanan bir sayı gösterilecekse → InkCounter

## Tofy

### CharacterStage
Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.
- Kullan: Karşılamada, boş ekranda, ipucunda ve gün sonunda.
- Kullanma: Bir şey bekleniyorsa → Spinner
- Kullanma: Bağlantı koptuysa: haritalı Tofy onun içindedir → OfflineState

### SpeechBubble
Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu.
- Kullan: Tofy çocuğa bir şey söylerken: karşılama, ipucu, sıradaki adım.
- Kullanma: Cevabın sonucu söylenecekse → FeedbackBar
- Kullanma: Bir haber ya da uyarı verilecekse → Banner

### Celebration
Görev ya da şehir bitince bir kez oynayan tam ekran an.
- Kullan: Çocuk bir görevi bitirince.
- Kullanma: Tek bir soru doğru cevaplanınca → FeedbackBar
- Kullanma: Gün bitince ya da mola önerilirken → DayDone

### ScreenTransition
Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.
- Kullan: Soru sorudan sonra gelirken.
- Kullanma: Aynı ekranda bölüm değişiyorsa → Tabs
- Kullanma: Bir seçim ya da onay isteniyorsa → Sheet

## Durum

### LoadingState
Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.
- Kullan: Bütün ekran ya da bütün kart yoldayken.
- Kullanma: Gelecek içeriğin biçimi belliyse → Skeleton
- Kullanma: Yalnızca bir buton ya da küçük bir parça bekliyorsa → Spinner

### OfflineState
Bağlantı olmadığını ya da sayfanın açılmadığını kimseyi suçlamadan söyler ve yeniden denetir.
- Kullan: Ekranın içeriği internetten gelecekken bağlantı yoksa.
- Kullanma: Ekran çalışıyor, yalnızca bağlantı zayıfsa → Banner
- Kullanma: Yetişkin ekranında kayıtlar bağlantı varken gelmediyse → Alert

### DayDone
Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı.
- Kullan: Günün son görevi bitince.
- Kullanma: Tek bir görev bittiyse → Celebration
- Kullanma: Şehir bitip damga basılıyorsa → Stamp

### ParentGate
Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.
- Kullan: Mağazanın, dış bağlantının ve ayarların önünde.
- Kullanma: Yetişkin zaten kendi ekranındaysa ve yalnızca onay isteniyorsa → Dialog
- Kullanma: Hesaba kodla giriliyorsa → PinInput

### AppOpening
Uygulama açılırken bir kez oynar: amblem basar, markanın adı harf harf yerine oturur.
- Kullan: Uygulama soğuk açılıyorsa: sistemin açılış görüntüsünden hemen sonra.
- Kullanma: Uygulama arka plandan dönüyorsa: doğrudan kalınan ekran gelir
- Kullanma: Bir ekran yükleniyorsa → LoadingState

### SoundWelcome
İlk açılışta sesleri sorar; çocuk önce bir örnek duyar, sonra seçer.
- Kullan: Uygulama ilk kez açılıyorsa, ilk soru ekranından önce.
- Kullanma: Kişi ayarını sonradan değiştirecekse → SoundSettings
- Kullanma: Çocuk konuşacaksa: mikrofonun butonu → SpeakButton

## Rapor

### ReportCard
Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.
- Kullan: Bir çocuğun haftasını ebeveyne anlatırken.
- Kullanma: Yalnızca ad ve değerler sıralanıyorsa → DescriptionList
- Kullanma: Çocuğun gördüğü bir ekransa → PassportPage

### ReportBars
Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.
- Kullan: Beceriler, soru türleri ya da günler gibi birkaç şeyin sayısı karşılaştırılırken.
- Kullanma: Çocuğun dört becerisi gösteriliyorsa → SkillProgress
- Kullanma: Tek bir işin ne kadarı bittiği gösteriliyorsa → ProgressBar

### ChildRow
Listede bir çocuğun satırı: adı ve son yaptığı iş.
- Kullan: Öğretmenin sınıf listesinde.
- Kullanma: Satır bir çocuğu değil, yapılan bir işi anlatıyorsa → ActivityRow
- Kullanma: Çocuk kendi hesabını seçiyorsa → Card

### ActivityRow
Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.
- Kullan: Bir çocuğun son yaptıklarını sıralarken.
- Kullanma: Satır bir çocuğu anlatıyorsa → ChildRow
- Kullanma: Satır bir ayara ya da sayfaya gidiyorsa → ListItem
