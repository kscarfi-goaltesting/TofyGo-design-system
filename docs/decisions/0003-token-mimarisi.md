# 0003. Token mimarisi

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

## Sorun

Tek kaynak iki kütüphaneyi, Storybook'u ve Figma'yı besleyecek. Üç mod ekseni var: tema, kitle, kontrast. Bunlar iç içe kullanılabilir ve en yakın olan kazanır. Leeward'da iç içe temada dıştaki kazanmıştı.

## Karar

**Biçim** DTCG 2025.10, önek `--tg-`. Marka dosyası (`TofyGo-degerler.json`) eski biçimde: renk hex yazısı, süre "180ms". Bir betik onu yeni biçime çevirir ve geldiği commit'i yanına yazar. Marka deposuna dokunulmaz.

**Üç katman.** Ham (`ref.passport.500`) → anlamsal (`fill.primary.default`) → bileşen (`button.height.lg`). Ham katmanı yalnızca anlamsal katman okur. Tek istisna ölçüdür (25 Aralık'ta eklendi): yalnızca bir bileşenin olan boy, ham ölçeğe bağlanır (`{ref.size.280}`). Elle yazılmış ölçü derlemeyi durdurur.

**Her token tek eksene bağlıdır.**

| Eksen | Değiştirdiği |
|---|---|
| Tema × kontrast | Yalnızca renk |
| Kitle | Varsayılan kontrol boyu, yazı boyu, satır uzunluğu |

Böylece sekiz ayrı set yerine dört renk ve iki ölçü seti yeter. Bir token hem renk hem kitle ekseninde değişirse derleme durur. Tema ile kontrast aynı eksen sayılır.

**Kitle bileşenin boyunu küçültmez.** `xs`-`xl` tablosu ve boşluklar iki kitlede aynıdır. `size` verilmeyen bileşen `default` takımını okur; onu kitle belirler ([0006](0006-yazi-ve-boyut.md)). Bileşen kodu hangi kitlede olduğunu bilmez.

**Üç uzantı, DTCG'nin bilmediğini söyler** (24 Aralık'ta eklendi). Üçü de grubun ya da token'ın `$extensions` alanında durur.

| Uzantı | Ne der | Sonucu |
|---|---|---|
| `ds.default-size` | Bu grupta `size` verilmezse geçerli boy vardır. Değeri `default-size` altındaki addır: `"button"`, `"row"`, `"navigation"` | Derleme bir `default` takımı daha yazar; boyunu iki kitlenin `default-size.<ad>` token'ı söyler |
| `ds.with-text` | İçinde yazı duran bir genişliktir, yazıyla büyür | CSS'e `rem` yazılır. Native'de düz sayı kalır, bileşen `fontScale` ile çarpar |
| `ds.platform` | Grup yalnızca native'dedir: `PullToRefresh`, `SwipeActions`, `KeyboardAwareForm` | CSS'e yazılmaz, web hiç kullanmadığı değişkeni indirmez |

`with-text` yalnızca yazının sığması gereken en ve en küçük en içindir. Boşluk, köşe ve ikon yazıyla büyümez.

**CSS'te her eksenin kendi anahtarı vardır.** Değer, her mod sınırında bu anahtarlardan yeniden hesaplanır. Bileşen tokenı da aynı sınırlarda yeniden bildirilir.

**Kökte üç eksenin de varsayılanı yazılır:** `light`, `normal`, `child`. Yazılmazsa, uygulama bir ekseni belirtmediğinde renk kaybolur.

**Açılan katman modunu taşır.** Dialog, Popover ve Select listesi sayfanın sonuna taşınır, içinden açıldığı bölümün modunu kaybeder. Bu yüzden tetikleyicinin üç modu da katmana yazılır. Leeward'da koyu bölümden açılan Dialog açık renkte geliyor.

**Işıklı parça** (24 Aralık'ta eklendi). Koyu temada da açık temanın renklerini taşıyan karttır; hangileri olduğu [0007](0007-renk-kenar-koyu-mod-silme.md)'dedir. Web'de parça `data-lit` alır: tema anahtarı o öğede açığa döner, kontrast ve kitle dıştakinden sürer. Native'de aynı işi `internal/lit.tsx` yapar.

Tek ayrık değer odak halkasıdır (`border.focus`). Halka kartın dışında, çevrenin zemininde çizilir; bu yüzden kartın kendisi dıştaki halkayı, içindekiler açık temanınkini okur. 400 rozetin hepsi ışıklıyken stil hesabı en çok 1 ms uzadı (Chromium, yavaşlatılmamış işlemci).

**Derleyici Terrazzo.** İki aday aynı küçük token setiyle, tema ve kitle modlarında denendi:

| | Terrazzo 2.11.0 | Style Dictionary 5.8.1 |
|---|---|---|
| DTCG 2025.10 mod dosyası (`resolver`) | Okuyor, bütün mod birleşimlerini veriyor | Sıfır token okudu, uyarı vermeden boş CSS yazdı |
| Birden çok mod ekseni | Tek derleme | Her birleşim için ayrı derleme |
| Lisans | MIT | Apache-2.0 |
| npm'de yayın yetkisi olan kişi | 1 | 3 |

Leeward'da ölçüleri 16 kat küçülten hata, Style Dictionary dönüştürücüsünün iki kez çalışmasından çıkmıştı. Terrazzo'nun zayıf yanı tek kişiye bağlı olması. Bunu iki şey dengeliyor: kaynak standart biçimde kalır, CSS ve native yazıcısı bizim kodumuzdur. Derleyici gerekirse değişir.

## Neden bu CSS yolu

Aynı yerleşimler, sistem açıkken ve koyuyken ayrı denendi (Chromium 159). Kök üç ekseni de yazar, içinde iki ya da üç katman daha vardır.

| Teknik | İki iç katman, 31.104 deneme | Üç iç katman, 20.736 deneme |
|---|---|---|
| Birleşim seçicileri, bileşen tokenı yalnızca kökte | 25.504 yanlış | 14.688 yanlış |
| Birleşim seçicileri, bileşen tokenı her sınırda | 9.864 | 7.980 |
| Aynısı, tek öğedeki iki öznitelik öncelikli | 2.160 | 2.424 |
| Aynısı, üç basamaklı seçicilerle | 0 | 1.008 |
| `light-dark()` işlevi | **0** | **0** |
| Bağımsız anahtarlar | **0** | **0** |

Birleşim seçicileri de düzeltilebiliyor. Ama her yeni iç katman yeni seçici istiyor; anahtarlar istemiyor.

`light-dark()` daha kısa, ama iPadOS 17.5 ister. Okullarda hangi cihazların olduğunu bilmiyoruz, bu yüzden bağımsız anahtarlar seçildi. Yalnızca CSS değişkeni isterler; Safari'de 9.1'den beri vardır.

**Boyut da bunu destekliyor.** Leeward'ın gerçek token'ları üç yolla yazıldı (gzip): birleşimler 15,5 KB, `light-dark()` 8,9 KB, bağımsız anahtarlar 8,7 KB. Sınırımız 15 KB.

Kök bir ekseni yazmayınca ne olduğu da denendi: varsayılan yokken 2.592 denemenin 672'si yanlış, 432'sinde renk hiç yok. Varsayılanla ikisi de 0.

Deney: `docs/olcumler/ic-ice-mod.mjs`. Deney yalnızca Chromium'da koştu. Kurulan sistemin mod testleri her gönderimde Firefox ve WebKit'te de koşar ("Öbür tarayıcılar" iş akışı). Yöntem `--tg-d: ;` içindeki boşluğa dayanır; derleme o boşluğu silmemelidir.

## Native

Aynı adlar `AppProvider` ve `useTokens()` ile gelir. Görev dosyasındaki `ThemeProvider` adı değişti: aynı sağlayıcı temanın yanında dili, sesi ve titreşimi de taşır. En yakın sağlayıcı kazanır. Değerler derlemede hazır nesneye çevrilir; çalışırken hesap yapılmaz.

## Denetim

- Yukarıdaki denemeler test olarak kalır.
- Her açılır bileşen, ters modlu bir kabın içinden açılıp rengi ölçülür.
- Aynı adlı iki token grubu derlemeyi durdurur.
- `ref.passport.500` değişince web, native, Storybook ve Figma çıktısının birlikte değiştiği testle kanıtlanır.
- Derlenmiş ölçü kaynakla karşılaştırılır.
- Denetlenen renk çifti sayısı beklenen sayıya eşit değilse derleme durur.
