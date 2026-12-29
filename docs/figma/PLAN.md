# Figma aktarımı: plan

Dosya: [TofyGo Design System](https://www.figma.com/design/grURP89Sm9AsoXhiaTFf08). İzin ve kapsam: [karar 0024](../decisions/0024-figma-dosyasi.md). Kimlikler ve bileşenlerin durumu: [durum.json](durum.json).

Oturum kesilirse: bu dosyayı ve `durum.json`'u oku, `node scripts/figma/<ad>.ts` ile yükü yeniden üret, sıradaki aşamadan sür.

## Aşamalar

| Aşama | İş | Durum |
|---|---|---|
| A | Figma'nın yeteneklerini denemek | Bitti |
| B | Belge betiği, değişkenler, yazı stilleri, ikonlar | Değişkenler ve stiller bitti |
| C | Pilot: Button, Text, Card, AnswerOption, FeedbackBar, SafeAreaScreen | Başlamadı |
| D | Kalan bileşenler, belge ve notlarıyla | |
| E | Animasyonlar, temel sayfalar, Guidelines dosyaları, altı örnek ekran | |
| F | Bağımsız denetim, yayın için kullanıcıya haber | |

Pilottan sonra durulmaz: kullanıcı 29 Aralık'ta "Figma plugin'inin her şeyi yapmasına izin veriyorum. Onay istemene gerek yok" dedi. Kütüphaneyi yine kendisi yayımlar.

## Yöntem

1. Betik depoyu okur ve bir **yük** üretir: Figma'da çalışacak kod ile veri. Kod en çok 50.000 karakterdir, sınırı `scripts/figma/yuk.ts` denetler.
2. Yük SVG olarak `upload_assets` ile geçici sayfaya konur. Bir `use_figma` isteği 100 KB'ı geçemez, veri geçer. SVG'deki grup adı Figma'ya harfi harfine gelir.
3. `scripts/figma/calistir/yukleyici.js` yükü okur, çalıştırır ve düğümünü siler.
4. Kod yeniden çalışınca var olanı bulur, yalnızca değişeni yazar. Listede olmayanı silmez, adını söyler.

## Kararlar

- **Katmanlar:** `1 Ham`, `2 …`, `3 Bileşen`. 1 ve 3 yayımlanmaz, hiçbir seçicide çıkmaz.
- **Modlar:** yalnızca Açık ve Koyu. Yüksek kontrast aktarılmaz.
- **Çocuk ve yetişkin:** mod yoktur. Değişkende çocuk değeri durur, yetişkininki açıklamada yazar. Yazı stillerinde ikisi de vardır (`question/child`, `question/adult`).
- **Kod adı:** yayımlanan paketin adıdır, `var(--tg-…)`. Ham token'ın kodda adı yoktur, kaynaktaki yolu yazılır.
- **Gölge stili yoktur.** Yükseklik renkle anlatılır.

## Denemelerin sonucu (29 Aralık 2026)

| Denenen | Sonuç |
|---|---|
| Fontlar | Atkinson Hyperlegible Next ve Baloo 2 Figma'da var |
| Gizli değişken | Çalışıyor: boş kapsam, yayımdan gizleme, açıklama, kod adı |
| Süre ve eğri değişkeni | Çalışıyor (`TIMING`, `EASING`). Kapsamı ayarlanamıyor |
| Yazı stili | Beş alanın beşi de değişkene bağlanıyor |
| Prototip geçişi | Basma, üstüne gelme, bırakma, gecikme ve özel eğri çalışıyor. Süre yalnızca sayı kabul ediyor |
| HOLD keyframe | Çalışıyor. Eğri değişkene bağlanabiliyor |
| Not (Dev Mode) | Çalışıyor, 20.000 karakter kabul etti. Kod kutusunun dili yazılmalı ve kod en sonda durmalı |
| Slot | Çalışıyor |

## Figma'da yapılamayan

| İstenen | Neden olmuyor | Yerine |
|---|---|---|
| `ALL_SCOPES` 0 | Figma süre ve eğri değişkeninde kapsam değiştirmeyi reddediyor: "Cannot set scopes on this variable type" | Bu 201 değişken öyle kalır, kalanında 0 |
| Prototipte süreyi değişkene bağlamak | Alan yalnızca sayı kabul ediyor | Değer token'dan yazılır, token'ın adı notta durur |
| Satır aralığını oran token'ına bağlamak | Figma değişkeni piksel okuyor | `boyut × oran` piksel değişkeni. Hesabı ve oran token'ı açıklamadadır |
| Dev Mode'a bağlantı eklemek (`addDevResourceAsync`) | Araç desteklemiyor | Storybook bağlantıları notta ve bileşenin belge bağlantısında |
| `transition` ve `typography` türü | Figma'da birleşik değişken yok | Hareket üç değişken, yazı beş değişken ve bir stil |
