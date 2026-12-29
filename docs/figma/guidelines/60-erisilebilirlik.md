# Erişilebilirlik

## Accessibility

The floor is WCAG 2.2 AA. In addition:

- Touch targets are at least 48 × 48 px and 8 px apart.
- The smallest text is 15 px, body text is 18 px.
- Text at 200% does not overflow. Nothing flashes more than three times a second.
- Every control has a name; every sound has something to see.
- Arrow keys move focus between options and do not answer. Space, Enter or a touch answers.
- The alternative text of a question picture does not give away the answer.
- A state is still clear in gray and with protanopia, deuteranopia and tritanopia.

## Yazı ve düzen

### Heading
- Ekranda bir tane birinci düzey başlık olur ve düzey atlanmaz.

### Text
- En küçük yazı 15 px, metin 18 px’tir.

### Icon
- `label` yoksa ekran okuyucu ikonu atlar. Süs olan ikonda istenen budur.

### Stack
- Okuma ve Tab sırası, parçaların yazıldığı sıradır.

### Card
- Adı içindeki yazılardan gelir. Yetmiyorsa `accessibilityLabel` verin.

### Divider
- Çizgi için hiçbir şey söylenmez, yukarıdaki cümlede de yoktur. Klavyeyle üstüne gelinmez.

### Image
- Alt metin zorunludur. Boş bırakmak bir karardır: "bu görsel süs" demektir.

### Avatar
- Beş kişi renginin üstündeki harf her temada en az 4,5:1 kontrasttadır.

### AvatarGroup
- Web’de her kişi ayrı okunur. Telefonda grup tek durakta okunur: "Class 4A: Deniz, Mira and 3 more people".

### Badge
- Rolü yoktur, çevresindeki yazıyla birlikte okunur. Klavyeyle üstüne gelinmez.

### Indicator
- Nokta odak almaz. Klavyeyle gelen kişi yalnızca butonun adını duyar.

### Grid
- Kartlar bir listeyse web’de `as="ul"` verilir ve her kart bir `li` içine konur.

### AspectRatio
- Rolü yoktur, okuma sırasını değiştirmez.

### ScrollArea
- Adı zorunludur: ekran okuyucu nereye geldiğini bununla söyler.

### SplitView
- Geniş kapta satır seçilince odak listede kalır. Art arda kayıt gezilebilir.

### VisuallyHidden
- Odak alan bir öğe bunun içine konmaz: odak görünmez bir yere gider.

### SafeAreaScreen
- Dev pati izi süstür, okunmaz.

### Surface
- Dev iz süstür, okuyucu atlar.

### Logo
- Yüksek kontrast modunda harfler sistemin yazı rengini alır.

## Eylem

### Button
- Sadece `icon` ile çizilen buton yoktur, onun için IconButton kullanılır.

### IconButton
- `label` zorunludur, tip onu ister.

### Link
- Altı çizgi kaldırılmaz: bağlantıyı renkten başka bir şey de göstermeli.

### Chip
- Seçim renkten başka onay işaretiyle de belli olur.

### Toolbar
- Odaktaki buton menüye geçerse odak "More" butonuna gider.

### SwipeActions
- Azaltılmış harekette satır yine parmağı izler. Bırakınca yol almadan yerine geçer.

### PullToRefresh
- Azaltılmış harekette liste yine parmağı izler. Bırakınca yol almadan yerine geçer.

### ButtonGroup
- Ok tuşu yoktur. İçinde okla gezilen tek duraklı sıra `Toolbar` bileşenidir.

### ToggleButton
- Okuyucu adı ve durumu ayrı söyler. İkisi birlikte değişirse anlam ters döner; bu yüzden ad yerinde kalır.

### CopyButton
- "Copied" görünürken butonun adı değişmez, sonuç ayrıca duyurulur. Adıyla aranan buton hep bulunur.

## Form

### TextField
- Mesaj ve yardım yazısı alanla birlikte okunur.

### Textarea
- Kalan harf her tuşta söylenmez: yalnızca alana gelince ve sınır dolunca.

### SearchField
- `resultCount` verilmezse ekran okuyucu listenin değiştiğini bilmez. Liste her değiştiğinde verin.

### NumberInput
- Butona basınca yeni değer okunur.

### Checkbox
- Boş, işaretli ve yarım kutu renkle değil biçimle ayrılır: boş kutu, onay, çizgi.

### CheckboxGroup
- iOS grubun adını söylemez. Orada soru ayrı bir yazı olarak okunur.

### RadioGroup
- Seçili olan renkle değil, içindeki noktayla ayrılır.

### Switch
- Renk görmeyen biri de topuzun yerinden ve içindeki onaydan anlar.

### Slider
- Web’de gerçek bir `input type="range"` alanıdır, formla birlikte gönderilir.

### SegmentedControl
- Web’de gerçek radyo düğmeleridir, formla birlikte gönderilir.

### Select
- Liste açıkken arkadaki sayfa okunmaz. Kapanınca imleç alana döner.

### Combobox
- Yazarken imleç alandan ayrılmaz; gezilen satır yine okunur.

### Calendar
- "Bugün" kelimesi hücrede yazmaz, günün adında okunur.

### DatePicker
- Takvime hiç girmeden yalnızca yazarak da doldurulur.

### Fieldset
- Web’de gerçek `fieldset` ve `legend` vardır.

### FileUpload
- Sürükleme tek yol değildir: klavye ve dokunma aynı işi yapar.

### PasswordField
- Kuralın durumu renkle değil, boş yuvarlak ve onayla ayrılır.

### PinInput
- Tek alan olduğu için okuyucu yazılanı bir kez söyler, her kutuda durmaz.

### TimePicker
- Listeye hiç girmeden yalnızca yazarak da doldurulur.

### TagInput
- Son etiket kaldırılınca odak yazılan alana döner.

### RangeSlider
- Native’de topuzun adı etiketle birlikte okunur: "Ages, From".

### LanguageSwitch
- Dil değişince sayfanın dili de değişmelidir: AppProvider `lang` değerini kendisi yazar.

### ThemeSwitch
- İkonlar okunmaz, adı söylenir.

### KeyboardAwareForm
- Azaltılmış harekette de alt parça klavyeyle birlikte yükselir. Yoksa klavyenin altında kalır.

### NumberPad
- Her tuştan sonra yeni sayı okunur.

### Form
- Formun adı `label` ile verilir. Ekran okuyucu formu bu adla listeler.

### ErrorSummary
- `Form` içinde gönderince odak kutuya taşınır ve adı okunur. Tek başına çizilen listede başlık bir kez duyurulur.

### MultiSelect
- Kutudaki “+2” okunmaz, yerine “2 more” okunur.

### DateRangePicker
- Renk tek başına anlam taşımaz: seçilen uçlar dolu ve kalın yazılıdır, aralığın kaç gün olduğu altta yazar.

### FilterBar
- Seçimden sonra değişen sonuç bir kez söylenir. Uygulama sonucu başka bir nedenle değiştirirse susar.

### Label
- Web’de `htmlFor` verilirse gerçek bir `label`, verilmezse yalnızca adı taşıyan yazıdır. Bir şeye bağlı olmayan `label` çizilmez.

### HintText
- Web’de gerçek bir paragraftır.

### FieldMessage
- Web’de sürekli duran bir `status` bölgesidir: cümle gelince okunur, odak yerinden kalkmaz.

### SoundSettings
- Üç butonda da "Try" yazar. Okuyucu hangisi olduğunu kanalın adıyla söyler.

## Gezinme

### NavigationBar
- Web’de menü `nav` öğesidir, bulunulan sayfa `aria-current` taşır. iOS ve Android’de öğeler sekme olarak okunur: "Home, selected, tab, 1 of 4".

### PageHeader
- `backLabel` verilirse nereye dönüldüğü söylenir: "Back to Reports".

### Tabs
- Panelde basılacak bir şey yoksa panelin kendisi odak alır.

### Breadcrumbs
- iOS ve Android’de nereye dönüldüğü okunur: "Back to Class 4B, button".

### Pagination
- Sayfa değişince yeni yer duyurulur.

### Stepper
- Bulunulan adım `aria-current="step"` taşır.

### SkipLink
- `display: none` ile saklanmaz: Tab onu bulamazdı.

### SideNavigation
- Dar menüde kelime görünmez ama okunur.

### ActionBar
- Çubuğun kendisi okunmaz, yalnızca butonları okunur.

## Açılır katman

### Dialog
- Klavyeyle açılınca odak halkası pencerenin çevresinde görünür.

### Sheet
- Klavyeyle açılınca odak halkası panelin kenarında görünür.

### Popover
- Klavyeyle açılınca odak halkası panelin çevresinde görünür.

### DropdownMenu
- Menü açıkken sayfanın kalanı okunmaz.

### Tooltip
- Açıklama butona her zaman bağlıdır. Ekran okuyucu balonun görünmesini beklemez.

### Toast
- Haber gelince okunur, odak yerinden oynamaz.

### Alert
- Tonun kelimesi başlıktan önce okunur, ekranda yazmaz. Renk ve ikon görülmese de haberin türü anlaşılır.

### Banner
- Okunması zaman alan ya da içinde iş olan haberde `closeAfter` kullanılmaz. Native’de ekran okuyucu açıkken süre hiç işlemez.

### ContextMenu
- Hiçbir iş yalnızca sağ tıkla ya da uzun basışla yapılmaz.

### AlertDialog
- Onaydan sonra pencereyi açan buton da silindiyse odak onun durduğu yerde kalır: okuyucu orada yazan sonucu okur, sonraki Tab oradan sürer.

### CoachMark
- Açılınca odak yerinde kalır, cümle okunur. "Next" ile gelen balonda odak yeni butona geçer.

## Veri ve içerik

### ListItem
- Listeye `label` verin: ekran okuyucu listenin adını ve kaç satır olduğunu söyler.

### Table
- Geniş kapta gerçek `table`, dar kapta liste ve ad değer çiftleri çizilir. İkisi de kendi rolüyle okunur.

### Accordion
- Kapalı bölümün içindekilere Tab ile girilmez.

### ProgressBar
- Dolu ve boş kısım arasında en az 3:1 kontrast vardır.

### Spinner
- Yazı, gösterge göründüğünde bir kez duyurulur.

### Skeleton
- `label` verilmeyen parçalar ekran okuyucudan gizlidir.

### EmptyState
- Çizim süstür, okunmaz.

### Collapsible
- İçerik adını butondan alan bir gruptur.

### Carousel
- Butonla geçilen kart duyurulur.

### DescriptionList
- Ad ile değer birbirine bağlıdır. Telefonda düz yazılı satır tek durakta okunur.

### AudioPlayer
- Web’de başlığın sırası `level` ile sayfaya uyar, varsayılanı 3’tür. Boyu değişmez.

### VideoPlayer
- Web’de başlığın sırası `level` ile sayfaya uyar, varsayılanı 3’tür. Boyu değişmez.

### Timeline
- Her gün kendi listesidir, adı gün başlığıdır.

### Timestamp
- Görünen yazı okunur, tam tarih açıklamasıdır. Bazı okuyucular açıklamayı kendiliğinden söylemez.

### QRCode
- Kod tek resimdir, kareler tek tek okunmaz.

### FoldCard
- Odak saklanan yüzde kaldıysa görünen yüze geçer. Okuyucu kartın adını ve özetini duyar.

### PagePreview
- Kâğıt tek resimdir. İçindeki kelimeler tek tek okunmaz, `label` hepsini söyler.

## Soru

### QuestionHeader
- Ekranın birinci düzey başlığıdır. Ekran değişince ScreenTransition odağı buraya getirir.

### SceneCard
- Sahne bilgidir: okuyucu kimin nerede olduğunu tek cümlede söyler. Evler, vapur ve dalga ayrıca okunmaz.

### LearningImage
- Görsel ile cümle bir bütündür (`figure`). Cümle ayrıca okunur.

### ProcessFrames
- Karenin yeri ekranda yazmaz, yalnızca okuyucuya söylenir.

### AnswerOption
- Durum renk, işaret ve kelimeyle birlikte görünür. Gri tonda da ayrılır.

### AnswerGroup
- Ok tuşu cevap vermez. Tarayıcının kendi davranışı seçerdi, bu yüzden değiştirildi.

### FeedbackBar
- Sonuç bir kez duyurulur. Duyuru söylendikten sonra silinir, gezinirken aynı cümle ikinci kez okunmaz.

### HintButton
- Bir basışla açılınca ipucu kendiliğinden bir kez okunur.

### LessonProgress
- Yan yana duran sayı okuyucuya ikinci kez okunmaz.

## Ses ve konuşma

### AudioButton
- Butonun adı çalarken değişmez: okuyucu kelimenin üstüne konuşmaz.

### SpeakButton
- Odak hep aynı butonda kalır.

### Waveform
- Ekran okuyucu dalgayı atlar. Durumu yanındaki yazı ya da buton söyler.

## Oyun

### WordCard
- Çizim ayrıca okunmaz: kelime zaten altında yazar.

### FlashCard
- Görünmeyen yüz ekran okuyucuya söylenmez.

### MemoryTile
- Kapalı taşın kelimesi hiçbir yerde söylenmez.

### MatchPair
- Sürükleme yoktur, her şey dokunarak yapılır.

### LetterTile
- Doğru ve henüz doğru olmayan harf renkten başka işaretle de ayrılır.

### SpellRow
- Sürükleme yoktur, her şey dokunarak yapılır.

### HiddenObject
- Sahne fare ve parmak içindir; aynı işin tamamı listeden yapılır.

### GameCard
- Kartın tamamı tek hedeftir.

## Yolculuk

### SkillProgress
- Zorunlu renk modunda dolu parmak yazının rengiyle dolar, boş parmak yalnızca kenardır.

### Stamp
- Yanında şehrin adı yazıyorsa `decorative` verilir, ad iki kez okunmaz.

### PassportPage
- Damgalar bir liste olarak okunur, dağınık durmaları okuma sırasını değiştirmez.

### StampPress
- “Stamp it” ekran okuyucu ve anahtar kullanan çocuk içindir, isteyen herkes basabilir. Sonuç aynı izdir.

### JourneyMap
- İzler ve Tofy okunmaz, sıra listeden anlaşılır.

### VisitedDays
- Gelinmeyen günde yalnızca günün adı okunur.

### InkCounter
- Ekran açıldığındaki sayı duyurulmaz, yalnızca artış duyurulur.

### TaskStars
- Boş yıldızlar okunmaz.

## Tofy

### CharacterStage
- Süs olan yerde `alt=""` verin, okuyucu atlasın.

### SpeechBubble
- "Tofy says" yazısı görünmez, okuyucu sözün sahibini bununla öğrenir.

### Celebration
- Web’de odak açılınca, telefonda başlık görününce başlığa gider. Yazıların hepsi ilk andan okunabilir.

### ScreenTransition
- Odak yeni ekranın ilk başlığına gider. Ekran kendi odağını seçtiyse yerinde kalır.

## Durum

### LoadingState
- Bir saniyeden kısa beklemede ekran okuyucu hiç konuşmaz.

### OfflineState
- Ekran belirince cümle kendiliğinden söylenir.

### DayDone
- Tofy'nin duruşu bir cümleyle anlatılır.

### ParentGate
- Native’de ekran okuyucu önce başlığa gelir, soru sonra okunur.

### AppOpening
- Odak almaz. Açılış bitince odağı ilk ekranın başlığına uygulama verir.

### SoundWelcome
- Bölümün adı sorudur; ekran okuyucu ekrana gelince onu söyler.

## Rapor

### ReportCard
- Başlık ikinci düzeydir: sayfanın kendi başlığı birinci düzey olur.

### ReportBars
- Yalnızca okunan çubuklar web'de gerçek bir tablodur: ekran okuyucu satır satır gezer. Çubuklar ve kareler süstür, okunmaz.

### ChildRow
- İşaret süstür: adı satırda yazdığı için ikinci kez okunmaz.

### ActivityRow
- İkon süstür, okunmaz. Beceri başlıkta da yazmalı.
