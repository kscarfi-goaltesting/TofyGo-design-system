# 0005. Native teknoloji ve kanıt

**Durum:** Öneri. Sürüm ve deneme yeri yanıtını bekliyor · 23 Aralık 2026

## Karar

- Hareket Reanimated ve Gesture Handler ile yazılır; ikisi de arayüz iş parçacığında çalışır.
- Kütüphane Expo'ya bağlanmaz. Expo'ya özgü paket istemez, düz React Native uygulamasına da kurulur.
- Ses ve titreşim kütüphanede çalınmaz. `onSound` ve `onHaptic` uygulamaya haber verir, çalan uygulamadır.
- Native modüller (Reanimated, Gesture Handler, SVG, Lottie) eş bağımlılıktır; sürümünü uygulama belirler.

## Sürüm neden soruluyor

Her Expo sürümü bu paketleri kendi sabitlediği sürümle getirir. Reanimated da yalnızca belli React Native sürümlerinde çalışır.

| Expo | React Native | React | Reanimated | Gesture Handler |
|---|---|---|---|---|
| 56 | 0.85.3 | 19.2.3 | 4.3.1 | 2.31 |
| 57 | 0.86.3 | 19.2.3 | 4.5.1 | 2.32 |
| **58, güncel** | 0.88.2 | 19.3.0 | 4.7.1 | 3.3 |
| 59, ön sürüm | 0.89.1 | 19.3.0 | 4.8.1 | 3.5 |

Kaynak: her Expo paketinin içindeki `bundledNativeModules.json`, 23 Aralık 2026.

**Öneri: Expo 58.** Güncel kararlı sürüm. Expo 59 henüz ön sürüm; getirdiği React Native Web 0.22, Storybook'un desteklediği aralığın (0.19 ile 0.21) dışında. Uygulama zaten varsa onun sürümüne uyulur, öneri düşer.

## Native kanıt nerede üretilecek

React Native Web görünümü kanıt sayılmaz. Bu çalışma ortamında telefon benzetici açılamıyor: sanallaştırma kapalı, macOS yok. Bağlı bir bilgisayar da yok.

| Yol | Ne sağlar | Bedeli |
|---|---|---|
| **GitHub Actions (öneri)** | Android benzetici ve iPhone/iPad simülatörü. Ekran görüntüsünü buradan açıp bakabilirim | Ücretsiz hesapta ayda 12 dolarlık kullanım: yalnızca Android çalışırsa yaklaşık 2.000, yalnızca iOS çalışırsa yaklaşık 190 dakika |
| Senin bilgisayarın | Simülatör ve gerçek cihaz. En hızlı geri bildirim | Bilgisayarın açık ve bağlı kalmalı; iOS için Mac gerekir |
| Bulut cihaz hizmeti | Gerçek cihaz çeşitliliği | Uygulama dış servise yüklenir, ayrı onay ister |

Öneri ayrıntısı: Android her PR'da, iOS yalnızca faz sonunda çalışır. Böylece ücretsiz pay aşılmaz. Pay dolarsa ve hesapta ödeme yöntemi yoksa çalışma durur, ücret çıkmaz.

**Sınırı:** Benzetici dokunma hissini, titreşimi ve orta sınıf bir telefonun hızını göstermez. Saniyede 60 kare ölçümü ve cihaz videosu gerçek bir Android telefon ve iPad ister (Faz 5).

## Denetim

- Kütüphane hem Expo hem düz React Native örnek uygulamasına kurulup derlenir.
- JavaScript iş parçacığında çalışan hareket lint ile yakalanır.

## Kaynak

[Actions fiyatları](https://docs.github.com/en/billing/reference/actions-runner-pricing), [dahil kullanım](https://docs.github.com/en/billing/reference/product-usage-included), [Actions makineleri](https://docs.github.com/en/actions/reference/runners/github-hosted-runners)
