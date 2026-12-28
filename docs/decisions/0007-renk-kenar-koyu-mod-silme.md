# 0007. Renk: kenarlar, koyu mod ve silme

**Durum:** Geçerli (23 Aralık 2026). Silme bölümünün yerine 25 Aralık'ta [0014](0014-kirmizi-danger.md) geçti: rolün adı `danger`, rengi kırmızıdır. Aşağıdaki `critical` satırları o günün kaydıdır.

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

**Oda kararır, kart ışıklı kalır (24 Aralık).** Sarı, yeşil, mercan ve kâğıt karartılınca çamura dönüyordu; bağımsız tasarım eleştirisi bunu en zayıf yerlerden biri saydı. Kural artık şudur:

| Ne | Koyu temada |
|---|---|
| Ekranın zemini, kart, panel, boş şık | Gece tonları |
| `paper`, `sun`, `mint`, `coral` tonunda kart; oyun kartı; kelime kartının iki yüzü; konuşma balonu; şehir penceresi | Işıklı: zemini, yazısı, ikonu ve butonu açık temanındır |
| Sonuçlanan parça: doğru, gösterilen, henüz değil | Işıklı: `#C8F0D0` ya da `#FFECB3`, yazısı Night Train |
| Sırası gelmemiş oyun kartı | Gece tonu: ışığı yanmamıştır |
| Aynı dört tonun tam ekranı (`Surface fill`) | Gece: geniş ve parlak alan gözü yorar |

- Işıklı kart gece zeminiyle en az 3:1 ayrılır, derlemede ölçülür.
- Odak halkası kartın dışında çizilir. Rengi kartın değil, çevrenin temasınındır.
- Markada olmayan dört koyu ton (`#194829`, `#4F390F`, `#4E353D`, `#5F2840`) silindi. Palete raporun ikincil çubuğu için tek ton eklendi: `#876EBA`.
- Nasıl yapıldığı: [0003](0003-token-mimarisi.md), “Işıklı parça”.

**Kelime çizimi beyazda durmaz (24 Aralık).** Kitteki çizimlerin kenarı ve bazı parçaları krem: anahtarın halkası, çayın buharı, dondurmanın bir topu. Krem beyazda 1,1:1 kalıyor ve parça eksik çizilmiş gibi görünüyordu. Çizim değişmez; beyaz kartta arkasına `surface.picture` tonunda yuvarlak bir leke gelir. Renkli kartta gerekmez.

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
| `inverse` | var | var | | | | Açık ekrandaki tek koyu parçadır; Passport yüzeyinde ana butonun dolgusudur |

**Passport yüzeyinde ana buton ters dolgu alır (24 Aralık).** Butonun kendi moru bu zemine karşı 2,11'de kalıyordu, sınırımız 3. Dolgu beyaza yakındır, yazısı koyudur. Ana dolgunun her yüzeye kontrastı artık derlemede ölçülür. Street Light butonu (`accent`) yine ekrandaki tek sarı alan olarak durur.

## Markanın vermediği değerler

Marka kitabı bunları vermiyor, ben seçtim:

| Ne | Açık | Koyu |
|---|---|---|
| Ana buton, basılı | `#7345C4` | `#A98AE0` |
| İkincil buton, basılı | `#D7CBF7` | `#6B529B` |
| Silme butonu, basılı | `#241640` | `#D7CBF7` |
| Kontrol kenarı | `#8066B4` | `#9C86CC` |
| Seçili yüzey | `#EFE8FB` | `#4A3175` |
| Kart ve açılan panel | `#FFFFFF` | `#2F1D52`, `#3A2462` |

**Yüksek kontrast ayrı değerler taşır.** Metin en az 7:1, büyük yazı, kenar ve ikon en az 4,5:1. Eşikler `packages/tokens/tokens/contrast.json` içindedir. Bütün modlarda 1010 çift her derlemede ölçülür; biri yetmezse derleme durur.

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

Yeni tonlar ve koyu mod bütün bileşenlerde ve örnek ekranlarda çizilir; görsel karşılaştırma iki temada da koşar.
