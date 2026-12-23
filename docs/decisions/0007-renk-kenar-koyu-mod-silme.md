# 0007. Renk: kenarlar, koyu mod ve silme

**Durum:** Öneri. Yeni tonlar marka kararıdır; DUR 1'de yön, DUR 2'de ekran üstünde son onay · 23 Aralık 2026

## Sorun

Görev dosyasındaki yedi oranı yeniden hesapladım, yedisi de doğru. Hesap iki açık daha gösterdi: önerilen kenar üç açık zeminde yetmiyor, Dusk metin en yüksek koyu yüzeyde küçük yazı için yetmiyor.

| Çift | Oran | Gereken |
|---|---|---|
| Önerilen kenar `#8E74C4`, açık lila `#D7CBF7` üstünde | 2,53 | 3 |
| Aynı kenar, açık lila `#E3DDFC` üstünde | 2,94 | 3 |
| Aynı kenar, açık mercan `#FFD4CC` üstünde | 2,85 | 3 |
| Dusk `#B596E9` metin, en yüksek koyu yüzey `#4A3175` üstünde | 4,28 | 4,5 |

## Karar

**Etkileşimli kenar `#8066B4`.** Aynı rengin biraz koyusu. Markanın dokuz açık zemininin hepsinde en az 3,08:1. Tek kenar tonu yeter, zemine göre seçim gerekmez.

**"Henüz değil" için `#765E04`.** Street Light'ın koyusu; adı `yellow-ink`. Açık sarıda 5,31, Street Light üstünde 4,56, beyazda 6,23. Kenar, ikon ve metin aynı tonu kullanır. "Doğru" için markada zaten `green-ink` var: `#2F6B3B`, açık yeşilde 5,12.

**Koyu mod** görev dosyasındaki öneriyle başlar:

- Yüzeyler `#241640`, `#2F1D52`, `#3A2462`, `#4A3175`. Kenar `#9C86CC`, dördünde de en az 3,37.
- Yardımcı metin `#D7CBF7`, dördünde de en az 6,93. Markanın `#5F5180` tonu koyuda okunmaz (en çok 2,35).
- Dusk metin `#4A3175` üstünde yalnızca büyük yazıda kullanılır.
- Komşu iki yüzey arasındaki fark küçüktür: 1,12 ile 1,24 arası. Açılır katman bu yüzden yalnızca renkle ayrılmaz, kenar çizgisi de taşır.

**Silme (`critical`) yeni bir renk almaz.** Açık modda Night Train zemin, beyaz metin, çöp kutusu ikonu ve açık bir fiil: "Sil". Her zaman ikinci bir onay adımı ister ve yalnızca `adult` ekranında bulunur.

## Değerlendirilen seçenekler

| `critical` için | Sonuç |
|---|---|
| Night Train, ikon ve fiil | **Öneri.** Palet büyümez, 13,05:1 |
| Yeni bir mürdüm tonu, örneğin `#7A1F4B` | Daha belirgin, 9,88:1. Markaya yeni renk ekler |
| Koyulaştırılmış Reef, örneğin `#B4382A` | Kırmızı okunur. Marka hem kırmızıyı hem Reef'in hata rengi olmasını yasaklıyor |

## Renk körlüğü

Döteranopi benzetiminde açık yeşil ile açık mercan arasındaki fark 9,6'dan 1,1'e iner (OKLab, 100 ölçeği). Tritanopide açık yeşil ile açık lila da yaklaşır: 4,6. Oyun kartında renk yalnızca süs olur.

## Denetim

Bu sayfadaki bütün sayılar `node docs/olcumler/renk.mjs` ile yeniden hesaplanır.

Kontrast çözücü her modda her gerekli çifti ölçer, biri düşerse derleme durur. Düzeltmeyi önerir, marka rengini kendisi değiştirmez.
