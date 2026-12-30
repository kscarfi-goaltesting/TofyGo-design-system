# İlerleme

Yeni oturum buradan devam eder.

**Şu an:** Sistem yayında. [Son turdan](SON-TUR.md) sonra seçilen 23 öneri de sisteme girdi, pati izi zeminlerden kalktı, Tofy büyüdü. Ne istendi, nasıl denendi, sonuç ne: [kabul listesi](kabul-listesi.md). Yapılamayanlar ve elinizde bakılacaklar: [rapor](rapor.md).

| İş | Nerede |
|---|---|
| Kararlar | [docs/decisions](decisions/) |
| Pati izi nerede durur, Tofy ne kadar büyüktür | [0019](decisions/0019-amblemin-yeri.md) ve [0020](decisions/0020-karakterin-boyu.md) |
| Seçilen ve bekleyen öneriler | [Öneriler sayfası](https://kscarfi-goaltesting.github.io/TofyGo-design-system/oneriler/); kaynağı `oneriler` dalında |
| Bulunan ve kapanan kusurlar | [bulgular](son-tur/bulgular.md) |
| Her bileşenin yedi ölçüyle sonucu | [karne](son-tur/bilesen-karnesi.md) |
| Hangi bileşen neden var, hangisi neden yok | [galeri karşılaştırması](son-tur/galeri-karsilastirmasi.md) |
| Hangi an hangi sesi çalar, ne hissettirir | [ses eşleşmesi](son-tur/ses-eslesmesi.md) |
| Hareketi olmayan bileşenlerin gerekçesi | [hareket kararları](son-tur/hareket-kararlari.md) |
| Telefonda on dakikalık titreşim denemesi | [deneme kartı](son-tur/titresim-deneme-karti.md) |
| Markalar: TofyGo ve iki deneme markası | [`brands/`](../brands), nasıl eklenir: [yeni marka](../kitap/baslangic/yeni-marka.md) |
| Figma dosyası: karar, yöntem, bilinen farklar | [0024](decisions/0024-figma-dosyasi.md), [plan](figma/PLAN.md), kimlikler [durum.json](figma/durum.json) |
| Bileşen, token, ikon ve test sayıları | [README](../README.md); kaynaktan yazılır |

## Bir sonraki oturum için

- Bileşen nasıl yazılır: [yazım kılavuzu](bilesen-yazimi.md). Bir bileşeni denetleyen komut: `node scripts/check.ts Button`.
- Kurulum: `pnpm install`. Üretilen dosyalar depoda durmaz, kurulum onları kendisi üretir. Markayı ya da tokenları değiştirince `pnpm marka`.
- Kalite kapısı: `pnpm verify`. Tek adım için `pnpm verify --only lint,tip`, adımların listesi için `pnpm verify --list`.
- Başka markayla bakmak: `BRAND=kerte pnpm storybook`. Bileşen kodunda marka adı geçmez, geçerse test düşer.
- Adresler ve ortak sürüm tek yerde: `docs/yayin.json`. README'nin ve sürüm notunun sayılarını `node scripts/readme.ts` yazar.
- `node scripts/index.ts` dizin dosyalarını yeniler; bitmemiş bileşen dışa aktarılmaz.
- Belge, prop ya da token değişince `node scripts/kitap.ts` ve ardından `node scripts/ai.ts` koşulur. Kitabın görselleri `node apps/kitap/src/gorseller.ts` ile yeniden çekilir.
- Görünüş bilerek değişince görsel karşılaştırma düşer. Yeni referansı "Görsel referans" iş akışı alır.
- Kütüphanenin ve stillerin toplam sınırı bileşen sayısıyla büyür. Bileşen başına pay ancak ölçümü yazılınca değişir ([0018](decisions/0018-boyut-butcesi.md)).
- Paketleri "Sürüm" iş akışı yayımlar. Aynı numaranın dosyalarını yenilemek için `yenile` seçilir.

## Bu ortamda denenemeyenler

Gerçek telefon ve titreşimin hissi, elle ekran okuyucu, orta seviye telefonda akıcılık ve gerçek mikrofon. Tam liste ve adımlar [raporda](rapor.md).
