# 0006. Yazı ve boyut

**Durum:** Öneri, DUR 1 onayı bekliyor · 23 Aralık 2026

## Sorun

Marka belgeleri birkaç ölçüde iki ayrı değer veriyor. Token tek değer ister.

| Konu | Bir yerde | Başka yerde |
|---|---|---|
| Başlık ağırlığı | "ExtraBold 800 yalnızca 72 px üstü" (`tofygo-marka-tr.md:426`) | Büyük başlık 36 px'te 800 (`:446`), token `title-weight: 800` |
| Başlık satır aralığı | "Türkçe başlıkta en az 1,1" (`:460`) | Büyük başlıkta 1,0 (`:446`) |
| Soru ve buton yazısı | Uygulamada 20 px | Web'de 18 px, buton tarifinde 18 px |
| Boşluk | "Multiples of 8" | Görev dosyasında `ref.space.4` ve 32 px yüksek yetişkin kontrolü |

## Karar

- **Başlık hep 700.** Arayüzde 72 px'i geçen yazı yok. 800 ağırlığı pakete girmez.
- **Başlık satır aralığı en az 1,1.** İki dilde de aynı değer; dil değişince satır zıplamaz.
- **Soru ve buton yazısı kitleye bağlıdır, platforma değil.** `child` 20 px, `adult` 18 px. Çocuk aynı soruyu telefonda da tarayıcıda da aynı boyda görür.
- **Boşluk 8'in katıdır.** Tek istisna 4 ve 12: yalnızca `adult` modunun `xs` ve `sm` kontrollerinde.
- **Dokunma alanı 48 px.** `xs` ve `sm` kontrollerin görünmeyen alanı 48 px'e tamamlanır ve komşuyla çakışmaz. Bu yüzden dokunmatik ekranda aralarındaki boşluk `xs` için 24, `sm` için 16 px olur (48 px alan + 8 px ara). Fareyle kullanılan ekranda aralık 8 px'e iner.

## Fontlar

Baloo 2 yalnızca 700, Atkinson Hyperlegible Next 400 ve 700. Latin ve Türkçe harf, `font-display: swap`. Üç dosya küçültülünce toplam yaklaşık 39 KB (ilk deneme, Faz 2'de kesinleşir).

Eski Atkinson'da tek parça İ harfi yok. Bu yüzden yalnızca "Next" sürümü kullanılır.

## Denetim

- Derlenmiş ölçü kaynakla karşılaştırılır. Leeward'da ölçüler iki kez dönüştürülüp 16 kat küçülmüştü.
- Aynı boydaki Button, TextField, Select ve SegmentedControl'ün yüksekliği piksel piksel karşılaştırılır.
- Dokunma alanlarının çakışmadığı ve aralarında 8 px kaldığı ölçülür.
