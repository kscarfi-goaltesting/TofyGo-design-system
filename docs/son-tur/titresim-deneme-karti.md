# Titreşim deneme kartı

İki telefon, on dakika. Makine sesin ve titreşimin yerini ölçer, nasıl hissettirdiğini bilemez. Bu kart onu sorar.

## Hazırlık

| | iPhone | Android |
|---|---|---|
| Kur | Mac'te `pnpm --filter @ds/mobile ios --device` | `pnpm --filter @ds/mobile android --device` |
| Aç | Safari'nin adres çubuğuna `tofygo://sound` yaz | `adb shell am start -a android.intent.action.VIEW -d tofygo://sound` |
| Telefonun ayarı | Ses ve Dokunuş → Sistem Dokunuşu açık, Düşük Güç Modu kapalı | Titreşim ve dokunma → Dokunma geri bildirimi açık |
| Başlangıç | Sessiz tuşu kapalı, ses yarıda, kulaklık yok | Zil modunda, ses yarıda, kulaklık yok |

Sayfada `Sounds` ve `Vibration` anahtarını aç. Telefonu avucuna al, masaya koyma: masa titreşimi değiştirir.

Kutucuğa `x` yaz ya da ne hissettiğini kısaca not et.

## 1. Hisler

Aynı sayfadaki butona bas. Önce ekrana bakarak, sonra gözünü kapatarak.

Önce `tap`. Tık net değil de titrek bir uğultuysa telefonun motoru zayıftır; bunu not et, öbür satırları ona göre oku.

| Buton | Ne duymalısın | Ne hissetmelisin | iPhone | Android |
|---|---|---|---|---|
| `tap` | Çok kısık, tek tahta tık | Zor fark edilen tek tık | [ ] | [ ] |
| `press` | Tok tık, ardından hafif bir ikincisi | Tek net tık, `tap`'ten belirgin | [ ] | [ ] |
| `hold` | Ses yok | Tek dolgun vuruş, `press`'ten yumuşak | [ ] | [ ] |
| `switch-on`, `switch-off` | İki nota. Açılışta tizleşir, kapanışta pesleşir | Birer hafif tık. Android'de açılış ile kapanış ayrıdır | [ ] | [ ] |
| `not-yet` | Tek yumuşak nota, cümle yarım kalmış gibi | Tek yuvarlak vuruş. Uyarı gibi gelmemeli | [ ] | [ ] |
| `correct` | İki nota. İkincisi hep aynı ve tiz, ilki her basışta değişir | Hafif, sonra güçlü: iki vuruş | [ ] | [ ] |
| `match` | Neredeyse bitişik iki nota | Tek vuruş gibi, sonu sert | [ ] | [ ] |
| `object-found` | Üç hızlı vuruş, sonu tiz | `correct` gibi, arası biraz daha açık | [ ] | [ ] |
| `stamp` | Tok damga sesi | Tek ağır vuruş | [ ] | [ ] |
| `skill-reading` | Çok kısık bir giriş, sonra tek nota | Notayla aynı anda tek vuruş | [ ] | [ ] |
| `task-done` | Üç nota, sonuncusu damgayla iner | Hafif, hafif, ağır | [ ] | [ ] |
| `city-done` | Kısa sessizlik, damga, dört nota, son akor | Ağır, dört hafif, orta | [ ] | [ ] |
| `danger` | Ses yok | Tek ağır vuruş | [ ] | [ ] |
| `hint`, `notice`, `ink` | Yalnızca sesleri | Hiçbir şey | [ ] | [ ] |

**Gözün kapalıyken:** `press` ile `not-yet`, `correct` ile `city-done` karışıyor mu? Karışıyorsa hangi ikisi, yaz.

## 2. Resimle birlikte

Uygulamayı kapat, `tofygo://sound` ile yeniden aç, iki anahtarı aç. Anahtarlar her açılışta kapalı gelir.

Sonra aşağıdaki adresleri aynı yoldan aç. Ses, titreşim ve görüntü tek olay gibi gelmeli.

| Adres | Ne yap | Ne olmalı | iPhone | Android |
|---|---|---|---|---|
| `tofygo://story?id=celebration--playable` | `Finish the task` | Damga kâğıda değdiği anda ağır vuruş. Çizim ilk kez iniyor, en zor an budur | [ ] | [ ] |
| Aynı ekran | `Continue` | İki el çakıştığı anda ağır vuruş | [ ] | [ ] |
| Aynı ekran | Yine `Continue` | Damga, zıplayış, başlığın basılışı. Tek ezgi duyulur, ikinci ses yok | [ ] | [ ] |
| Aynı ekran | Baştan başla | İkinci turda da aynı uyum | [ ] | [ ] |
| `tofygo://story?id=skill-progress--all-at-once` | `Finish a skill` | Dört parça sırayla basar, dört ayrı vuruş hissedilir | [ ] | [ ] |
| `tofygo://story?id=answer-group--with-feedback` | Önce yanlış, sonra doğru cevap | Yanlışta tek yumuşak vuruş, doğruda iki vuruş. İşaret vuruşla belirir | [ ] | [ ] |

## 3. Kelime ve sessiz mod

`tofygo://sound` sayfasına dön. Sayfanın üstündeki oynatıcı kelimenin yolunu kullanır.

| Ne yap | Ne olmalı | iPhone | Android |
|---|---|---|---|
| Oynatıcıyı başlat, çalarken `press`'e üst üste bas | Oynatıcı kesilmez, basışlar ne duyulur ne hissedilir | [ ] | [ ] |
| Telefonu sessize al, `correct`'e bas | Ses yok. Titreşim telefonun ayarına uyar | [ ] | [ ] |
| Sessizdeyken oynatıcıyı başlat | Oynatıcı duyulur | [ ] | [ ] |
| Bittikten bir saniye sonra yine `correct`'e bas | Ses yine yok | [ ] | [ ] |
| Başka uygulamada müzik çalarken `press`'e bas | O müzik durmaz | [ ] | [ ] |

## 4. Müzik

| Ne yap | Ne olmalı | iPhone | Android |
|---|---|---|---|
| Sessizden çık, `Music` anahtarını aç, 40 saniye dinle | Yaklaşık 31. saniyede başa döner. Ek yerinde boşluk ya da "çıt" yok | [ ] | [ ] |
| Müzik çalarken oynatıcıyı başlat | Müzik hemen kısılır, bitince yavaşça geri gelir | [ ] | [ ] |
| Uygulamadan çık, beş saniye sonra dön | Çıkınca susar, dönünce sürer | [ ] | [ ] |

## 5. Kulaklık

Bluetooth kulaklık tak, `task-done`'a bas.

| Ne olmalı | iPhone | Android |
|---|---|---|
| Titreşim beklemeden gelir. Ses kulaklığın gecikmesi kadar sonra gelir | [ ] | [ ] |

## Sonuç

| | iPhone | Android |
|---|---|---|
| Model ve sürüm | yazın | yazın |
| Karışan ya da rahatsız eden his | yazın | yazın |
| Sesle titreşim arasında duyulan boşluk | yazın | yazın |

Bir hissi değiştirmek için tek dosya yeter: `brands/tofygo/haptics/haptics.json`. Değiştir, `pnpm marka` koş, uygulamayı yeniden aç. Kuralların gerekçesi [0016](../decisions/0016-an-ve-oynatici.md) içindedir.
