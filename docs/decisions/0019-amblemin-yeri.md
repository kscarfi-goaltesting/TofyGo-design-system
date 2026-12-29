# 0019. Pati izi imzadır, duvar kâğıdı değil

**Durum:** Geçerli (28 Aralık 2026). Kullanıcının isteği: "Çok fazla yerde pati izi var, özellikle backgroundlarda. Bu çok tekrar, boğucu oluyor. Daha dengeli olmalıyız."

## Sorun

Pati izi 13 örnek ekranın 10'unda zemindeydi. Oyun kartlarının, kelime kartının, kapalı hafıza taşının, ses ve video çaların, tam ekran durumların köşesinde de vardı. Aynı ekranda haftanın yedi günü, ilerleme çubuğunun on adımı ve şehrin dört becerisi de patiydi. Gün sonu ekranında dokuz pati birden görünüyordu.

Kitapta ve Storybook'ta her sayfanın başında aynı pati duruyordu. Kitabın menüsündeki yedi başlığın yedisi de patiydi.

Bir imza her satırın sonuna atılınca imza olmaktan çıkar. Marka kitabı da dev izi yalnızca "kapak ve afiş" için tanımlıyor (`tofygo-marka-tr.md:476`).

## Karar

**1. Dev iz yalnızca kapaktadır.** Uygulamada bu, karşılamanın ilk ekranıdır; iz orada da yalnızca geniş ekranda (840 piksel ve üstü) durur, dar ekranda Tofy'nin arkasında pati olarak okunmaz. Belgede kitabın kapağıdır. Başka hiçbir ekranın, kartın, formun ve belge sayfasının zemininde iz yoktur. Storybook'un ilk sayfası da izsizdir, orada Tofy durur.

Kapakta da iz ancak bütünüyle göründüğü yerde durur: geniş ekranda. Telefonda ve dikey tablette parmakları kesiliyordu, pati diye okunmuyordu.

**2. Başka her yerde pati iş görür.** Silinince ekran bir bilgi yitirmiyorsa orada durmaz.

| Kalan yer | İşi |
|---|---|
| `SkillProgress` | Şehrin dört becerisi, dört parça |
| `CityWindow` | Şehrin kapısı: parmaklarından şehirler görünür, dokununca içine girilir. Yanında ikinci bir pati durmaz, becerinin kendi ikonu gelir |
| `JourneyMap` | İki şehir arasındaki yol |
| `LessonProgress` | Çubuğun ucunda tek pati: çocuğun bulunduğu yer |
| `HiddenObject` | Bulunan nesnenin izi |
| `Spinner`, `LoadingState`, `PullToRefresh` | Bekleme |
| `ScreenTransition`, `AppOpening` | Geçiş ve açılış: pasaportun kapağı, günün izinden inen gece |
| `StampPress` | Damganın sapı. Basılınca yerine şehrin damgası gelir |
| `Avatar` | Adı yazılmamış çocuk |
| `EmptyState` | Kendi ikonu verilmeyen boş durum |

**3. Ekranda patinin tek işi olur.** Beceri patisi duran ekranda günler pati değildir. Yol patilerle çizilmişse duraklar damgadır.

**4. Tekrar eden parça pati taşımaz.** Kart, liste satırı, takvim günü ve menü başlığı yan yana dizilir; pati taşısalar duvar kâğıdı olur.

**5. Yetişkin ekranında pati yoktur.** Sayılan şey küçük karelerle ya da çubukla gösterilir.

## Yerine ne geldi

| Yer | Eskiden | Şimdi |
|---|---|---|
| Görev ekranlarının zemini | Köşede dev iz | Düz renk. Görsel iş sahnede, çizimde ve Tofy'dedir |
| Soru ve cevap ekranı | Köşede dev iz, solda iki şehir penceresi | Konuşmanın geçtiği yer ve konuşan komşu (`SceneCard`) |
| Kutlama, veda, çevrimdışı | Köşede dev iz | Düz renk, daha büyük Tofy ([0020](0020-karakterin-boyu.md)) |
| `GameCard` | Köşede iz | İkon damga biçimli bir yere oturur |
| `MemoryTile`, kapalı yüz | Köşede iz | Ortada damga biçimi, ton üstüne ton |
| `Stamp`, boş hâli | Kesik çizgi içinde soluk pati | Yalnızca kesik çizgi |
| `FlashCard`, `AudioPlayer`, `VideoPlayer` | Köşede iz | Düz renk |
| `VisitedDays` | Yedi pati | Yedi küçük damga; gidilen gün tiklidir |
| `LessonProgress` | Her adımda bir pati | Çubuğun ucunda tek pati |
| `ReportBars` | Pati sıraları | Küçük kareler |
| Kitabın ve Storybook'un sayfa başları | Aynı dev iz | Sayfanın kendi ikonundan bir damga ya da Tofy |
| Kitabın menüsü | Yedi pati | Her bölümün kendi ikonu |

## Korunan kapı

`Surface` ve `SafeAreaScreen` bileşenlerinin `emblem` prop'u duruyor: uygulamanın kapağı onunla kurulur. Varsayılanı boştur.

## Tekrarını yakalayan denetim

- `@ds/lint` içindeki `one-emblem` kuralı: bir dosyada ikinci `emblem` ya da kartın, listenin içinde `emblem` uygulamada uyarı, bu depoda hata verir.
- `node scripts/acceptance.ts --only amblem`: örnek ekranların her hâlinde, iki platformda, telefonda ve bilgisayarda patileri sayar. Dev iz yalnızca geniş ekranda ve karşılamanın ilk ekranında kabul edilir, öbür patilerin ekranda tek işi olur, yetişkin ekranında hiç pati olmaz. Deneme bu karardan önceki siteye karşı koşuldu ve patili ekranların hepsini yakaladı.
