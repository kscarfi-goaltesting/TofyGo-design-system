# 0014. Kırmızı: yetişkinin silme işi ve hatası

**Durum:** Geçerli (25 Aralık 2026). Kararı kullanıcı verdi: "sistemde kırmızı danger olacak." [0007](0007-renk-kenar-koyu-mod-silme.md) kaydının silme bölümünün yerine geçer.

## Sorun

Silme rolü mor çiziliyordu ve adı `critical` idi. Ana buton da mor olduğu için geri alınamayan iş ilk bakışta sıradan bir iş gibi duruyordu. Yetişkinin formundaki hata ise çocuğun "henüz değil" sarısını taşıyordu: aynı renk iki ayrı şey söylüyordu.

## Karar

Rolün tek adı `danger`, rengi kırmızıdır.

| Ne | Rol | Kim görür |
|---|---|---|
| Silme, hesap kapatma, geri alınamayan her iş | `danger` | Yetişkin |
| Geçersiz alan, başarısız yükleme, kaydedilemeyen değişiklik, ödeme hatası | `danger` | Yetişkin |
| Çocuğun yanlış cevabı ve eksik bıraktığı yer | `not-yet`, sarı | Çocuk |

Çocuk ekranında `danger` geliştirme modunda uyarı verir. Yetişkin formunda `not-yet` kullanan da uyarı alır.

## Tonlar

Kırmızılar ham katmanda `ref.red.*` olarak durur ve markanındır. Oranlar derlemenin ölçtüğü değerlerdir, her satırda en kötü zemin yazılır.

| Token | Açık | Oran | Koyu | Oran |
|---|---|---|---|---|
| `fill.danger.default`, üstündeki yazı | `#C62838`, beyaz | 5,58 | `#FF8E93`, Night Train | 5,93 |
| `fill.danger.subtle`, üstündeki yazı | `#FFE4E3`, Night Train | 10,85 | `#5E2145`, Morning | 10,94 |
| `text.danger` | `#A31C2F` | 6,32 | `#FF8E93` | 4,80 |
| `border.danger`, `icon.danger` | `#C62838` | 4,64 | `#FF8E93` | 4,80 |
| Yüksek kontrastta metin | `#7A1424` | 8,94 | `#FFCFD0` | 7,59 |

Basılı butonun yazısı da ölçülür: açıkta `#A31C2F`, koyuda `#FFB3B6`. Yeni çiftlerle ölçüm sayısı 1010'dan 1122'ye çıktı.

- **Açık kırmızı zemin tek başına durmaz.** `fill.danger.subtle` beyaz karttan zor ayrılır, bu yüzden hep `border.danger` ile çizilir.
- **Silen satırın basılı zemini ayrıdır.** Koyu temada kırmızı yazı menünün lila basılı zemininde 3,68'de kalıyordu. O satır `option.danger-pressed` kullanır.
- **Reef hata rengi değildir.** Oyun kartının mercanı süs olarak kalır.

## Kurallar

1. **Renk yalnız kalmaz.** Kırmızının yanında ikon ve kelime vardır. İkonsuz `danger` buton, cümlesiz `danger` alan geliştiriciyi uyarır. Yazısı görünmeyen `IconButton`'un `danger` görünüşü yoktur: çöp kutusu neyin sileceğini söylemez.
2. **Buton ne sileceğini söyler:** "Delete class 4B". Yalnızca "Delete" yazan butonu lint yakalar. Kaydırınca çıkan iş ve menü satırı için de geçerlidir: "Delete report".
3. **Onayda odak güvenli seçenektedir.** Enter'a basan yanlışlıkla silmez.
4. **Geri alınabilen işte onay sorulmaz,** iş yapılır ve "Bring it back" sunulur.
5. **Ekranda en çok bir dolu kırmızı buton durur.** Satırdaki silme işi menüdedir ya da yalnızca yazısı kırmızıdır.
6. **Titreme ve parlama yok.** Hata yerinde belirir.
7. **Koyu ve canlı zeminde hata, yazının rengindedir.** Kırmızı mor ve turuncu zeminde okunmaz. Orada sözü ikon ile cümle taşır.

## Değerlendirilen seçenekler

| Seçenek | Sonuç |
|---|---|
| Night Train zemin, ikon ve fiil (0007) | Bırakıldı. Ana butondan yalnızca koyuluğuyla ayrılıyordu |
| `critical` adını yaşatıp rengini değiştirmek | Yapılmadı. İki ad kalırsa hangisinin doğru olduğu her seferinde sorulur |
| Çocuğa da kırmızı göstermek | Yapılmadı. Çocuk ekranında baskı dili yok; yanlış, yolun bir parçasıdır |

## Denetim

- Kontrast çözücü her derlemede, her markada ölçer. Biri düşerse derleme durur.
- Lint, token dışında yazılan kırmızıyı kendi iletisiyle yakalar ve doğru token'ı söyler.
- Marka denetçisi her ekran görüntüsünde dolu kırmızı butonları sayar, ikincisinde düşer.
