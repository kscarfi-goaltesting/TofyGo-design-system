# 0024. Figma dosyası

**Durum:** Geçerli (29 Aralık 2026). İzni kullanıcı verdi: "Yalnızca "TofyGo Design System" adlı Figma dosyasına yazmana izin veriyorum."

## Karar

Tasarım sistemi [TofyGo Design System](https://www.figma.com/design/grURP89Sm9AsoXhiaTFf08) adlı tek Figma dosyasına aktarılır. `CLAUDE.md` içindeki "dış servise dosya yükleme yok" kuralı yalnızca bu dosya için kalkar.

- Kaynak depodur. Figma'daki her değer ve metin `scripts/figma/` betikleriyle depodan üretilir, elle yazılmaz.
- Akış tek yönlüdür: depodan Figma'ya. Sürekli eşitleme, CI ve Figma'dan koda akış yoktur.
- Yalnızca TofyGo markası gider. Deneme markaları gitmez.
- Kütüphaneyi kullanıcı yayımlar.
- Kullanıcının dosyaya eklediği hiçbir şey silinmez.

## Token çıktısı neden değişti

`figma.json` artık Figma'nın kendi birimleriyle yazılır: süre saniye, saydamlık yüzde, satır aralığı piksel. Token'ların kaynak değeri değişmedi.

- Süre ve eğri Figma'da değişken olabiliyor. Bir hareket token'ı üç değişken olur: süre, gecikme, eğri.
- Yalnızca açık ve koyu mod yazılır. Yetişkinin değeri açıklamadadır, yazı stillerinde iki kitle de vardır.
- Bileşen katmanındaki yazı token'ı değişken olmaz. Gösterdiği anlamsal yazının stili kullanılır.

Uygulamanın planı, denemelerin sonucu ve Figma'nın yapamadıkları [PLAN.md](../figma/PLAN.md) dosyasındadır.
