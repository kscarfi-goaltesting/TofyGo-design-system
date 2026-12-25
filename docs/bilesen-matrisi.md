# Bileşen matrisi

> Bu tablo `docs/bilesen-matrisi.json` dosyasından üretilir. Elle değiştirme: JSON'u düzenle, sonra `node scripts/matris.mjs` çalıştır.

| Liste | Bileşen |
|---|---|
| A. Leeward'daki genel bileşenler | 53 |
| C. Eksik genel bileşenler | 20 |
| C. Yalnızca native | 4 |
| D. TofyGo'ya özgü | 38 |
| E. Ekranlar için eklediklerimiz | 5 |
| **Toplam** | **120** |

Web'de 117, native'de 119 bileşen var. Temel: 37, Birleşik: 45, Ürün: 38.

**Nasıl okunur**

- **Katman** kimin kimi kullanabileceğini söyler: birleşik bileşen temelden, ürün bileşeni ikisinden kurulur. Ters yönde içe aktarma testte düşer.
- **Web ve Native** sütunu bileşenin neyin üstüne kurulduğunu söyler. "Davranış katmanı" [karar 0004](decisions/0004-web-davranis-katmani.md) ile seçilen kütüphanedir.
- **xs*** yalnızca yetişkin modunda, masaüstü tablo ve araç çubuğunda kullanılır.
- **Biçim** kontrolün köşesidir ([karar 0017](decisions/0017-hap-bicim.md)). Varsayılanını marka seçer. "-" yazan bileşenin tek köşesi vardır.
- **Durumlar** varsayılan hâlin dışındakilerdir. `not-yet`, başka sistemlerdeki hata durumunun yerini tutar.
- **Hareket** sütunundaki eğriler ve bütçeler [görev dosyasının](BRIEF.md) 10. ve 11. bölümünden gelir. Parmak, yol, bekleme ve pencere süreleri (340, 110, 170, 480 ve 3000 ms) marka belgelerindendir. "Yok" yazan bileşen kıpırdamaz.

## Yazı ve düzen

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **Heading** | Temel | `h1`-`h6` | `Text`, rol header | Çocuk, Yetişkin | display, title, card | - | - | Yok | Baloo 2, yalnızca ekran başlığı ve kart adı. En fazla iki satır, 60 karakter. Boyu kabın genişliği belirler. Görünen boy ile başlık düzeyi ayrı prop. |
| **Text** | Temel | `p`, `span` | `Text` | Çocuk, Yetişkin | question, word, body, helper | - | - | Yok | Atkinson Next. En küçük 15 px. Satır `child` için en fazla 45 karakter, `adult` için 680 px. Öğretilen kelime `word` boyuyla yazılır. |
| **Icon** | Temel | SVG | `react-native-svg` | Çocuk, Yetişkin | 24, 32, 48 | - | - | Yalnızca durum anlatan ikonlar, en çok 420 ms | Solar Bold ve TofyGo ikonları tek listede. Anlam taşıyorsa ad ister, süsse gizlenir. |
| **Stack** | Temel | `div`, flex | `View` | Çocuk, Yetişkin | - | - | - | Yok | Boşluk yalnızca token adıyla verilir. Yön, kabın genişliğine göre değişebilir. |
| **Card** | Temel | `article`, `div` ya da `button` | `View` ya da `Pressable` | Çocuk, Yetişkin | md, lg | - | hover, focus, pressed, selected, disabled | Dokunulan kartta basış: 2 px iner | Köşe 24, iç boşluk 24, tek ikon, tek cümle. Gölge yok, ayrım zemin rengiyle. |
| **Divider** | Temel | `hr` | `View` | Çocuk, Yetişkin | - | - | - | Yok | `#D7CBF7` yalnızca burada, süs çizgisinde ve ilerlemenin boş kısmında kalır. |
| **Image** | Temel | `img` | `Image` | Çocuk, Yetişkin | - | - | loading, empty | Yüklenince 150 ms `opacity` | Alt metin zorunlu. Soru görseli için LearningImage kullanılır. |
| **Avatar** | Temel | `img` ya da SVG | `Image` ya da SVG | Çocuk, Yetişkin | sm, md, lg | - | empty | Yok | Fotoğraf yok. Çocuk damga çerçevesi, eldeki nesne ve mürekkep rengiyle kişiselleşir; Tofy değişmez. |
| **AvatarGroup** | Birleşik | `ul` | `View` | Yetişkin | sm, md, lg | - | - | Yok | Sınıf ya da aile. Sıralama anlamı taşımaz, taşan kişi sayıyla yazılır. |
| **Badge** | Temel | `span` | `Text` | Çocuk, Yetişkin | sm, md | - | - | Yok | Kısa durum etiketi. İkon ya da kelimeyle, yalnızca renkle değil. |
| **Indicator** | Temel | `span` | `View` | Çocuk, Yetişkin | sm, md | - | - | Yok | Yeni bir şey var noktası. Anlamı ekran okuyucuya da söylenir, kırmızı değildir. |
| **Grid** | Temel | `div`, CSS grid | `View`, flex-wrap | Çocuk, Yetişkin | - | - | - | Yok | Sütun sayısı kabın genişliğinden çıkar. |
| **AspectRatio** | Temel | CSS `aspect-ratio` | `View`, `aspectRatio` | Çocuk, Yetişkin | - | - | - | Yok | Soru görselinde varsayılan 4:3. |
| **ScrollArea** | Temel | Yerli kaydırma | `ScrollView` | Çocuk, Yetişkin | - | - | focus | Yok | Kaydırma çubuğu yeniden çizilmez. Klavyeyle kaydırılır. |
| **SplitView** | Birleşik | `div`, container query | `View`, `onLayout` | Yetişkin | - | - | hover, focus, pressed | Yok | Liste ve ayrıntı. Dar kapta tek sütuna iner. |
| **VisuallyHidden** | Temel | `span` | `Text`, görünmez | Çocuk, Yetişkin | - | - | - | Yok | Yalnızca ekran okuyucu metni. Taşma yaratmadığı 320 px'te test edilir. |
| **SafeAreaScreen** | Temel | `div`, `env(safe-area-inset-*)` | Güvenli alan boşlukları | Çocuk, Yetişkin | - | - | - | Yok | Çentik, alt çubuk ve yatay telefon payı. Ekranın dış kabı. Görev dosyasında yalnızca native; aynı ekran kodu iki platformda çalışsın diye web'e de yazıldı. |
| **Surface** | Temel | `div`, container query | `View`, `onLayout` | Çocuk, Yetişkin | - | - | - | Yok | Markanın tek renkli büyük yüzeyi. Köşeden taşan dev pati izi yüzeyde bir tane olur, metnin altına gelmez. Koyu tonların içi kendiliğinden koyu moda geçer. |
| **Logo** | Temel | SVG | `react-native-svg` | Çocuk, Yetişkin | sm, md, lg | - | - | Yok | Dosyadan gelir; rengi, oranı ve yazısı değişmez. Koyu zemine uygun olanı tema seçer. |

## Eylem

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **Button** | Temel | `button` | `Pressable` | Çocuk, Yetişkin | xs*, sm, md, lg, xl | rounded, pill | hover, focus, pressed, disabled, loading | Basış 100 ms: 2 px iner, `settle` ile döner | Ana, ikincil, sessiz; `danger` yalnızca `adult`. Ekranda tek ana buton, en altta. |
| **IconButton** | Temel | `button` | `Pressable` | Çocuk, Yetişkin | xs*, sm, md, lg, xl | rounded, pill | hover, focus, pressed, disabled, loading, selected | Basış 100 ms | Erişilebilir ad zorunlu. Dokunma alanı her boyda 48 px. |
| **Link** | Temel | `a` | `Text`, rol link | Çocuk, Yetişkin | - | - | hover, focus, pressed, visited | Yok | Çocukta yalnızca uygulama içi. Dış bağlantı `adult` ve ParentGate arkasında. |
| **Chip** | Temel | `button` ya da `span` | `Pressable` ya da `View` | Çocuk, Yetişkin | sm, md | - | hover, focus, pressed, disabled, selected | Basış 100 ms | Süzgeç ya da seçim. Tam yuvarlak. Seçim ikonla da belli olur. |
| **Toolbar** | Birleşik | Davranış katmanı | `View`, rol toolbar | Yetişkin | xs, sm, md | - | focus | Yok | Ok tuşlarıyla gezilir. Sığmayan eylem menüye geçer. |
| **SwipeActions** | Birleşik | Yok | Gesture Handler + Reanimated | Yetişkin | - | - | pressed, open | `flow` 280 ms, parmağı izler | Aynı eylem görünen bir butonla da yapılabilir; kaydırma tek yol değildir. |
| **PullToRefresh** | Birleşik | Yok | `ScrollView` + Gesture Handler + Reanimated, içinde Spinner | Yetişkin | - | - | pulling, loading | Parmaklar çekildikçe dolar | Sistemin dönen halkası gösterilmez. Yenileme butonu da bulunur. |

## Form

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **TextField** | Temel | `input` | `TextInput` | Çocuk, Yetişkin | xs*, sm, md, lg, xl | rounded, pill | hover, focus, filled, not-yet, correct, read-only, disabled | Yok; odak halkası anında gelir | Etiket hep görünür. Yazı 16 px altına inmez, yoksa iOS Safari sayfayı büyütür. |
| **Textarea** | Temel | `textarea` | `TextInput`, çok satır | Çocuk, Yetişkin | md, lg | - | hover, focus, filled, not-yet, correct, read-only, disabled | Yok | İçerikle uzar. Sınır varsa kalan karakter yazıyla. |
| **SearchField** | Temel | `input type=search` | `TextInput` | Çocuk, Yetişkin | xs*, sm, md, lg | rounded, pill | hover, focus, filled, loading, empty, disabled | Yok | Sonuç yoksa bir sonraki adımı önerir. Arama Türkçe harfleri tanır. |
| **NumberInput** | Temel | `input` + iki buton | `TextInput` + iki `Pressable` | Yetişkin | xs, sm, md, lg | rounded, pill | hover, focus, pressed, filled, not-yet, correct, read-only, disabled | Basış 100 ms | Azalt ve artır butonları 48 px dokunma alanlı. |
| **Checkbox** | Temel | `input type=checkbox` | `Pressable`, rol checkbox | Çocuk, Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, checked, indeterminate, not-yet | İşaret `settle` 180 ms | Satırın tamamı dokunulur. |
| **CheckboxGroup** | Birleşik | `fieldset` | `View`, grup adı | Çocuk, Yetişkin | sm, md, lg | - | not-yet, disabled | Yok | Soru başlığı grubun adıdır. |
| **RadioGroup** | Birleşik | `input type=radio` | `Pressable`, rol radio | Çocuk, Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, checked, not-yet | Nokta `settle` 180 ms | Ok tuşları çalışır. Soru şıkkı için AnswerGroup kullanılır. |
| **Switch** | Temel | `input`, rol switch | `Pressable`, rol switch | Çocuk, Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, checked | Topuz `settle` 240 ms | Hemen uygulanır. Açık ve kapalı, renkten başka biçimle de ayrılır. |
| **Slider** | Temel | Davranış katmanı | Gesture Handler | Çocuk, Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, dragging | Topuz parmağı izler, bırakınca `settle` | Değer yazıyla görünür. Artır ve azalt eylemi ekran okuyucuda da var. |
| **SegmentedControl** | Temel | `input type=radio` grubu | `Pressable` grubu | Çocuk, Yetişkin | xs*, sm, md, lg, xl | rounded, pill | hover, focus, pressed, disabled, selected | Zemin kayar, `flow` 280 ms | İki ile beş seçenek, rolü radiogroup. Fazlası için Select. |
| **Select** | Birleşik | Davranış katmanı | `Pressable` + Sheet | Çocuk, Yetişkin | xs*, sm, md, lg, xl | rounded, pill | hover, focus, filled, not-yet, correct, read-only, disabled, open | Liste `flow` 280 ms | Dar kapta liste Sheet olur. Türkçe harfle yazarak arama çalışır. |
| **Combobox** | Birleşik | Davranış katmanı | Sheet + SearchField | Yetişkin | xs, sm, md, lg | rounded, pill | hover, focus, filled, not-yet, correct, read-only, disabled, open, loading, empty | Liste `flow` 280 ms | Uzun listede yazarak seçim. "ışık" ve "İstanbul" doğru eşleşir. Web'de liste dar pencerede de alanın yanında durur: alttan panel, yazılan harfi ve klavyeyi örterdi. |
| **Calendar** | Birleşik | Davranış katmanı | `Pressable` ızgarası | Yetişkin | md, lg | - | hover, focus, pressed, disabled, selected, today | Ay geçişi `flow` 280 ms | Hafta pazartesi başlar. Yedi gün 48 px ile 384 px ister; daha dar kapta gün, ay ve yıl ayrı seçilir. Çocuğun günleri için VisitedDays kullanılır. |
| **DatePicker** | Birleşik | Davranış katmanı | Sheet + Calendar | Yetişkin | xs, sm, md, lg | rounded, pill | hover, focus, filled, not-yet, correct, read-only, disabled, open | Panel `flow` 280 ms | Elle de yazılır. Çocuğun doğum tarihi çocuktan istenmez. |
| **Fieldset** | Birleşik | `fieldset`, `legend` | `View`, grup adı | Çocuk, Yetişkin | - | - | not-yet, disabled | Yok | İlgili alanları tek başlıkta toplar. |
| **FileUpload** | Birleşik | `input type=file` | Sistem dosya seçicisi | Yetişkin | md, lg | - | hover, focus, pressed, disabled, dragging, loading, not-yet, filled | İlerleme `flow` | Yalnızca `adult`. Çocuk fotoğrafı yüklemek için kullanılmaz. |
| **PasswordField** | Temel | `input type=password` | `TextInput`, gizli | Yetişkin | sm, md, lg | rounded, pill | hover, focus, filled, not-yet, correct, read-only, disabled, revealed | Kural onayı `settle` 180 ms | Göster ve gizle butonu var. Yapıştırma ve şifre yöneticisi engellenmez. |
| **PinInput** | Temel | `input`, tek alan | `TextInput`, tek alan | Çocuk, Yetişkin | lg, xl | rounded, pill | hover, focus, filled, not-yet, correct, read-only, disabled | Karakter `settle` 180 ms | Sınıf ya da ebeveyn kodu. Tek gerçek alan, kutular yalnızca görünüş; kod yapıştırılabilir. |
| **TimePicker** | Birleşik | Davranış katmanı | Sheet + liste | Yetişkin | xs, sm, md, lg | rounded, pill | hover, focus, filled, not-yet, correct, read-only, disabled, open | Panel `flow` 280 ms | Bildirim saati. 24 saat biçimi. Mola süresi dakikadır, NumberInput ile seçilir. |
| **TagInput** | Birleşik | Davranış katmanı | `TextInput` + Chip | Yetişkin | md, lg | - | hover, focus, filled, not-yet, correct, read-only, disabled, open | Yok | Geri tuşu son etiketi siler, silinen duyurulur. Web'de öneriler dar pencerede de alanın yanında durur. |
| **RangeSlider** | Temel | Davranış katmanı | Gesture Handler | Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, dragging | Topuz parmağı izler, bırakınca `settle` | İki topuz da ayrı adla okunur, birbirini geçmez. |
| **LanguageSwitch** | Birleşik | SegmentedControl ya da Select | SegmentedControl ya da Sheet | Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, selected, open | SegmentedControl gibi | Dil adı kendi dilinde yazılır, bayrak kullanılmaz. |
| **ThemeSwitch** | Birleşik | SegmentedControl | SegmentedControl | Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, selected | SegmentedControl gibi | Açık, koyu, otomatik. Çocukta ayarların içinde, ParentGate arkasında. |
| **KeyboardAwareForm** | Birleşik | Yok | `react-native-keyboard-controller` + kaydırma | Çocuk, Yetişkin | - | - | - | Klavyeyi izler | Odaktaki alan ve ana buton klavyenin altında kalmaz. |
| **NumberPad** | Birleşik | `button` ızgarası | `Pressable` ızgarası | Çocuk, Yetişkin | md, lg | - | hover, focus, pressed, filled, disabled | Basış 100 ms | Büyük rakam tuşları ve yazılan sayı. ParentGate bunu kullanır. Klavyeden rakam da yazılır. |

## Gezinme

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **NavigationBar** | Birleşik | `nav` | `View`, rol tablist | Çocuk, Yetişkin | md, lg | - | hover, focus, pressed, selected | Seçilen ikon en çok 420 ms | Altta üç ile beş öğe, hepsinde kelime var. Geniş kapta SideNavigation olur. |
| **PageHeader** | Birleşik | `header` | `View` | Çocuk, Yetişkin | md, lg | - | - | Yok | Başlık, geri ve en fazla bir ikincil eylem. |
| **Tabs** | Birleşik | Davranış katmanı | `Pressable`, rol tab | Çocuk, Yetişkin | sm, md, lg | rounded, pill | hover, focus, pressed, disabled, selected | İşaret kayar, `flow` 280 ms | Sığmazsa kayar, gizlenmez. Panel değişimi odağı çalmaz. |
| **Breadcrumbs** | Birleşik | `nav`, `ol` | Geri başlığı | Yetişkin | sm, md | - | hover, focus, pressed | Yok | Native'de bir üst sayfaya dönen başlık. |
| **Pagination** | Birleşik | `nav` | `View` | Yetişkin | xs, sm, md | rounded, pill | hover, focus, pressed, disabled, selected | Yok | Dar kapta "3 / 12" ve iki ok. |
| **Stepper** | Birleşik | `ol` | `View` | Çocuk, Yetişkin | md, lg | - | current, done | Biten adım `settle` 240 ms | Kurulum adımları. Soru ilerlemesi için LessonProgress kullanılır. |
| **SkipLink** | Temel | `a` | Yok | Çocuk, Yetişkin | - | - | focus | Yok | Yalnızca web. Klavyeyle ilk durak. |
| **SideNavigation** | Birleşik | `nav` | `View` | Çocuk, Yetişkin | md, lg | - | hover, focus, pressed, selected, collapsed | Açılma `flow` 280 ms | iPad ve masaüstü. NavigationBar ile aynı öğe listesini kullanır. |
| **ActionBar** | Birleşik | `div` | `View`, güvenli alan payı | Çocuk, Yetişkin | - | - | - | Yok | Ekranın altındaki tek ana iş. Yanında en fazla bir ikincil buton durur. |

## Açılır katman

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **Dialog** | Birleşik | Davranış katmanı | `Modal` | Çocuk, Yetişkin | sm, md, lg | - | open, closing | `flow` 280 ms, dokunuş keser | Odak içeride kalır, kapanınca geri döner. Çocukta "Emin misin?" için kullanılmaz. |
| **Sheet** | Birleşik | Davranış katmanı | `Modal` + Gesture Handler | Çocuk, Yetişkin | md, lg, full | - | open, dragging, closing | `flow` 360 ms, parmağı izler | Sürükleyerek de, butonla da kapanır. |
| **Popover** | Birleşik | Davranış katmanı | `Modal`, küçük panel | Çocuk, Yetişkin | sm, md | - | open, closing | `flow` 280 ms | Dar kapta Sheet olur. |
| **DropdownMenu** | Birleşik | Davranış katmanı | Sheet | Yetişkin | sm, md | - | hover, open, focus, pressed, disabled | `flow` 280 ms | Silme maddesi en sonda, `danger` ve ikonlu. |
| **Tooltip** | Birleşik | Davranış katmanı | Bilgi butonu + küçük panel | Çocuk, Yetişkin | md | - | open | 150 ms `opacity` | Bilgi yalnızca üzerine gelince açılmaz: dokunma ve odakla da açılır. |
| **Toast** | Birleşik | Davranış katmanı | `View`, canlı bölge | Çocuk, Yetişkin | md | - | open, closing | `flow` 280 ms | Kısa haber. Tek yol olamaz: içindeki eylem ekranda da bulunur. Dokunulurken kapanmaz. |
| **Alert** | Birleşik | `div`, rol status ya da alert | `View`, canlı bölge | Çocuk, Yetişkin | md | - | - | Yok | Sayfanın içindeki bilgi. İkon ve başlık birlikte. Tofy burada görünmez. |
| **Banner** | Birleşik | `section` | `View` | Çocuk, Yetişkin | md | - | closing | Kapanınca `flow` 280 ms | Ekranın üstünde, bütün ekranı ilgilendiren haber. Satış için kullanılmaz. |
| **ContextMenu** | Birleşik | Davranış katmanı | Uzun basma + Sheet | Yetişkin | sm, md | - | hover, open, focus, pressed, disabled | `flow` 280 ms | Aynı eylemler görünen bir menü butonunda da bulunur. |

## Veri ve içerik

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **ListItem** | Birleşik | `li`, `a` ya da `button` | `Pressable` | Çocuk, Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, selected | Basış 100 ms | Tek satır, tek iş. Satırın tamamı dokunulur. |
| **Table** | Birleşik | `table` | Kart listesi | Yetişkin | xs, sm, md | - | hover, focus, selected, loading, empty | Yok | Dar kapta kart listesi. Çocuk adıyla başarı sıralaması yapılmaz. |
| **Accordion** | Birleşik | `details` ya da davranış katmanı | `Pressable` + ölçülen yükseklik | Çocuk, Yetişkin | md, lg | - | hover, focus, pressed, disabled, open | İçerik `opacity`, ok döner: 280 ms | Yükseklik canlanmaz, içerik belirir. |
| **ProgressBar** | Temel | `progress` ya da rol progressbar | `View`, rol progressbar | Çocuk, Yetişkin | sm, md, lg | - | indeterminate, done | `translateX`, `flow` 360 ms | Yanında sayı durur. Yüzde yalnızca `adult` ekranında. |
| **Spinner** | Temel | SVG | SVG + Reanimated | Çocuk, Yetişkin | sm, md, lg | - | loading | Dört parmak sırayla dolar, parmak başına 480 ms | İlk 1 saniye hiçbir şey göstermez. Dönen halka yok. |
| **Skeleton** | Temel | `div` | `View` | Çocuk, Yetişkin | - | rounded, pill | loading | Yok | Sabit açık lila. Parlama yok. |
| **EmptyState** | Birleşik | `section` | `View` | Çocuk, Yetişkin | md, lg | - | - | Yok; `child` için isteğe bağlı `giris` | Eksik değil, başlangıç: tek cümle ve bir sonraki adım. "No data" yazılmaz. |
| **Collapsible** | Birleşik | Davranış katmanı | `Pressable` + ölçülen yükseklik | Çocuk, Yetişkin | - | - | open, closing | Accordion gibi | Accordion'un tek parçası. Tek başına "devamını göster" için. |
| **Carousel** | Birleşik | Yerli kaydırma + `scroll-snap` | `FlatList`, sayfalı | Çocuk, Yetişkin | - | - | focus, dragging | Parmağı izler, `flow` ile oturur | Kendiliğinden ilerlemez. Önceki ve sonraki butonu var. |
| **DescriptionList** | Birleşik | `dl` | `View` | Yetişkin | sm, md | - | empty | Yok | Ad ve değer çiftleri. Dar kapta alt alta. |
| **AudioPlayer** | Birleşik | Kendi kontrolleri + uygulamanın çalıcısı | Kendi kontrolleri + uygulamanın çalıcısı | Çocuk, Yetişkin | md, lg | - | hover, focus, pressed, playing, paused, loading, disabled | Oynat ve durdur ikonu en çok 420 ms | Uzun ses ve hikâye için; tek kelimede AudioButton. Metni ekranda bulunur. Hız ayarı var. |
| **VideoPlayer** | Birleşik | Kendi kontrolleri + `video` | Kendi kontrolleri + uygulamanın video katmanı | Çocuk, Yetişkin | md, full | - | hover, focus, pressed, playing, paused, loading, ended | Kontroller `opacity` 150 ms | Altyazı zorunlu. Kendiliğinden başlamaz. |

## Soru

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **QuestionHeader** | Ürün | `header` | `View` | Çocuk | lg | - | - | Yok | Soru cümlesi ve dinle butonu. Soru 20 px, en fazla 8 kelime. |
| **LearningImage** | Ürün | `figure` | `Image` + `Text` | Çocuk | md, lg | - | loading, empty | Yüklenince 150 ms `opacity` | Cümle görselin altında metin olarak durur. Alt metin cevabı söylemez. Görselde Tofy bulunmaz. |
| **ProcessFrames** | Ürün | `ol` | `FlatList` ya da `View` | Çocuk | md, lg | - | hover, selected, focus, pressed, dragging, correct, not-yet | Kart yerine `settle` 240 ms | Süreç kareleri. Sıralama sorusunda numara gösterilmez, sürüklemenin buton karşılığı var. |
| **AnswerOption** | Ürün | `input type=radio` + `label` | `Pressable`, rol radio | Çocuk | lg, xl | - | hover, focus, pressed, selected, correct, not-yet, revealed, disabled | Renk 100 ms içinde, sonra işaret; henüz değilde ok bir tur, 420 ms | Dokunuş, Boşluk ve Enter cevaptır; ok tuşu yalnızca odağı taşır. İlk yanlışta doğru şık açılmaz. Durum ikon, kelime ve en az 3:1 kenarla okunur. Kart sallanmaz. |
| **AnswerGroup** | Ürün | `fieldset`, rol radiogroup | `View`, rol radiogroup | Çocuk | lg, xl | - | idle, correct, not-yet, hint, revealed | Yok | Deneme sayısını ve sırayı yönetir: yeniden dinle, ipucu, cevap. |
| **FeedbackBar** | Ürün | `section`, canlı bölge | `View`, canlı bölge | Çocuk | lg | - | correct, not-yet, hint, revealed | Alttan `flow` 280 ms. Tofy arayüz durunca başlar: doğruda çubuktan, henüz değilde okun turundan sonra. Doğru 900, henüz değil 1500 ms | Zemin beyaz, renk ikonda. Odak butona geçer, sonuç duyurulur. Buton ilk andan dokunulur. |
| **HintButton** | Ürün | `button` | `Pressable` | Çocuk | md, lg | - | hover, focus, pressed, disabled, revealed | Basış 100 ms; ipucu açılırken `dusun` | İkinci yanlıştan sonra görünür. Hak saymaz, bedeli yoktur. |
| **LessonProgress** | Ürün | rol progressbar | `View`, rol progressbar | Çocuk | lg | - | done | `translateX`, `flow` 360 ms | 20 px çubuk ve "6 / 10". Geri gitmez, yüzde yazmaz. |

## Ses ve konuşma

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **AudioButton** | Ürün | `button` + uygulamanın çalıcısı | `Pressable` + uygulamanın çalıcısı | Çocuk | md, lg, xl | - | hover, focus, pressed, loading, playing, disabled | Çalarken ikonun dalgası, en çok 420 ms | Kelimeyi çalar. Çalarken bütün efektler susar. Web'de çalıcı verilmezse `audio` kullanılır. |
| **SpeakButton** | Ürün | `button` + mikrofon | `Pressable` + mikrofon | Çocuk | lg, xl | - | hover, focus, pressed, listening, loading, denied, disabled | Ses düzeyini izler, `scale` | Dokun ve konuş; basılı tutmak şart değil. İzin yoksa suçlamadan başka yol önerir. Kaydın saklanıp saklanmadığı ebeveyne yazılır. |
| **Waveform** | Ürün | SVG | SVG + Reanimated | Çocuk, Yetişkin | md, lg | - | idle, playing, listening | Çubuklar `scaleY` | Süstür, ekran okuyucudan gizlenir. Azaltılmış harekette sabit durur. |

## Oyun

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **WordCard** | Ürün | `article` ya da `button` | `View` ya da `Pressable` | Çocuk | md, lg | - | hover, focus, pressed, selected, correct, not-yet | Basış 100 ms | Çizim üstte, kelime altında ve Atkinson ile. Her oyunda aynı çizim. |
| **FlashCard** | Ürün | `button` | `Pressable` | Çocuk | lg | - | hover, focus, pressed, flipped | Dönme `flow` 360 ms | Azaltılmış harekette yüz değişir, dönmez. Arka yüz okunur. |
| **MemoryTile** | Ürün | `button` | `Pressable` | Çocuk | md, lg | - | hover, focus, pressed, flipped, matched | Dönme `flow` 280 ms | Eşleşen çift yeşile döner, işaret alır ve yerinde kalır. |
| **MatchPair** | Ürün | `button` çifti | `Pressable` çifti | Çocuk | lg | - | hover, focus, pressed, selected, correct, not-yet | Eşleşince `settle` 240 ms | Dokun ve eşle. Sürükleme isteğe bağlı, tek yol değil. |
| **LetterTile** | Ürün | `button` | `Pressable` | Çocuk | lg, xl | - | hover, focus, pressed, placed, disabled | Yerine `settle` 240 ms | Harf Atkinson ile: büyük I ve küçük l ayrılır. Harf dokunarak yerleşir, sürüklemek gerekmez. |
| **SpellRow** | Ürün | rol group | `View` | Çocuk | lg | - | empty, filled, correct, not-yet | Harfler sırayla | Süre ileri sayar, geri sayım yok. Doğru harfler yerinde kalır. |
| **HiddenObject** | Ürün | `button` katmanı | `Pressable` katmanı | Çocuk | full | - | hover, focus, pressed, hint, found | Bulununca `sasir` hareketi | Hedef en az 48 px. Klavye ve ekran okuyucu için nesne listesi var. |
| **GameCard** | Ürün | `a` ya da `button` | `Pressable` | Çocuk | md, lg | - | hover, focus, pressed, done | Basış 100 ms | Renkler dönüşümlü ve yalnızca süs. Kilit simgesi yok. |

## Yolculuk

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **SkillProgress** | Ürün | SVG, rol img | `react-native-svg` | Çocuk, Yetişkin | sm, md, lg, xl | - | 0-4 parmak, done | Parmak 340 ms: kaldır 120, bas 80, otur 140. Birden çok parmak 110 ms arayla | Sıra hep reading, listening, speaking, writing. Geri gitmez, yüzde yazmaz. |
| **Stamp** | Ürün | SVG | `react-native-svg` | Çocuk, Yetişkin | md, lg, xl | - | empty, stamped | Damga: kaldır, bas, iz kalsın | Çizim marka dosyasından gelir. -9° ile 9° arası döner. Boş yer kesik çizgiyle bekler. |
| **PassportPage** | Ürün | `section`, `ul` | `View` | Çocuk | md, lg | - | empty, stamped | Damga basılır, en çok 2800 ms | Zemin Paper. Damga silinmez. Ülke, şehirlerinin damgalarını toplar. |
| **JourneyMap** | Ürün | SVG + `ol` | SVG + `View` | Çocuk | full | - | done, current, next | Adım başına 170 ms; Tofy yürürken `yuru` | Üç soru: neredeydim, neredeyim, sırada ne var. Tofy çocuğun bulunduğu yerde durur. Ülke adı, sınır ve bayrak yok. |
| **CityWindow** | Ürün | `button` + SVG maske | `Pressable` + SVG maske | Çocuk | lg, xl | - | hover, focus, pressed | Parmağın içine girilir, 3000 ms, dokununca biter | 480 px altında düz pati kullanılır: dik telefonda şehirler görünmez, yerine `gecis` oynar. Soldan sağa sabah, öğle, öğleden sonra, akşam. |
| **VisitedDays** | Ürün | `ol` | `View` | Çocuk, Yetişkin | md, lg | - | visited, empty, today | Yeni iz `settle` 240 ms | Pazartesiden pazara yedi iz. Toplam gün sayılır, zincir değil. Gelinmeyen gün boş kalır, adlandırılmaz. |
| **InkCounter** | Ürün | `span`, canlı bölge | `Text` | Çocuk, Yetişkin | sm, md, lg | - | increasing | Damla `lift` + `settle` | Yalnızca artar. Sayı değişimi bir kez duyurulur. |
| **TaskStars** | Ürün | SVG, rol img | `react-native-svg` | Çocuk, Yetişkin | sm, md, lg | - | 1-4 yıldız | Görev biterken yıldızlar 110 ms arayla `settle` ile oturur | Görevin yıldızları. Boş yıldız açık liladır, eksik diye adlandırılmaz. |

## Tofy

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **CharacterStage** | Temel | Lottie; iskelet kodu Faz 2'de ölçülür | Lottie | Çocuk, Yetişkin | sm, md, lg | - | idle, loading, playing, still | 16 hareket, dokunuş keser | Ekranda tek Tofy, tek hareket; arada en az 400 ms nefes. Tam figür en az 96 px, altında yalnızca baş. Çocuk okurken ve ekran dışında durur. Alt metin duruşu tek cümleyle anlatır. |
| **SpeechBubble** | Ürün | `p` | `View` + `Text` | Çocuk, Yetişkin | md, lg | - | - | `flow` 280 ms | Paper renginde, kuyruksuz, Tofy'nin 16 px yanında. En fazla iki cümle. |
| **Celebration** | Ürün | Lottie + Stamp | Lottie + Stamp | Çocuk | full | - | task, city, skipped | Görev 1900, şehir 2800 ms, bir kez, atlanır | Görevde `damga` ile `cak` dönüşümlü, 1-4 yıldızla; boş yıldız açık lila. Şehirde damga, ardından `zipla`. Her doğru cevapta çalışmaz. |
| **ScreenTransition** | Ürün | View Transitions ya da CSS | Reanimated | Çocuk, Yetişkin | - | - | entering, leaving | `flow` 280 ms, pasaport sayfası gibi yana. Dar ekranda yeni şehre geçerken `gecis`, 2,4 sn | Dokunuş beklemez, hareketi bitirir. Azaltılmış harekette 150 ms `opacity`. |

## Durum

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **LoadingState** | Ürün | SVG | SVG + Reanimated | Çocuk, Yetişkin | md, lg | - | waiting, loading, long | Parmak başına 480 ms | Tam ekran bekleme: Spinner'ın metinli hâli. Önce "Packing…" yazar, 8 saniyeden sonra ne yapılabileceğini söyler. Tofy yok, yalnızca parmaklar. |
| **OfflineState** | Ürün | `section` | `View` | Çocuk, Yetişkin | md, full | - | offline, retrying | Yok | "No internet right now." ve "Try again". Suçlu ve teknik kelime yok. Tofy görünmez. |
| **DayDone** | Ürün | `section` | `View` | Çocuk | full | - | - | `mola` hareketi | Kapatmak ödüldür. "Bir tane daha" denmez. 20 dakikalık mola önerisi de bu ekranla gelir; süreyi ebeveyn değiştirir. |
| **ParentGate** | Ürün | Dialog | `Modal` | Çocuk, Yetişkin | full | - | open, not-yet, passed | `flow` 280 ms | Çocuk ekranında açılır, yetişkin geçer. Mağaza, dış bağlantı ve ayarların önünde. |

## Rapor

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
| **ReportCard** | Ürün | `article` | `View` | Yetişkin | md, lg | - | loading, empty | Yok | Yapılacak tek işle biter. Kayıp dili, düşen ok ve Tofy yok. |
| **ReportBars** | Ürün | `table` + SVG | `View` + erişilebilir özet | Yetişkin | md, lg | - | loading, empty | `translateX`, `flow` 360 ms, bir kez | En uzun çubuk Passport, kalanı koyu Dusk. Sayı yanında, eksen ve ızgara yok. Sıfırda çubuk çizilmez. |
| **ChildRow** | Ürün | `li` içinde `a` ya da `button` | `Pressable` | Yetişkin | sm, md, lg | - | hover, focus, pressed, disabled, selected | Basış 100 ms | Ad ve son yapılan iş. Sıralama ve karşılaştırma yok. |
| **ActivityRow** | Ürün | `li` içinde `a` ya da `button` | `View` ya da `Pressable` | Yetişkin | sm, md, lg | - | hover, focus, pressed | Basış 100 ms | Ne yapıldı, ne zaman. Sonuç kelimeyle yazılır. |
