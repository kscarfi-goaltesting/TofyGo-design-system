---
description: "38 ses, ne zaman çaldığı ve ne kadar sürdüğü."
icon: music
tone: notice
keywords:
  - "efekt"
  - "ses listesi"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Ses listesi

[Sesleri Storybook'ta dinleyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-ses--belge#studyo)

<figure><img src="../.gitbook/assets/sema/ses/aileler.svg" alt="Dört ses ailesi: tahta, kâğıt, mürekkep, ıslık"></figure>

Çizgideki her nokta bir sestir; sağa gittikçe ses yükselir.

## Tahta

Sonuç. Tok ve kısa: bir şey tamamlandı.

| Ne zaman | Kodda | Duyulan süre | Düzey |
| --- | --- | --- | --- |
| Her dokunuş | `tap` | 22 ms | -38 LUFS |
| Ana buton | `press` | 101 ms | -30 LUFS |
| Ayar açıldı | `switch-on` | 93 ms | -31 LUFS |
| Ayar kapandı | `switch-off` | 98 ms | -31 LUFS |
| Ebeveynin açtığı bildirim | `notice` | 1002 ms | -21 LUFS |
| Doğru cevap | `correct` | 421 ms | -22 LUFS |
| Henüz değil | `not-yet` | 260 ms | -28 LUFS |
| İpucu açıldı | `hint` | 680 ms | -27 LUFS |
| Reading görevi bitti | `skill-reading` | 608 ms | -21 LUFS |
| Listening görevi bitti | `skill-listening` | 507 ms | -21 LUFS |
| Speaking görevi bitti | `skill-speaking` | 531 ms | -21 LUFS |
| Writing görevi bitti | `skill-writing` | 576 ms | -21 LUFS |
| Damga basıldı | `stamp` | 196 ms | -19 LUFS |
| Görev bitti | `task-done` | 649 ms | -18 LUFS |
| Şehir bitti | `city-done` | 1499 ms | -15,5 LUFS |
| Çift eşleşti (Match the Words) | `match` | 433 ms | -23 LUFS |
| Harf yerleşti (Spell Sprint) | `letter` | 41 ms | -33 LUFS |
| Nesne bulundu (Hidden Objects) | `object-found` | 485 ms | -23 LUFS |
| Tofy şehir bitince zıplıyor | `character-jump` | 893 ms | -20 LUFS |
| Tofy pati çakıyor | `character-high-five` | 280 ms | -20 LUFS |
| Logo açılış hareketi | `app-open` | 1188 ms | -17 LUFS |
| Video sonu ve reklam | `signature` | 1325 ms | -15 LUFS |
| Kısa video | `signature-short` | 841 ms | -16 LUFS |

## Kâğıt

Hareket. Sayfa, kart, adım.

| Ne zaman | Kodda | Duyulan süre | Düzey |
| --- | --- | --- | --- |
| Bir önceki ekran | `back` | 161 ms | -33 LUFS |
| Ekran geçişi | `screen-change` | 258 ms | -31 LUFS |
| Pasaport açıldı | `passport-open` | 504 ms | -26 LUFS |
| Kart döndü (Flashcards, Memory Game) | `card-flip` | 114 ms | -33 LUFS |
| Tofy adım atıyor, 480 ms arayla | `character-walk` | 36 ms | -33 LUFS |

## Mürekkep

Kazanım. Damla ve seçim.

| Ne zaman | Kodda | Duyulan süre | Düzey |
| --- | --- | --- | --- |
| Şık ya da kart seçimi | `select` | 65 ms | -31 LUFS |
| Sıra sende: bitince mikrofon açılır | `your-turn` | 206 ms | -26 LUFS |
| Kayıt bitti | `recorded` | 202 ms | -26 LUFS |
| XP kazanıldı | `ink` | 239 ms | -28 LUFS |

## Islık

Tofy. Kelime söylemez, sesini duyurur.

| Ne zaman | Kodda | Duyulan süre | Düzey |
| --- | --- | --- | --- |
| Tofy el sallıyor | `character-hello` | 579 ms | -22 LUFS |
| Tofy evet diyor | `character-correct` | 360 ms | -22 LUFS |
| Tofy patisini uzatıyor | `character-not-yet` | 537 ms | -26 LUFS |
| Tofy şaşırıyor | `character-found` | 457 ms | -22 LUFS |
| Tofy düşünüyor | `character-think` | 1099 ms | -28 LUFS |
| Tofy dinleniyor | `character-rest` | 2251 ms | -27 LUFS |
