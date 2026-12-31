# Figma aktarımı: plan

Dosya: [TofyGo Design System](https://www.figma.com/design/grURP89Sm9AsoXhiaTFf08). İzin ve kapsam: [karar 0024](../decisions/0024-figma-dosyasi.md). Kimlikler ve bileşenlerin durumu: [durum.json](durum.json).

Oturum kesilirse: bu dosyayı ve `durum.json`'u oku, `node scripts/figma/<ad>.ts` ile yükü yeniden üret, sıradaki aşamadan sür.

## Aşamalar

| Aşama | İş | Durum |
|---|---|---|
| A | Figma'nın yeteneklerini denemek | Bitti |
| B | Belge betiği, değişkenler, yazı stilleri, ikonlar | Bitti |
| C | Pilot: Button, Text, Card, AnswerOption, FeedbackBar, SafeAreaScreen | Bitti |
| D | Kalan bileşenler, belge ve notlarıyla | Bitti: 138 bileşen kümesi, 142 belge sayfası |
| E | Animasyonlar, temel sayfalar, Guidelines dosyaları, örnek ekranlar | Bitti: 16 Tofy hareketi, 3 amblem, 18 temel sayfa, 13 ekran, 7 Guidelines dosyası |
| F | Bağımsız denetim, yayın için kullanıcıya haber | Bitti: denetim aşağıda, kütüphane ve yedi Guidelines dosyası 30 Aralık'ta yayımlandı |
| G | Dosyanın tasarımcı için düzenlenmesi | Bitti: kapak, rehber, günlük, 18 dizin sayfası, 142 bileşen sayfası |
| H | Uçtan uca test: her varyant kodla karşılaştırıldı | Bitti, 31 Aralık. Kütüphane yeniden yayımlanmalı |

### Son sayım (31 Aralık 2026)

| Ölçüt | Sonuç |
|---|---|
| Bileşen | 135 küme ve 3 tek bileşen, 5.165 varyant, aynı adlı varyant 0 |
| Değişken | 7.765: ham 194, anlamsal 537, bileşen 1.576, kalanı hesap ve belge değişkeni |
| Metin | 173 sayfa, 2.197 bölüm, 138 not ve 5.148 varyant açıklaması. Özetleri 30 Aralık'ta kaynakla aynıydı, 31 Aralık'ta yeniden karşılaştırılmadı |
| Bağsız değer | 0. Sayılmayan tek şey görünmez katmanın sıfır opaklığıdır |
| Kopuk kopya, kopuk takma ad, deneme markası | 0 |
| Kapsamı `ALL_SCOPES` olan | 201, hepsi süre ve eğri. Nedeni aşağıda |
| Yazı stili | 36, yinelenen 0. Gölge ve renk stili 0 |
| Storybook bağlantısı | Web 138, native 137. Canlı sitede hepsi açıldı, kırık 0 |
| Hareket | `correct`, `walk`, üç amblem, bekleyen Button, Spinner ve Skeleton videoya alınıp kare kare izlendi. Kalan 14 Tofy hareketi aynı betikten çıkar, süreleri okundu, videosu izlenmedi |
| Prototip | 84 kümede 5.372 geçiş, hepsi aynı kümenin var olan bir varyantına gider |
| Denenmeyen | Prototip geçişleri Figma'nın oynatıcısında elle denenmedi |
| Bağımsız denetim | 15 bileşen, 3 temel sayfa, 2 ekran. 22 bulgunun hepsi düzeltildi |

### Uçtan uca test (31 Aralık 2026)

Kullanıcı bazı varyantların kaydığını söyledi. Önceki denetim ağaçtaki ölçülere bakıyordu, Figma'nın çizdiği görüntüye bakmıyordu.

| Ölçüm | Kapsam | Sonuç |
|---|---|---|
| Varyantın yeri | 135 küme, 5.165 varyant | Binme, taşma ve başlık çakışması 0 |
| Kodla piksel karşılaştırması | 138 bileşen, 5.165 varyant | 78'i farklı çıktı. Gerçek kusurlar düzeltildi, kalanı "Bilinen farklar"da |
| Bağlar | 82.617 katman, 10.635 kopya | Bağsız renk, kopuk kopya, stilsiz yazı ve efekt 0 |
| Değişkenler | 8 koleksiyon | Kopuk takma ad, açıklamasız ve yinelenen 0 |
| Varsayılan varyant | 135 küme | 70'inde yanlış hâl varsayılandı, düzeltildi |
| Belge sayfaları | 150 sayfa | Binen ve taşan yazı 0. Boş resim ve boş örnekler dolduruldu |
| Gözle bakılan | 130 bileşenin açık ve koyu telefonu, 13 ekran | Bulunanlar düzeltildi |

Eksik varsayılan hâl dört kümede eklendi: CharacterStage, EmptyState, MemoryTile ve SceneCard. Bu dördü ve Divider yenilendikten sonra 164 varyantı yeniden karşılaştırıldı. Kalan fark kenar yumuşatması ile `EmptyState` `lg` başlığının satır kırılmasıdır. `haller.ts` bütün bileşenlerde koşulmadı.

Pilottan sonra durulmaz: kullanıcı 29 Aralık'ta "Figma plugin'inin her şeyi yapmasına izin veriyorum. Onay istemene gerek yok" dedi. Kütüphaneyi yine kendisi yayımlar.

## Dosyanın düzeni

Kullanıcı 30 Aralık'ta Orion Design System dosyasını örnek gösterdi. Oradan yalnızca sayfa yapısı ve gösterim biçimi alındı. Rengi, yazısı ve çizimi alınmadı, dosyasına yazılmadı.

**Sayfalar:** Kapak, Dosya rehberi, başlangıç sayfası, Değişiklik günlüğü, TEMELLER, BİLEŞENLER (13 numaralı grup), EKRANLAR, VARLIKLAR, YARDIMCILAR. Alt sayfanın adı `↳` ile başlar.

**Bileşen sayfası, soldan sağa:**

1. Varyant tablosu: satır ve sütun başlıkları prop adları, kesik çerçevenin içi kümenin kendisi.
2. Özellikler: sağ paneldeki her seçenek, türü ve değerleri.
3. Telefon örneği, açık ve koyu temada.
4. Bunların altında Storybook belgesinin tamamı, altı sütunda.

- **Emoji yok:** Orion sayfa adlarında emoji kullanır. Burada kullanılmadı, çünkü markada emoji ikon yerine geçmez.
- **Numara:** `Form` hem grup hem bileşen adıdır. Grup adları bu yüzden numaralıdır.
- **Telefonu olmayanlar:** AspectRatio, Divider, SafeAreaScreen, ScrollArea, Surface, Form, ActionBar ve ScreenTransition tek başına boş görünür. Örnekleri EKRANLAR bölümündedir.
- **Hareketler sayfası** çerçeveye alınmadı. Figma'da zaman çizelgesi en üstteki çerçevenindir, ortak çerçevede süreler birbirini ezerdi.
- **Değişiklik günlüğü** `gunluk.json`'dan gelir. Cümleleri sürüm notlarındandır. Yeni sürümde satır eklenir, `dizin.ts` yeniden koşulur.
- **Betikler:** bileşen, temel ve ekran sayfasını `duzen.ts`, giriş ve dizin sayfalarını `dizin.ts` kurar. Bir belge ya da küme yeniden yazılınca ikisi yinelenir.
- **Elle yapılanlar:** sayfaların sırası ve adı (`dizin.ts --agac` doğru sırayı yazar), Hareketler sayfasının başlığı ve etiketleri.
- **Dosyanın küçük resmi:** Figma MCP bunu seçemiyor. Kapağa sağ tıklayıp "Set as thumbnail" denir.

## Yöntem

1. Betik depoyu okur ve bir **yük** üretir: Figma'da çalışacak kod ile veri. Kod en çok 50.000 karakterdir, sınırı `scripts/figma/yuk.ts` denetler.
2. Yük SVG olarak `upload_assets` ile geçici sayfaya konur. Bir `use_figma` isteği 100 KB'ı geçemez, veri geçer. SVG'deki grup adı Figma'ya harfi harfine gelir.
3. `scripts/figma/calistir/yukleyici.js` yükü okur, çalıştırır ve düğümünü siler.
4. Kod yeniden çalışınca var olanı bulur, yalnızca değişeni yazar. Listede olmayanı silmez, adını söyler.

**Bir küme yenilenince sıra:** `bilesenler.ts --koru`, `esnek.ts`, `yerinde.ts`, `duzen.ts`, `dizin.ts`.

**Varsayılan varyant:** Figma ilk satırın en solundaki varyantı varsayılan sayar. Tablonun ilk hücresi bu yüzden kodun varsayılan hâlidir.

**Verilmeyen seçenek:** `pose` ya da `character` verilmeyince görünüş hiçbir değere benzemiyorsa kümede `undefined` değeri vardır. Bu eksenler `apps/docs/figma/istisna.tsx`'te yazılıdır.

| Betik | Ne üretir ya da denetler |
|---|---|
| `degiskenler.ts` | Değişkenler ve yazı stilleri |
| `ikonlar.ts`, `cizimler.ts`, `kareler.ts`, `hareketler.ts` | İkonlar, çizimler, Tofy'nin kareleri, amblem hareketleri |
| `bilesenler.ts <Ad>` | Bileşen kümesi. `--eski` son okumayı kullanır, `--koru` kimlikleri korur |
| `esnek.ts <Ad>` | Dar kapta küçülme ve satıra kayma. Kümeden sonra çalışır |
| `belge.ts`, `sayfa.ts`, `ekran.ts` | Bileşen belgesi ve notları, temel sayfa, örnek ekran |
| `guidelines.ts` | `docs/figma/guidelines/` |
| `oku.ts <Ad>` | Yalnız okur: bileşenin bütün hâllerini `dist-figma/`e yazar |
| `bilesenler.ts <Ad> --eski --gecis` | Yalnız prototip bağlantıları: süre ve eğri değişince, varyant silinince koşar |
| `calistir/adlar.js` | Kümeye özellik girince eski varyantların adını yeniler, kimlikleri korur |
| `fark.ts`, `calistir/kareler.js` | Figma ile Storybook ölçü farkı, Tofy karelerinin dizilişi |
| `ozet.ts` | Bütün metinlerin özetini Figma'dakiyle karşılaştıran yük |
| `baglantilar.ts <web> <native>` | Storybook bağlantıları, derlenmiş iki sitenin dizininde |
| `proplar.ts`, `eksik.ts`, `gorunus.ts` | Eksik prop, eksik çizim ve kopyaya yazılamayan görünüş farkı |
| `gorsel.ts` | Storybook ile piksel karşılaştırması |
| `piksel.ts`, `piksel.py` | Her varyantın Figma görüntüsünü kodun görüntüsüyle karşılaştırır, farklı olanı söyler |
| `haller.ts` | Aynı varyantın hâlleri arasında yeri değişen parçaları kodla karşılaştırır |
| `yerinde.ts <Ad>` | Dönüştürücünün kuramadığı ayrıntıları kümenin içinde düzeltir. `--koru` ile yenilenen kümeden sonra yeniden koşulur |

## Kararlar

- **Katmanlar:** `1 Ham`, `2 …`, `3 Bileşen`. 1 ve 3 yayımlanmaz, hiçbir seçicide çıkmaz.
- **Modlar:** yalnızca Açık ve Koyu. Yüksek kontrast aktarılmaz.
- **Çocuk ve yetişkin:** mod yoktur. Değişkende çocuk değeri durur, yetişkininki açıklamada yazar. Yazı stillerinde ikisi de vardır (`question/child`, `question/adult`).
- **Kod adı:** yayımlanan paketin adıdır, `var(--tg-…)`. Ham token'ın kodda adı yoktur, kaynaktaki yolu yazılır.
- **Gölge stili yoktur.** Yükseklik renkle anlatılır.
- **`4 Hesap` koleksiyonu:** Figma iki değişkeni toplayamaz. `iç pay + çizgi` gibi değerler burada durur, formülü açıklamada yazar. `olculen/…` adlı olan ya kabın ve ekranın genişliğinden çıkar ya da kuralı token'lardan çıkarılamamıştır. Bileşenin aynı değerde kendi token'ı varsa değişken ona takma adla bağlıdır.
- **Ölçü nasıl bağlanır:** bileşen, her token'a ayrı bir değer verilerek üç kez çizilir. Ekrana hangi sayının geldiği hangi token'ın kullanıldığını söyler. Renk iki temada da ayrıca karşılaştırılır.
- **Dar ve geniş hâl:** her örnek kendi kabının içinde çizilir. Yerleşimi, boşluğu ya da yazı boyu değişen bileşende `kap=narrow` ve `kap=wide` vardır.
- **İçteki bileşen:** görünüşü en çok tutan varyantın kopyasıdır. Kümesinden ayrılan renk ve köşe kopyanın üstüne yazılır. Hiçbir varyant tutmuyorsa kendi katmanlarıyla çizilir.
- **Seçmeli parça:** aç kapa özelliğinin adı `prop?` olur. Verilmeyince kendi yazısı görünen prop seçmeli değildir, örneği o yazıdır.
- **Yuva:** `ReactNode` alan prop bir slottur. Örneğin yuvasındaki yazı dıştaki bileşenin özelliğine bağlanamaz, o yüzden böyle bir kopya kendi katmanlarıyla kurulur (AudioPlayer içindeki kart).
- **Çizim ve resim:** Tofy, amblem ve damga oranıyla büyür. Resmin oranı kilitlidir, eni değişince boyu da değişir.
- **Birleşim sınırı:** bir kümede en çok 120 varyant kurulur. Başka bileşenin içinde geçen hâller `scripts/figma/ek.json` ile eklenir.
- **Görünüşü değiştirmeyen prop** (`animated`, `delayed`, `required` gibi) sağ panele çıkmaz, notta yazar.
- **Belge sayfası:** kâğıt 1200, içi 1056 px'tir. Bileşen sayfasını `belge.ts`, temel sayfayı `sayfa.ts`, ekranı `ekran.ts` üretir. Üçü de `belge-sablon.ts`'teki tek şablonu kullanır.
- **Temel sayfa:** Storybook'un çizdiği sayfa bölüm bölüm okunur, içindeki bileşenler kopya olur. Metin, derlenmiş sayfadaki kelimelerle karşılaştırılır; eksik kelime varsa betik durur.
- **Örnek ekran:** kendi cihazının boyunda ve belgesinin yanında durur. Cihazın boyu token değildir.
- **Kod bloğu:** tek yazıdır, `helper` stilindedir ve renklendirilmez. Böylece seçilip kopyalanır.
- **Kare dizisi:** Tofy'nin hareketi saniyede 12 karelik tek bir resimdir. Her kare bu resmin bir gözünü gösterir ve HOLD ile sırası gelince görünür. Kareleri `kareler.ts` hazırlar.
- **Tek tonlu merdiven:** İlkeler sayfasındaki sıralama açık temada sarı, koyuda mordur. Figma'da iki temada da aynı mor ton kullanılır, çünkü tek değişken iki ayrı rolü taşıyamaz.
- **Hâl tablosu:** kodda ayrı görünüşü olmayan hâl, duran hâl olarak çizilir. Hücre boş kalmaz.
- **`olculen/…` değişkenleri:** en az genişlik, ince çizgi ve ara opaklık da burada durur (`olculen/cizgi-…`, `olculen/opaklik-…`, `olculen/<bileşen>/en-az-…`).
- **Kümeye yeni eksen girince** `--koru` eski adlı varyantı bırakır, ikizi doğar. Eski varyant yeni ada geçirilir, ikizi silinir, sonra `--gecis` ve `esnek.ts` yinelenir.
- **Geçici sayfa:** yükler `yük (geçici)` sayfasına konur. İş bitince silindi, betik gerekince yeniden açar. `upload_assets` için sayfanın yeni kimliği okunur.
- **Karşılaştırma:** ölçüler kurulumda, görüntüler `scripts/figma/gorsel.ts` ile denetlenir.

## Denemelerin sonucu (29 Aralık 2026)

| Denenen | Sonuç |
|---|---|
| Fontlar | Atkinson Hyperlegible Next ve Baloo 2 Figma'da var |
| Gizli değişken | Çalışıyor: boş kapsam, yayımdan gizleme, açıklama, kod adı |
| Süre ve eğri değişkeni | Çalışıyor (`TIMING`, `EASING`). Kapsamı ayarlanamıyor |
| Yazı stili | Beş alanın beşi de değişkene bağlanıyor |
| Prototip geçişi | Basma, üstüne gelme, bırakma, gecikme ve özel eğri çalışıyor. Süre yalnızca sayı kabul ediyor |
| HOLD keyframe | Çalışıyor. Eğri değişkene bağlanabiliyor |
| Not (Dev Mode) | Çalışıyor, 20.000 karakter kabul etti. Kod kutusunun dili yazılmalı ve kod en sonda durmalı |
| Slot | Çalışıyor |

## Figma'da yapılamayan

| İstenen | Neden olmuyor | Yerine |
|---|---|---|
| `ALL_SCOPES` 0 | Figma süre ve eğri değişkeninde kapsam değiştirmeyi reddediyor: "Cannot set scopes on this variable type" | Bu 201 değişken öyle kalır, kalanında 0 |
| Prototipte süreyi değişkene bağlamak | Alan yalnızca sayı kabul ediyor | Değer token'dan yazılır, token'ın adı notta durur |
| Satır aralığını oran token'ına bağlamak | Figma değişkeni piksel okuyor | `boyut × oran` piksel değişkeni. Hesabı ve oran token'ı açıklamadadır |
| Dev Mode'a bağlantı eklemek (`addDevResourceAsync`) | Araç desteklemiyor | Storybook bağlantıları notta ve bileşenin belge bağlantısında |
| Code Connect | 30 Aralık'ta Button'da denendi. Figma yalnızca Organization ve Enterprise planında açıyor, hesap Pro | React ve React Native kodu bileşenin Dev Mode notunda |
| `transition` ve `typography` türü | Figma'da birleşik değişken yok | Hareket üç değişken, yazı beş değişken ve bir stil |
| Boyu `inherit` olan kesirli satır | Figma satır boyunu tam piksele yuvarlar (23,4 → 24) | Satır başına en çok 0,6 px fark kalır |
| Eşit enli rakam | Figma'da `tabular-nums` açılamıyor | Saat ve sayı 1-7 px farklı durur, kutusu aynıdır |
| `text-wrap: balance` | Figma'da yok | Uzun başlık ve açıklama başka yerden bölünebilir: `EmptyState` `lg`'de ikinci satıra tek kelime iner |
| Yazının altındaki çizgiyi değişkene bağlamak | Alan yalnızca sayı kabul ediyor. Metin özelliğine bağlı yazıda elle verilen çizgi de siliniyor | Dört yazı stili taşır: `link/inline`, `link/standalone` ve `-hover` hâlleri. Değer token'dan yazılır |
| Markalar sayfası | Baştan sona Kerte ve Pırpır'ı anlatıyor, deneme markaları Figma'ya aktarılmaz | Storybook'ta durur |
| VisuallyHidden | Ekranda görünmez, çizilecek bir şeyi yok | Kuralı erişilebilirlik sayfasında ve Guidelines'ta durur |

## Panelde olmayan prop'lar

Görünüşü değiştirdiği hâlde kümeye girmeyen prop'lar ve nedenleri:

| Prop | Neden |
|---|---|
| `value`, `items`, `options`, `days` gibi dizi ya da seçim | Figma'da liste özelliği yok. İçerik katmanda değiştirilir. Metin alanlarında `value` vardır |
| Table'ın `stickyHeader` ve `empty`, MultiSelect'in `searchable` hâlleri | Açık ya da kaydırılmış ekranda görünür, tek karede çizilemez |
| Popover `placement`, Sheet `size`, Stack `horizontalFrom` | Ekranın kendisine göre yerleşir, kümede ekran yok |
| DropdownMenu ve Popover `trigger` | Açan düğme kendi katmanıdır, değişikliği o katmanda yapılır |
| LearningImage `scene` ve `word`, SpellRow `word`, StampPress `children` | Çizim `source` özelliğinden değiştirilir ya da harfler katmanda yazılır |
| PageHeader `character` ve `note`, SpeakButton `text` ve `character`, Avatar `city`, Image `fallback` | Örneği belge sayfasında çizilidir, ayrı varyant açılmadı |
| DescriptionList ve ReportCard `emptyText`, Form `savingMessage` ve `savedMessage`, TimePicker `step`, Stepper ve JourneyMap `current` | Yazı ya da içerik katmanda değişir |
| Button `fullWidth` | Figma'da `Fill container` aynı işi görür |
| ChildRow `avatar`, SafeAreaScreen `edges`, Stamp `tilt` ve `ink`, PassportPage `newStamp` | Nesne ya da ekran payı alırlar. İçteki kopya sağ panelden değişir, eğim ve pay katmanda yazılır |
| Popover ve DropdownMenu'nün telefondaki alttan açılan hâli | O hâl Sheet'in kendisidir, Sheet kümesinden alınır |
| `onPress`, `onClose` gibi olaylar | Görünüşü değiştiriyorsa aç kapa özelliğidir (ok, kapatma butonu). Değiştirmiyorsa yalnız belgede yazar |
| `accessibilityLabel`, `id`, `testID`, `locale` | Görünmezler |

Şu değerler panelde vardır ama bu örnekte görünüşü değiştirmez:

- Stack `grow`, `wrap`, `justify` ve `align="baseline"`: içerik sığdığı için fark çıkmaz, dar ya da uzun kapta çıkar.
- Fieldset `disabled`: kutuyu değil içindeki alanları kapatır. İçerideki kopyalar ayrıca kapatılır.
- Select `required`: yalnız ekran okuyucuya söylenir. DayDone `reason`: hazır başlığı seçer, panelde başlık ayrıca yazılır.
- ActionBar `keepSpace`, Tooltip `placement` ve CharacterStage `interactive`: ekrandaki yere ya da dokunuşa bağlıdır.
- Dialog `size`: telefon eninde üç boy da kabını doldurur.
- MemoryTile `word`: kart kapalıyken yalnız sırtı görünür.

## Bilinen farklar

**Ölçü**

- Satır boyu tam piksele yuvarlandığı için satır başına en çok 0,6 px. Üst üste binen satırlarda toplam 1-3 px olur: Table başlığı, Tabs, SpellRow, CoachMark, HintButton, PassportPage, Toast, SkillProgress, Calendar.
- Rakamlar eşit enli olmadığı için saat, sayı ve yüzde kutuları 1-7 px dar ya da geniştir: ReportBars, RangeSlider, Stepper, Timestamp, Timeline, ProgressBar, NumberInput, InkCounter.
- Yetişkin yazısının en geniş satırı (`measure`) kodda 680 px'tir. Değişken çocuk değerini, 400'ü taşır.
- ReportBars çubuğunun eni verinin oranıdır, token değildir.
- Slider, RangeSlider, ProgressBar ve LessonProgress kabı büyütülünce çubuk uzar ama değerin yeri orana göre kaymaz. Örnek ekranda dolu kısım katmanda ayarlanır.
- Calendar kodda 320 px'lik ekranda beş sütuna iner. Kümede yedi sütunludur ve 336 px'in altına inmez.

**Görünüş**

- Kesik çizgili "Yanlış" kartı Figma'da düz çizgilidir. Damganın kesik çizgisi boyla birlikte ölçeklenir.
- ButtonGroup'ta odak halkası komşu düğmenin altında kalabilir: Figma'da çizim sırası odakla değişmez.
- Button ve CopyButton etiketi ortalı kalsın diye satıra kaymaz. Uzun etiketi olan düğme genişler.
- Dar kapta küçülmeyenler: AvatarGroup, PinInput hücreleri, Waveform, Toolbar, Pagination, HiddenObject sahnesi, NumberPad tuşları, SpellRow harfleri, PassportPage ve StampPress damgaları. Bunların boyu kodda da sabittir ya da kapsayan ekran küçülür.
- Örneği olmayan yuva boştur: Card, Surface, Banner, Dialog, Sheet gibi içeriğini sizin koyduğunuz bileşenler.
- DateRangePicker tek ayla çizilidir. Geniş ekrandaki iki aylı hâl belge sayfasında durur.

**Serbest yerleşim**

Şu parçalarda auto layout yerine yer ve bağ (constraint) kullanıldı, çünkü kodda da üst üste binerler: DateRangePicker alanı, MatchPair yüzü, StampPress mührü, Checkbox mesajı, ScrollArea çubuğu, OfflineState ve SoundWelcome sahnesi, Stepper çizgisi, Table'ın dar satırı, AudioPlayer ve ProgressBar yolu, TaskStars, SoundSettings anahtarı, PassportPage Tofy'si, Celebration yıldızları, TimePicker listesi, ReportBars çubuğu.

**Kopya yerine kendi katmanı**

1.736 iç parça bileşen kopyası değildir: hiçbir varyant görünüşünü tutmadığı için kendi katmanlarıyla çizilir. Renkleri ve ölçüleri yine değişkene bağlıdır.

## Figma'da yerinde yapılanlar

Şunlar betikte yoktur. Küme `--koru` verilmeden yeniden kurulursa elle yinelenir.

- Carousel yolu kırpar ve kartları 302 px'tir. AvatarGroup harfleri büyük harf yüksekliğine göre ortalanır.
- Skeleton'ın nefesi Figma Motion ile kuruludur: `motion.loading` ve `skeleton.breath`. Kodda bir saniye sonra başlar, önizlemede baştan oynar.
- GameCard, PassportPage ve Chip yazıları dar kapta satıra kayar ya da kutuyu büyütür.
- ActivityRow'un `time`, ListItem'ın `leading` ve `trailing`, ReportCard'ın `children` ve `action`, SplitView'in liste yuvasında örnek içerik durur.
- ReportBars çubuğu kabıyla orantılı büyür. Skeleton'ın avatar ve düğme blokları kendi enine bağlıdır.
- DatePicker, DateRangePicker ve TimePicker'da alan kabını doldurur, açılan panel 8 px aşağıda durur.
- FoldCard yazısı, VisitedDays günleri ve LoadingState zemini 320 px'lik ekranda küçülür.
- NavigationBar'ın `md` boyunda düğmeler çubuğun enini paylaşır. AppOpening 390 × 844 ekrandır, pati izi ortadadır ve token'daki açıyla yatar.
- Table ve Collapsible kabının enine uzar. LessonProgress'te çubuk kalan yeri alır, sayı kendi enindedir. RadioGroup ve CheckboxGroup dikeyken en az genişliğe bağlıdır, yoksa "Medium" ortadan bölünür.
- NumberInput'taki beş boş gri kutu silindi. SpeakButton belgesinde dinleyen hâlin Tofy'si gizlidir.
- ReportBars'ın seçilebilir varyantlarında dolu patilerin rengi, duran ikizinden alındı.
- Combobox ve SearchField'daki `value` yazısı `calistir/dolu.js` ile eklenir.

**31 Aralık testinde elle düzeltilenler:**

- CharacterStage'in `fill` varyantındaki çizim: 160 × 160, zemine yaslı. Kod, boyu belli olmayan kapta karakteri boş çizer; bu, bileşenin açık kusurudur. Boyu 128 px verilen kapta Figma ile aynıdır.
- İstanbul pozunu gösteren kopyalar: Celebration, EmptyState ve Tofy sayfasında `pose=istanbul` varyantına bağlıdır.
- Image belgesindeki 15, AspectRatio belgesindeki 13 ve Form belgesindeki 5 örnek. Çizim bütün görünür, boş oranın zemini vardır, formda alan ve düğme durur.
- Ses sayfasının telefonu, Harita ve İlkeler sayfalarındaki resimler, hareket karelerinin kartları.
- Divider belgesindeki dikey çizgi 48 px'tir. Kodda boyunu yanındakilerden alır.
- Tofy sayfasındaki "Aynı ekran, üç cihaz" kutuları boştur: Storybook'ta oraya canlı sayfa gelir.
