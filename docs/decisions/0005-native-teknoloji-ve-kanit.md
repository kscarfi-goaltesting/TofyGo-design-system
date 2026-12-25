# 0005. Native teknoloji ve kanıt

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

**24 Aralık 2026:** Uygulama bu sistemle baştan yazılacak, sürüm **Expo 58** olarak kesinleşti. Depo herkese açık olduğu için GitHub Actions ücretsiz; aşağıdaki ücret hesabı artık geçerli değil. Native deneme `.github/workflows/native.yml` içindedir.

## Karar

- Hareket Reanimated ve Gesture Handler ile yazılır; ikisi de arayüz iş parçacığında çalışır.
- Bileşenler Expo'ya bağlanmaz. Expo'ya özgü paket istemez, düz React Native uygulamasına da kurulur. Tek ayrık yer oynatıcıdır: `@ds/player` telefonda `expo-audio` ve `expo-haptics` ister, kurmayan uygulama sessiz çalışır.
- **Efekt ve titreşimi bileşen çalmaz, an ister.** Çalan `@ds/player` paketidir ve sağlayıcıya tek satırla verilir: [0016](0016-an-ve-oynatici.md).
- **Kelime ve hikâye sesini uygulamanın verdiği çalıcı oynatır.** İki platformda da böyledir. Web'de çalıcı verilmezse tarayıcının `audio` öğesi kullanılır.
- Native modüller eş bağımlılıktır, sürümünü uygulama belirler: Reanimated, Worklets, Gesture Handler, SVG, Lottie ve klavye için `react-native-keyboard-controller`.

## Sürüm neden soruluyor

Her Expo sürümü bu paketleri kendi sabitlediği sürümle getirir. Reanimated da yalnızca belli React Native sürümlerinde çalışır.

| Expo | React Native | React | Reanimated | Gesture Handler |
|---|---|---|---|---|
| 56 | 0.85.3 | 19.2.3 | 4.3.1 | 2.31 |
| 57 | 0.86.3 | 19.2.3 | 4.5.1 | 2.32 |
| **58, güncel** | 0.88.2 | 19.3.0 | 4.7.1 | 3.3 |
| 59, ön sürüm | 0.89.1 | 19.3.0 | 4.8.1 | 3.5 |

Kaynak: her Expo paketinin içindeki `bundledNativeModules.json`, 23 Aralık 2026.

**Kabul edilen aralık (24 Aralık 2026).** Üst sınır da yazılır. Reanimated 4.7 yalnızca React Native 0.86 ile 0.88 arasında ve Worklets 0.13 ile çalışır.

| Paket | Aralık |
|---|---|
| `react-native` | `0.88.x` |
| `react-native-reanimated` | `~4.7.0` |
| `react-native-worklets` | `0.13.x` |

Üçü birlikte yükseltilir. Yeni aralık, kurulu Reanimated'in `compatibility.json` dosyasından okunur. Üst sınır olmayınca npm uyumsuz bir sürümü uyarısız kurar, uygulama açılırken durur.

**En düşük cihaz:** Dört sürüm de en az iOS ve iPadOS 16.4 ister (`Expo.podspec`). Okullarda daha eski iPad varsa bu listeden seçilemez.

**Öneri.** Marka belgeleri bugün mağazada bir uygulama olduğunu yazıyor (`tofygo-marka-tr.md:429` ve `:1800`). O sürecekse onun sürümüne uyulur. Baştan yazılacaksa Expo 58 ile başlanır; güncel kararlı sürüm odur. Expo 59 henüz ön sürüm; getirdiği React Native Web 0.22, Storybook'un desteklediği aralığın (0.19 ile 0.21) dışında.

## Native kanıt nerede üretilecek

React Native Web görünümü kanıt sayılmaz. Bu çalışma ortamında simülatör açılamıyor: sanallaştırma kapalı, macOS yok. Bağlı bir bilgisayar da yok.

| Yol | Ne sağlar | Bedeli |
|---|---|---|
| **GitHub Actions (öneri)** | Android emülatörü, iPhone ve iPad simülatörü | Ücretsiz hesapta ayda 12 dolarlık kullanım: yalnızca Android çalışırsa yaklaşık 2.000, yalnızca iOS çalışırsa yaklaşık 190 dakika |
| Senin bilgisayarın | Simülatör ve gerçek cihaz. En hızlı geri bildirim | Bilgisayarın açık ve bağlı kalmalı; iOS için Mac gerekir |
| Bulut cihaz hizmeti | Gerçek cihaz çeşitliliği | Uygulama dış servise yüklenir, ayrı onay ister |

İş elle ve her pazartesi çalışır, `main`e her gönderimde çalışmaz. Elle başlatırken yalnızca Android ya da yalnızca iPhone seçilebilir: `gh workflow run native.yml -f platform=android`. Biri koşarken öbürünün işi iptal olmaz.

**Ölçülen süreler** (24 Aralık 2026, 120 bileşen; platform başına 619 hikâye, 746 görüntü):

| İş | Android | iPhone |
|---|---|---|
| Derleme | 5 ile 7 dakika, önbelleksiz 12 | 33 ile 39 dakika |
| Tur, üç parça yan yana | 12 ile 17 dakika | 30 ile 34 dakika |
| Dokunma denemesi | 5 ile 7 dakika | 29 dakika |

Bütün çalışma yaklaşık 75 dakika sürer; Android ilk yarım saatte biter, gerisi iPhone'u bekler.

Android'de dördüncü bir parça `overview` hikâyelerini ve örnek ekranları 360 dp genişlikte, yüzde 200 yazıyla çizer (`android-dar/`). Taşan, kesilen ya da üst üste binen yazı orada görünür: turun asıl telefonu 411 dp'dir ve o genişlikte satır bölünmediği için üç taşma turdan geçmişti.

**Mac sırası.** GitHub'ın Mac makineleri ara ara tükeniyor; 15 dakikada makine çıkmazsa GitHub işi iptal eder. Çalışmanın sayfasındaki "Re-run failed jobs" yalnızca iptal olanları yeniden sıraya koyar: biten işler yeniden koşmaz, iPhone görüntüleri Android'inkilerin yanına eklenir.

**Ekran görüntüleri depoda ayrı bir dala konur** (`native-goruntuler`). Actions'ın çıktı dosyaları `*.blob.core.windows.net` adresinden iner ve bu ortamın ağ ayarı orayı kapatıyor. Ayrı dal, ağ izni istemez. Dal `main` ile birleşmez, her çalışmada tek commit olarak baştan yazılır; depo büyümez. Yalnızca bir telefon gezildiyse öbürünün son görüntüleri yerinde kalır; hangi koddan geldiği `sonuc.json` içindeki özette yazar. Görüntüler WebP olarak girer: depoyu kopyalayan herkes bu dalı da indirir. Dal 150 MB'ı geçerse iş düşer.

**Ücret riski.** Hesapta kart kayıtlıysa pay aşılınca ücret kesilir. Bunu durdurmak için GitHub'da bir bütçe açıp "Stop usage when budget limit is reached" seçeneği işaretlenir.

**Sınırı:** Simülatör dokunma hissini, titreşimi ve orta sınıf bir telefonun hızını göstermez. İki deneme gerçek cihaz ister, ikisi de açık duruyor:

- Bir iPhone ve bir Android telefon: ekran okuyucu denemesi ([0004](0004-web-davranis-katmani.md)).
- Bir Android telefon ve bir iPad: saniyede 60 kare ölçümü ve cihaz videosu.

## Denetim

- Kütüphane Expo projesine ve Expo'suz düz React Native projesine npm ile kurulur, örneklerin hepsi tiplenir, Metro iki platform için paketler. Uygulamayı açan deneme Expo uygulamasıyla native iş akışında koşar; düz projede Gradle ve Xcode derlemesi denenmez.
- JavaScript iş parçacığında çalışan hareket lint ile yakalanır.

## Kaynak

[Actions fiyatları](https://docs.github.com/en/billing/reference/actions-runner-pricing), [dahil kullanım ve bütçe](https://docs.github.com/en/billing/reference/product-usage-included), [Actions makineleri](https://docs.github.com/en/actions/reference/runners/github-hosted-runners)
