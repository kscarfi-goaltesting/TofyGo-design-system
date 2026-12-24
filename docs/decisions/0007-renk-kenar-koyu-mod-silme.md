# 0007. Renk: kenarlar, koyu mod ve silme

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

**24 Aralık 2026:** Tonları ve yüksek kontrast değerlerini ben seçtim, son bakış senindir. Beğenmediğin tonu `packages/tokens/tokens/semantic/color.*.json` içinde tek yerde değiştirebilirsin; kontrast yetmezse derleme durur.

## Sorun

Görev dosyasındaki yedi oranı yeniden hesapladım, yedisi de doğru. Hesap üç açık daha gösterdi:

1. Önerilen kenar `#8E74C4` iki açık zeminde yetmiyor: açık lilada 2,94, açık mercanda 2,85. Gereken 3.
2. Dusk `#B596E9` metin, en yüksek koyu yüzeyde 4,28. Küçük yazı için gereken 4,5.
3. Açık modun koyu tonları koyu modda kayboluyor. Night Train zemin 1,00 ile 1,27 arasında, koyu yeşil en çok 2,60, koyu sarı en çok 2,67.

## Karar

Metin açık modda Night Train, koyu modda Morning'dir. Aşağıdaki tonlar yalnızca kenar ve ikon içindir. Sayılar en kötü zemindeki orandır.

| Rol | Açık mod | Koyu mod |
|---|---|---|
| Etkileşimli kenar | **`#8066B4`**, 3,43 | `#9C86CC`, 3,37 |
| Doğru | `#2F6B3B`, açık yeşilde 5,12 | `#57B269`, 4,01 |
| Henüz değil | **`#765E04`**, açık sarıda 5,31 | `#FFD966`, 7,73 |
| Bilgi | Passport, açık lilada 3,88 | Dusk, 4,28 |
| Dolu çubuk ve açık anahtar | Passport; boş kısım `#D7CBF7`, 3,34 | Dusk; boş kısım `#5B4386`, 3,28 |
| Odak halkası, 4 px | Night Train, 9,66 | Street Light, 7,73 |
| Silme butonu | Night Train zemin, beyaz metin, 13,05 | Morning zemin, Night Train metin, 12,10 |

**Yeni tonlar.** `#8066B4` ve `#765E04` markada yok. İlki görev dosyasındaki kenarın biraz koyusu; markanın sekiz açık zemininde ve Street Light üstünde yetiyor. İkincisi Street Light'ın koyusu; adı `yellow-ink`. "Doğru" için markada zaten `green-ink` var. Koyu modun çubuk boşluğu `#5B4386`, marka sitesinin koyu çizgi rengi.

**Koyu yüzeyler** görev dosyasındaki gibi: `#241640`, `#2F1D52`, `#3A2462`, `#4A3175`.

- Yardımcı metin `#D7CBF7`, en az 6,93. Markanın `#5F5180` tonu koyuda okunmaz (en çok 2,35).
- Dusk metin `#4A3175` üstünde yalnızca büyük yazıda kullanılır.
- Komşu iki yüzeyin farkı küçüktür: 1,12 ile 1,24 arası. Açılır katman bu yüzden kenar çizgisi de taşır.
- Durum anlatan yüzey gece ışığında renklenir; durumu yine kenar, ikon ve kelime söyler. **24 Aralık'ta değişti.** İlk kararda bu yüzeyler koyu mor kalıyordu: boş şık ile doğru şık, kâğıt ile yeşil kart aynı görünüyordu.

| Yüzey | Koyu tonu | Kaynağı |
|---|---|---|
| Doğru, yeşil yüzey | `#194829` | City Park |
| Henüz değil, sarı yüzey | `#4F390F` | Street Light |
| Pasaport sayfası, konuşma balonu | `#4E353D` | Paper |
| Mercan yüzey, yalnızca süs | `#5F2840` | Reef |

Tonlar markada yok; markanın rengi geceye çekilerek bulundu. Dev iz bir ton açığıdır. Metin, yardımcı metin ve kontrol kenarı her birinde derleme sırasında ölçülür.

**Odak halkası** markanınkidir: 4 px, 3 px boşlukla. Koyu yüzeyde ve Passport üstünde Street Light olur (Passport üstünde 3,73).

**Silme (`critical`) yeni bir renk almaz.** Çöp kutusu ikonu ve "Sil" fiili taşır. Her zaman ikinci bir onay ister ve yalnızca `adult` ekranında bulunur.

## Rolün yoğunlukları

Bir rol her yoğunlukta bulunmaz. Olmayan ton unutulmuş değildir (24 Aralık'ta yazıldı; canlı hâli Renk sayfasındadır).

| Rol | Kendisi | Basılı | Güçlü | Sakin | En sakin | Olmayan neden yok |
|---|---|---|---|---|---|---|
| `primary` | var | var | var | var | var | Eksiği yok |
| `secondary` | var | var | | | | Kendisi zaten sakindir |
| `neutral` | var | var | var | | | Sakin zemin gerekirse `surface.sunken` kullanılır |
| `accent` | var | var | | | | Ekranda tek ve dolu durur; sakin sarı “henüz değil” gibi okunur |
| `correct` | var | | var | var | | Sonuçtur, basılmaz |
| `not-yet` | var | | var | var | | Sonuçtur, basılmaz |
| `info` | var | | | var | | Sakin bir nottur; güçlenirse doğru cevapla yarışır |
| `critical` | var | var | | var | | Kendisi en güçlü tondur |
| `inverse` | var | | | | | Açık ekrandaki tek koyu parçadır |

## Faz 1'de önerilecekler

Marka bu değerleri vermiyor. Faz 1'de öneririm, DUR 2'de ekran üstünde onaylarsın.

- Açık modda üzerine gelinmiş ve seçili hâl, `critical` butonun basılı tonu, `surface.raised` ve `surface.overlay`.
- Koyu modda ikincil buton, basılı, üzerine gelinmiş, pasif ve seçili hâl.
- Card, Spinner ve TofyStage boyları.

**Yüksek kontrast sonra gelir.** Hedef, metinde 7:1, kenar ve ikonda 4,5:1. Tonlarını Faz 2'de öneririm; onaylayacağın yer o fazın PR'ıdır. Faz 1'de `high` modu vardır ama değerleri `normal` ile aynıdır.

## Değerlendirilen seçenekler

| `critical` için | Sonuç |
|---|---|
| Night Train, ikon ve fiil | **Öneri.** Palet büyümez, 13,05:1 |
| Yeni bir mürdüm tonu, örneğin `#7A1F4B` | Daha belirgin, 9,88:1. Markaya yeni renk ekler |
| Koyulaştırılmış Reef, örneğin `#B4382A` | Kırmızı okunur. Marka hem kırmızıyı hem Reef'in hata rengi olmasını yasaklıyor |

## Renk körlüğü

Fark OKLab'da, 100 ölçeğinde ölçüldü.

- **Protanopi:** açık yeşil ile açık sarı 7,3'ten 4,0'a iner. Bunlar "doğru" ve "henüz değil" zeminleridir. Durumu bu yüzden zemin değil ikon, kelime ve kenar anlatır.
- **Döteranopi:** açık yeşil ile açık mercan 9,6'dan 1,1'e iner. Oyun kartında renk yalnızca süs olur.
- **Tritanopi:** açık yeşil ile açık lila 4,6'ya iner.

Renkli oyun kartı yalnızca oyun seçme ekranında durur. Soru ekranında sarı kart "henüz değil" gibi okunabilir.

## Denetim

Bu sayfadaki bütün sayılar `node docs/olcumler/renk.mjs` ile yeniden hesaplanır.

Kontrast çözücü her modda her gerekli çifti ölçer, biri düşerse derleme durur. Düzeltmeyi önerir, marka rengini kendisi değiştirmez.

**Görülmedi:** Yeni tonlar ve koyu mod henüz bir ekranda denenmedi. Son karar DUR 2'de.
