# 0006. Yazı ve boyut

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

## Sorun

Birkaç ölçü için iki ayrı değer var. Token tek değer ister.

| Konu | Bir yerde | Başka yerde |
|---|---|---|
| Başlık ağırlığı | "ExtraBold 800 yalnızca 72 px üstü" (`tofygo-marka-tr.md:426`) | 36 px'lik büyük başlıkta 800 (`:446`) |
| Başlık satır aralığı | "Türkçe başlıkta satır aralığı en az 1,1" (`:460`) | Büyük başlıkta 1,0 (`:446`), değer dosyasında 1,05 |
| Başlık boyu | Uygulamada 36, 28, 22 px (`:446-448`) | Web'de 64, 44, 28 px |
| Soru ve buton yazısı | Uygulamada 20 px (`:450`) | Web'de 18 px |
| Şık ve giriş alanı köşesi | Markada 16 px (`tofygo-tasarim-sistemi-tr.md:13`) | Görev dosyasında `lg` 20, `xl` 24 px |
| Boşluk | 8'in katı (`:244`) | Butonun yan boşluğu 28 px (`:229`) |

İlki gerçek bir çelişki. Öbürleri dil, platform ya da belge ayrımı.

## Karar

- **Başlık hep 700.** Arayüzde 72 px'i geçen yazı yok. 800 ağırlığı pakete girmez.
- **Başlık satır aralığı en az 1,1.** Türkçenin alt sınırı İngilizcede de uygulanır; dil değişince satır zıplamaz.
- **Başlık boyu kabın genişliğine bağlıdır.** 840 px'ten dar kapta 36, 28, 22 px; geniş kapta 64, 44, 28 px. `adult` her genişlikte dar takımı kullanır, çünkü panelde yer rapora kalmalı.
- **Şık ve buton yazısı kitleye bağlıdır, platforma değil.** `child` 20 px, `adult` 18 px. Çocuk aynı şıkkı telefonda da tarayıcıda da aynı boyda görür. Soru cümlesi şıktan büyüktür ve kabın genişliğine bakar.
- **Şık ve giriş alanının köşesi 16 px'i geçmez.** `xs` 12, `sm` 14, `md` ve üstü 16 px. Buton görev dosyasındaki tabloyu izler: 12, 14, 16, 20, 24.
- **Boşluk 8'in katıdır.** 4, 12, 20 ve 28 yalnızca bir kontrolün içinde kullanılır. Örnek: butonun 28 px yan boşluğu.
- **İki ölçek var** (24 Aralık 2026). `space` parçaların arasıdır: 8, 16, 24, 32, 48, 64. `inner` parçanın kendi içidir, dolgu ve aralık: 4, 8, 12, 16, 20. Bileşen tokenı bu ikisinden okur; yalnızca o bileşene özgü ölçü sayı olarak kalır. Ortak basamak tek yerden değişir.
- **Satır uzunluğu** `child` için en fazla 45 karakter (`tofygo-marka-tr.md:1772`), `adult` için 680 px (`:1377`).
- **Dokunma alanı 48 px.** `xs` ve `sm` kontrollerin görünmeyen alanı 48 px'e tamamlanır ve komşuyla çakışmaz. Bu yüzden aralarındaki boşluk her ekranda `xs` için 24, `sm` için 16 px'tir (48 px alan + 8 px ara). `md` ve üstünde görünen boy zaten 48 px'tir, 8 px yeter. Alt gezinme çubuğunda öğelerin arası da 8 px'tir. Çubuğun yan payı 8 px'tir, 320 px telefonda 0'a iner: yer öğelerin arasından değil kenardan alınır.
- **Bilerek bitişik duranlar.** Tek parça bir nesnenin parçaları arasında 8 px aranmaz; komşuya kayan parmak orada hiçbir şeyi bozmaz. Liste ve nedenleri `scripts/lib/joined.ts` içindedir, denetim onu okur:
  - SegmentedControl, LanguageSwitch, ThemeSwitch, Tabs: tek şeritte kayan tek seçim.
  - Açılan listelerin satırları, Table'ın sütun başlıkları.
  - Calendar'ın günleri: haftanın yedi günü 390 px ekrana 48 pikselle ancak bitişik sığar.
  - Yazı alanının içindeki düğme; silinebilir Chip'in, kartın ve satırın ikinci işi.

## Kitlenin değiştirdiği

`size` verilmezse geçerli olan boy budur. Yükseklik tablosu ve boşluklar iki kitlede de aynıdır. Köşede şık ve giriş alanı için yukarıdaki 16 px sınırı geçerlidir.

| | `child` | `adult` |
|---|---|---|
| Button ve IconButton | `lg`, 56 px | `md`, 48 px |
| Giriş alanı, Select, SegmentedControl | `md`, 48 px | `md`, 48 px |
| AnswerOption | `lg`, 56 px | Kullanılmaz |
| Şık ve buton yazısı | 20 px | 18 px |
| Soru cümlesi | 28 px, 600 px ve daha geniş kapta 36 px | 22 px, geniş kapta 28 px |
| Başlık takımı | Kabın genişliğine göre | Her genişlikte dar takım |
| Satır uzunluğu | 45 karakter | 680 px |

## Fontlar

Baloo 2 yalnızca 700, Atkinson Hyperlegible Next 400 ve 700. İngilizce, Türkçe ve Batı Avrupa harfleri, `font-display: swap`. Üç dosya WOFF2 olarak toplam 42,3 KB. Bütçe 55 KB.

Eski Atkinson'da tek parça İ harfi yok. Bu yüzden yalnızca "Next" sürümü kullanılır. Marka kitinin hazır CSS'i kullanılmaz; gerekmeyen ağırlık ve harfleri de yükler.

## Denetim

- Derlenmiş ölçü kaynakla karşılaştırılır. Leeward'da ölçüler iki kez dönüştürülüp 16 kat küçülmüştü.
- Aynı boydaki Button, TextField, Select ve SegmentedControl'ün yüksekliği piksel piksel karşılaştırılır.
- Dokunma alanlarının çakışmadığı ve aralarında 8 px kaldığı, nokta nokta ölçülür. Leeward'da belge 44 px yazıyordu, takvim günü 40 px çıktı.
