# 0003. Token mimarisi

**Durum:** Öneri, DUR 1 onayı bekliyor · 23 Aralık 2026

## Sorun

Tek kaynak iki kütüphaneyi, Storybook'u ve Figma'yı besleyecek. Üç mod ekseni var: tema, kitle, kontrast. Bunlar iç içe kullanılabilir ve en yakın olan kazanır. Leeward'da iç içe temada dıştaki kazanmıştı.

## Karar

**Biçim** DTCG 2025.10, önek `--tg-`. Marka dosyası (`TofyGo-degerler.json`) eski biçimde: renk hex yazısı, süre "180ms". Bir betik onu yeni biçime çevirir ve geldiği commit'i yanına yazar. Marka deposuna dokunulmaz.

**Üç katman.** Ham (`ref.passport.500`) → anlamsal (`fill.primary.default`) → bileşen (`button.height.lg`). Ham katmanı yalnızca anlamsal katman okur.

**Her token tek eksene bağlıdır.**

| Eksen | Değiştirdiği |
|---|---|
| Tema × kontrast | Yalnızca renk |
| Kitle | Yazı boyu, boşluk, yükseklik, köşe |

Böylece sekiz ayrı set yerine dört renk ve iki ölçü seti yeter. Bir token iki eksende birden değişirse derleme durur.

**CSS'te her eksenin kendi anahtarı vardır.** Değer, her mod sınırında bu anahtarlardan yeniden hesaplanır. Bileşen tokenı da aynı sınırlarda yeniden bildirilir.

**Derleyici Terrazzo.** İki aday aynı küçük token setiyle, tema ve kitle modlarında denendi:

| | Terrazzo 2.11.0 | Style Dictionary 5.8.1 |
|---|---|---|
| DTCG 2025.10 mod dosyası (`resolver`) | Okuyor, bütün mod birleşimlerini veriyor | Sıfır token okudu, uyarı vermeden boş CSS yazdı |
| Birden çok mod ekseni | Tek derleme | Her birleşim için ayrı derleme |
| Lisans | MIT | Apache-2.0 |
| npm'de yayın yetkisi olan kişi | 1 | 3 |

Leeward'da ölçüleri 16 kat küçülten hata, Style Dictionary dönüştürücüsünün iki kez çalışmasından çıkmıştı. Terrazzo'nun zayıf yanı tek kişiye bağlı olması. Bunu iki şey dengeliyor: kaynak standart biçimde kalır, CSS ve native yazıcısı bizim kodumuzdur. Derleyici gerekirse değişir.

## Neden bu CSS yolu

Kök 12 modun birinde (tema `light`, `dark`, `auto` × kontrast × kitle), içinde iki katman daha: 15.552 yerleşim. Hepsi, sistem açıkken ve koyuyken ayrı denendi: toplam 31.104 deneme (Chromium 159).

| Teknik | Yanlış mod |
|---|---|
| Birleşim seçicileri, bileşen tokenı yalnızca kökte | 25.504 |
| Birleşim seçicileri, bileşen tokenı her sınırda | 9.864 |
| Bağımsız anahtarlar | **0** |
| `light-dark()` işlevi | **0** |

Bağımsız anahtarlar seçildi. CSS değişkeni destekleyen her tarayıcıda çalışır. `light-dark()` daha kısa ama iPadOS 17.5 ister; okuldaki eski iPad'ler dışarıda kalır.

Deney: `docs/olcumler/ic-ice-mod.mjs`. Safari ve Firefox'ta denenmedi, Faz 1'de denenecek.

## Native

Aynı adlar `ThemeProvider` ve `useTokens()` ile gelir. En yakın sağlayıcı kazanır. Değerler derlemede hazır nesneye çevrilir; çalışırken hesap yapılmaz.

## Denetim

- Yukarıdaki 31.104 deneme test olarak kalır.
- Aynı adlı iki token grubu derlemeyi durdurur.
- `ref.passport.500` değişince web, native, Storybook ve Figma çıktısının birlikte değiştiği testle kanıtlanır.
- Derlenmiş ölçü kaynakla karşılaştırılır.
