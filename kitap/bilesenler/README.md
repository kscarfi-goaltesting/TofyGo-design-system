---
description: "React ve React Native için aynı ad ve aynı prop'larla 144 bileşen."
icon: cubes
tone: success
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Bileşenler

Her sayfa aynı sırayla gider. Önce ne işe yaradığı ve kuralları gelir, sonra kodu. Tasarımcı ilk yarıyı, geliştirici ikinci yarıyı okur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Yazı ve düzen</strong></td><td>19 bileşen. Ekranın iskeleti: başlık, metin, kutu, yüzey ve boşluk.</td><td><a href="grup-yazi-ve-duzen.md">grup-yazi-ve-duzen.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-yazi-ve-duzen.svg">sema/kapak/grup-yazi-ve-duzen.svg</a></td></tr><tr><td><strong>Eylem</strong></td><td>10 bileşen. Dokununca bir iş yapan parçalar. Ekranda tek ana iş vardır.</td><td><a href="grup-eylem.md">grup-eylem.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-eylem.svg">sema/kapak/grup-eylem.svg</a></td></tr><tr><td><strong>Form</strong></td><td>34 bileşen. Yazma, seçme ve ayarlama. Alanın adı hep görünür.</td><td><a href="grup-form.md">grup-form.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-form.svg">sema/kapak/grup-form.svg</a></td></tr><tr><td><strong>Gezinme</strong></td><td>10 bileşen. Nerede olduğunu gösterir, başka yere götürür.</td><td><a href="grup-gezinme.md">grup-gezinme.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-gezinme.svg">sema/kapak/grup-gezinme.svg</a></td></tr><tr><td><strong>Açılır katman</strong></td><td>11 bileşen. Ekranın üstünde açılan parçalar. Kapanınca kaldığınız yere dönersiniz.</td><td><a href="grup-acilir-katman.md">grup-acilir-katman.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-acilir-katman.svg">sema/kapak/grup-acilir-katman.svg</a></td></tr><tr><td><strong>Veri ve içerik</strong></td><td>17 bileşen. Liste, tablo, görsel ve kart. Bilgiyi okunur hâle getirir.</td><td><a href="grup-veri-ve-icerik.md">grup-veri-ve-icerik.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-veri-ve-icerik.svg">sema/kapak/grup-veri-ve-icerik.svg</a></td></tr><tr><td><strong>Soru</strong></td><td>9 bileşen. Sorunun kendisi, şıkları, ipucu ve cevap anı.</td><td><a href="grup-soru.md">grup-soru.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-soru.svg">sema/kapak/grup-soru.svg</a></td></tr><tr><td><strong>Ses ve konuşma</strong></td><td>3 bileşen. Dinleme ve konuşma. Her sesin yanında görünen bir işaret vardır.</td><td><a href="grup-ses-ve-konusma.md">grup-ses-ve-konusma.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-ses-ve-konusma.svg">sema/kapak/grup-ses-ve-konusma.svg</a></td></tr><tr><td><strong>Oyun</strong></td><td>8 bileşen. Kelime oyunlarının parçaları.</td><td><a href="grup-oyun.md">grup-oyun.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-oyun.svg">sema/kapak/grup-oyun.svg</a></td></tr><tr><td><strong>Yolculuk</strong></td><td>9 bileşen. Harita, pasaport, damga ve pati. Kazanılan hiçbir şey eksilmez.</td><td><a href="grup-yolculuk.md">grup-yolculuk.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-yolculuk.svg">sema/kapak/grup-yolculuk.svg</a></td></tr><tr><td><strong>Tofy</strong></td><td>4 bileşen. Yol arkadaşının sahnesi ve sözleri.</td><td><a href="grup-tofy.md">grup-tofy.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-tofy.svg">sema/kapak/grup-tofy.svg</a></td></tr><tr><td><strong>Durum</strong></td><td>6 bileşen. Beklerken, boşken ve bağlantı yokken ekranda duranlar.</td><td><a href="grup-durum.md">grup-durum.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-durum.svg">sema/kapak/grup-durum.svg</a></td></tr><tr><td><strong>Rapor</strong></td><td>4 bileşen. Ebeveyn ve öğretmen için sakin özetler. Sıralama ve kıyas yoktur.</td><td><a href="grup-rapor.md">grup-rapor.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-rapor.svg">sema/kapak/grup-rapor.svg</a></td></tr></tbody></table>

## Hepsi bir arada

| Bileşen | Ne işe yarar | Kitle |
| --- | --- | --- |
| [Accordion](accordion.md) | Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik. | Çocuk ve Yetişkin |
| [ActionBar](action-bar.md) | Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır. | Çocuk ve Yetişkin |
| [ActivityRow](activity-row.md) | Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle. | Yetişkin |
| [Alert](alert.md) | Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır. | Çocuk ve Yetişkin |
| [AlertDialog](alert-dialog.md) | Geri alınamayan işten önce yetişkine bir kez soran, yalnızca iki çıkışı olan pencere. | Yetişkin |
| [AnswerGroup](answer-group.md) | Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap. | Çocuk |
| [AnswerOption](answer-option.md) | Sorunun bir şıkkı; dokunmak cevap vermektir. | Çocuk |
| [AppOpening](app-opening.md) | Uygulama açılırken bir kez oynar: amblem basar, markanın adı harf harf yerine oturur. | Çocuk ve Yetişkin |
| [AspectRatio](aspect-ratio.md) | İçindekini belli bir en boy oranında tutan boş çerçeve. | Çocuk ve Yetişkin |
| [AudioButton](audio-button.md) | Bir kelimeyi ya da cümleyi çalan büyük buton. | Çocuk |
| [AudioPlayer](audio-player.md) | Hikâye gibi uzun bir sesi çalar ve yazılı hâlini gösterir. | Çocuk ve Yetişkin |
| [Avatar](avatar.md) | Kişinin damga biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası. | Çocuk ve Yetişkin |
| [AvatarGroup](avatar-group.md) | Bir sınıfı ya da aileyi yan yana duran işaretlerle gösterir, sığmayanı sayıyla yazar. | Yetişkin |
| [Badge](badge.md) | Bir şeyin durumunu ya da türünü bir iki kelimeyle söyleyen, dokunulmayan küçük etiket. | Çocuk ve Yetişkin |
| [Banner](banner.md) | Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir. | Çocuk ve Yetişkin |
| [Breadcrumbs](breadcrumbs.md) | Yetişkin ekranında bulunulan sayfanın yolu ve üst sayfalara dönüş. | Yetişkin |
| [Button](button.md) | Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir. | Çocuk ve Yetişkin |
| [ButtonGroup](button-group.md) | Aynı şey üstünde çalışan butonları bir arada tutar: bitişik ya da aralıklı. | Çocuk ve Yetişkin |
| [Calendar](calendar.md) | Ayın günlerini gösterir ve bir gün seçtirir. | Yetişkin |
| [Card](card.md) | İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur. | Çocuk ve Yetişkin |
| [Carousel](carousel.md) | Aynı türden birkaç kartı yana dizer; parmakla ya da butonla tek tek gezilir. | Çocuk ve Yetişkin |
| [Celebration](celebration.md) | Görev ya da şehir bitince bir kez oynayan tam ekran an. | Çocuk |
| [CharacterStage](character-stage.md) | Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar. | Çocuk ve Yetişkin |
| [Checkbox](checkbox.md) | Tek bir evet ya da hayır sorar: kutu işaretliyse evet, boşsa hayır. | Çocuk ve Yetişkin |
| [CheckboxGroup](checkbox-group.md) | Aynı soruya birden çok cevap verilebilen kutular. | Çocuk ve Yetişkin |
| [ChildRow](child-row.md) | Listede bir çocuğun satırı: adı ve son yaptığı iş. | Yetişkin |
| [Chip](chip.md) | Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket. | Çocuk ve Yetişkin |
| [CityWindow](city-window.md) | Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere. | Çocuk |
| [CoachMark](coach-mark.md) | İlk kez gelene tek bir öğeyi gösteren, öğeyi kapatmayan balon. | Çocuk ve Yetişkin |
| [Collapsible](collapsible.md) | İçeriğin devamını yerinde açan tek buton. | Çocuk ve Yetişkin |
| [Combobox](combobox.md) | Uzun bir listede yazarak seçim, yalnızca yetişkin ekranında. | Yetişkin |
| [ContextMenu](context-menu.md) | Bir satır ya da kart için sağ tıkla, uzun basarak veya üç noktayla açılan menü. | Yetişkin |
| [CopyButton](copy-button.md) | Kısa bir yazıyı panoya alan buton: sınıf kodu, davet bağlantısı. | Yetişkin |
| [DatePicker](date-picker.md) | Formda bir gün: elle yazılır ya da takvimden seçilir. | Yetişkin |
| [DateRangePicker](date-range-picker.md) | Yetişkinin formunda iki gün arası: elle yazılır, takvimden ya da hazır aralıklardan seçilir. | Yetişkin |
| [DayDone](day-done.md) | Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı. | Çocuk |
| [DescriptionList](description-list.md) | Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer. | Yetişkin |
| [Dialog](dialog.md) | Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere. | Çocuk ve Yetişkin |
| [Divider](divider.md) | Aynı kutudaki iki grubu ince bir çizgiyle ayırır. | Çocuk ve Yetişkin |
| [DropdownMenu](dropdown-menu.md) | Bir butondan açılan işler listesi. | Yetişkin |
| [EmptyState](empty-state.md) | Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran. | Çocuk ve Yetişkin |
| [ErrorSummary](error-summary.md) | Formun üstünde düzeltilecekleri sayar, her satır kişiyi kendi alanına götürür. | Yetişkin |
| [FeedbackBar](feedback-bar.md) | Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir. | Çocuk |
| [FieldMessage](field-message.md) | Kendi kurduğunuz alanın altında sonucu ikon ve tek cümleyle söyler. | Çocuk ve Yetişkin |
| [Fieldset](fieldset.md) | İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir. | Çocuk ve Yetişkin |
| [FileUpload](file-upload.md) | Yetişkinin dosya verdiği alan: seçer ya da bırakır, her dosya bir satır olur. | Yetişkin |
| [FilterBar](filter-bar.md) | Uzun listenin üstünde durur, seçileni hemen uygular ve kalan sayıyı yazar. | Yetişkin |
| [FlashCard](flash-card.md) | Dokununca dönen büyük kelime kartı: önünde çizim ve kelime, arkasında anlamı ya da örnek cümlesi. | Çocuk |
| [FoldCard](fold-card.md) | İşi bitince tek satıra katlanan ve istenince yeniden açılan kart. | Yetişkin |
| [Footer](footer.md) | Tanıtım sayfasının ve ayarların sonu: logo, bağlantı öbekleri ve hak satırı. | Yetişkin |
| [Form](form.md) | Birlikte gönderilen alanları denetler, hatayı alanına götürür, kaydın sonucunu söyler. | Yetişkin |
| [GameCard](game-card.md) | Oyun seçme kartı: tek renkli büyük yüzey, damga biçiminde ikon ve oyunun adı. | Çocuk |
| [Grid](grid.md) | Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen. | Çocuk ve Yetişkin |
| [Heading](heading.md) | Ekranın, bölümün ya da kartın adı. | Çocuk ve Yetişkin |
| [HiddenObject](hidden-object.md) | Gizli nesne oyunu: çocuk adını okuduğu nesneyi şehrin sahnesinde bulur. | Çocuk |
| [HintButton](hint-button.md) | İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu. | Çocuk |
| [HintText](hint-text.md) | Kendi kurduğunuz alanın adı altında, doldurmadan önce bilinmesi gerekeni söyler. | Çocuk ve Yetişkin |
| [Icon](icon.md) | Bir işi, bir nesneyi ya da bir durumu tek bakışta anlatan küçük çizim. | Çocuk ve Yetişkin |
| [IconButton](icon-button.md) | Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir. | Çocuk ve Yetişkin |
| [Image](image.md) | Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel. | Çocuk ve Yetişkin |
| [Indicator](indicator.md) | Bir parçanın köşesinde duran ve orada yeni bir şey olduğunu söyleyen küçük nokta. | Çocuk ve Yetişkin |
| [InkCounter](ink-counter.md) | Çocuğun görevlerden topladığı mürekkep damlalarını sayar. | Çocuk ve Yetişkin |
| [JourneyMap](journey-map.md) | Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak. | Çocuk |
| [KeyboardAwareForm](keyboard-aware-form.md) | iOS ve Android’de klavye açılınca odaktaki alanı ve ana butonu görünür tutan form kabı. | Çocuk ve Yetişkin |
| [Label](label.md) | Kendi kurduğunuz alanın adını yazar ve hazır alanların etiketiyle aynı görünür. | Çocuk ve Yetişkin |
| [LanguageSwitch](language-switch.md) | Arayüzün dilini değiştirir; üç dile kadar hepsi görünür, fazlası listededir. | Yetişkin |
| [LearningImage](learning-image.md) | Sorunun ya da metnin büyük görseli ve altındaki tek cümle. | Çocuk |
| [LessonProgress](lesson-progress.md) | Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir. | Çocuk |
| [LetterTile](letter-tile.md) | Tek harflik taş: dokununca kelimedeki yerine gider, geride yuvası kalır. | Çocuk |
| [Link](link.md) | Başka bir sayfaya ya da belgeye götürür. | Çocuk ve Yetişkin |
| [ListItem](list-item.md) | Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar. | Çocuk ve Yetişkin |
| [LoadingState](loading-state.md) | Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler. | Çocuk ve Yetişkin |
| [Logo](logo.md) | TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir. | Çocuk ve Yetişkin |
| [MatchPair](match-pair.md) | Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur. | Çocuk |
| [MemoryTile](memory-tile.md) | Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır. | Çocuk |
| [MultiSelect](multi-select.md) | Bir listeden birden çok seçim; seçilenler tek satırda ilk adla ve kalanın sayısıyla özetlenir. | Çocuk ve Yetişkin |
| [NavigationBar](navigation-bar.md) | Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü. | Çocuk ve Yetişkin |
| [NumberInput](number-input.md) | Bir sayıyı yazarak ya da iki butonla değiştirten alan. | Yetişkin |
| [NumberPad](number-pad.md) | Sayıyı büyük tuşlarla yazdırır, telefonun klavyesini açmaz. | Çocuk ve Yetişkin |
| [OfflineState](offline-state.md) | Bağlantı olmadığını ya da sayfanın açılmadığını kimseyi suçlamadan söyler ve yeniden denetir. | Çocuk ve Yetişkin |
| [PageHeader](page-header.md) | Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur. | Çocuk ve Yetişkin |
| [PagePreview](page-preview.md) | Basılacak kâğıdın ilk yüzünü küçük bir resim olarak gösterir. | Yetişkin |
| [Pagination](pagination.md) | Uzun bir listeyi sayfalara böler ve sayfalar arasında gezdirir. | Yetişkin |
| [ParentGate](parent-gate.md) | Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere. | Çocuk ve Yetişkin |
| [PassportPage](passport-page.md) | Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri. | Çocuk |
| [PasswordField](password-field.md) | Şifreyi gizli yazdırır, istenince gösterir. | Yetişkin |
| [PinInput](pin-input.md) | Kısa bir kodu karakter karakter gösteren tek alan. | Çocuk ve Yetişkin |
| [Popover](popover.md) | Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli. | Çocuk ve Yetişkin |
| [ProcessFrames](process-frames.md) | Bir işin adımlarını kare kare gösterir, istenirse çocuk kareleri sıraya koyar. | Çocuk |
| [ProgressBar](progress-bar.md) | Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir. | Çocuk ve Yetişkin |
| [PullToRefresh](pull-to-refresh.md) | iOS ve Android’de listeyi aşağı çekerek ya da butona basarak yenileme. | Yetişkin |
| [QRCode](qrcode.md) | Telefonun kamerasıyla okunan kare kod: sınıfa katılmak ya da uygulamayı indirmek için. | Yetişkin |
| [QuestionHeader](question-header.md) | Soru cümlesi ve onu okuyan dinle butonu. | Çocuk |
| [RadioGroup](radio-group.md) | Birkaç seçenekten yalnızca birini seçtirir. | Çocuk ve Yetişkin |
| [RangeSlider](range-slider.md) | Bir aralığın iki ucunu aynı şeritte seçtiren yetişkin alanı. | Yetişkin |
| [ReportBars](report-bars.md) | Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar. | Yetişkin |
| [ReportCard](report-card.md) | Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı. | Yetişkin |
| [SafeAreaScreen](safe-area-screen.md) | Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça. | Çocuk ve Yetişkin |
| [SceneCard](scene-card.md) | Konuşmanın geçtiği yer: şehrin sahnesi, konuşan komşu ve dinle butonu. | Çocuk |
| [ScreenTransition](screen-transition.md) | Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir. | Çocuk ve Yetişkin |
| [ScrollArea](scroll-area.md) | Uzun içeriği ekranın bir bölümünde kaydıran, devamı olduğunu gösteren alan. | Çocuk ve Yetişkin |
| [SearchField](search-field.md) | Bir listede ad ya da kelime aratır; yazdıkça sonuç gelir. | Çocuk ve Yetişkin |
| [SegmentedControl](segmented-control.md) | İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır. | Çocuk ve Yetişkin |
| [Select](select.md) | Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar. | Çocuk ve Yetişkin |
| [Sheet](sheet.md) | Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel. | Çocuk ve Yetişkin |
| [SideNavigation](side-navigation.md) | iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü. | Çocuk ve Yetişkin |
| [Skeleton](skeleton.md) | İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim. | Çocuk ve Yetişkin |
| [SkillProgress](skill-progress.md) | Bir şehrin dört becerisini patinin dört parmağıyla gösterir. | Çocuk ve Yetişkin |
| [SkipLink](skip-link.md) | Klavyeyle gelen kişiyi menüyü atlayıp doğrudan içeriğe götüren, yalnızca web’de bulunan bağlantı. | Çocuk ve Yetişkin |
| [Slider](slider.md) | Bir aralıktan yaklaşık bir değeri kaydırarak seçtiren şerit. | Çocuk ve Yetişkin |
| [SoundSettings](sound-settings.md) | Ses efektlerini, titreşimi ve müziği ayrı ayrı açıp kapatır; her biri açılmadan önce denenir. | Çocuk ve Yetişkin |
| [SoundWelcome](sound-welcome.md) | İlk açılışta sesleri sorar; çocuk önce bir örnek duyar, sonra seçer. | Çocuk |
| [SpeakButton](speak-button.md) | Çocuğun konuşmasını dinleyen büyük mikrofon butonu. | Çocuk |
| [SpeechBubble](speech-bubble.md) | Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu. | Çocuk ve Yetişkin |
| [SpellRow](spell-row.md) | Harf dizme oyunu: çocuk kelimeyi dinler ve tepsideki harflerden kurar. | Çocuk |
| [Spinner](spinner.md) | Bir şey beklenirken pati izinin dört parmağını sırayla doldurur. | Çocuk ve Yetişkin |
| [SplitView](split-view.md) | Solda kayıtların listesi, sağda seçilen kaydın ayrıntısı. | Yetişkin |
| [Stack](stack.md) | Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer. | Çocuk ve Yetişkin |
| [Stamp](stamp.md) | Biten bir şehrin damgası ve henüz basılmamış damganın yeri. | Çocuk ve Yetişkin |
| [StampPress](stamp-press.md) | Kazanılan damgayı çocuğun kendi eliyle bastığı pasaport sayfası. | Çocuk |
| [Stepper](stepper.md) | Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra. | Çocuk ve Yetişkin |
| [Surface](surface.md) | Markanın tek renkli büyük yüzeyi: kapakta köşesinden dev pati izi taşar. | Çocuk ve Yetişkin |
| [SwipeActions](swipe-actions.md) | iOS ve Android’de satırı kaydırınca çıkan ve satırdaki menüde de duran en fazla iki iş. | Yetişkin |
| [Switch](switch.md) | Bir özelliği açar ya da kapatır ve hemen uygular. | Çocuk ve Yetişkin |
| [Table](table.md) | Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir karta ya da sıkı bir satıra döner. | Yetişkin |
| [Tabs](tabs.md) | Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş. | Çocuk ve Yetişkin |
| [TagInput](tag-input.md) | Yazarak eklenen kısa etiketler, yalnızca yetişkin ekranında. | Yetişkin |
| [TaskStars](task-stars.md) | Biten bir görevin dört üzerinden kaç yıldız aldığını gösterir. | Çocuk ve Yetişkin |
| [Text](text.md) | Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime. | Çocuk ve Yetişkin |
| [Textarea](textarea.md) | Birkaç cümlelik yazı alır ve yazı geldikçe uzar. | Çocuk ve Yetişkin |
| [TextField](text-field.md) | Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur. | Çocuk ve Yetişkin |
| [ThemeSwitch](theme-switch.md) | Açık, koyu ya da cihazın ayarı; yetişkinin ayarlar ekranında durur. | Yetişkin |
| [Timeline](timeline.md) | Olanları gün gün, en yenisi başta anlatan yol. | Yetişkin |
| [TimePicker](time-picker.md) | Günün bir saati: elle yazılır ya da listeden seçilir. | Yetişkin |
| [Timestamp](timestamp.md) | Bir anı okuyanın saatine göre yazar ve kendisi tazeler. | Yetişkin |
| [Toast](toast.md) | Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber. | Çocuk ve Yetişkin |
| [ToggleButton](toggle-button.md) | Basınca açık kalan, yeniden basınca kapanan buton: altyazı, yavaş ses. | Çocuk ve Yetişkin |
| [Toolbar](toolbar.md) | Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında. | Yetişkin |
| [Tooltip](tooltip.md) | Bir butona bağlı, bir cümlelik açıklama. | Çocuk ve Yetişkin |
| [VideoPlayer](video-player.md) | Kısa bir anlatım videosunu altyazısıyla oynatır. | Çocuk ve Yetişkin |
| [VisitedDays](visited-days.md) | Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir. | Çocuk ve Yetişkin |
| [VisuallyHidden](visually-hidden.md) | Ekranda görünmeyen, yalnızca ekran okuyucunun okuduğu yazı. | Çocuk ve Yetişkin |
| [Waveform](waveform.md) | Sesin sürdüğünü gösteren çubuklar. | Çocuk ve Yetişkin |
| [WordCard](word-card.md) | Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında. | Çocuk |
