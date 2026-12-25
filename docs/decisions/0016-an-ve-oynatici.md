# 0016. An, oynatıcı ve titreşim dili

**Durum:** Geçerli (25 Aralık 2026). [0005](0005-native-teknoloji-ve-kanit.md) içindeki "efekt ve titreşimi kütüphane çalmaz" satırının yerine geçer.

## Sorun

Bileşenler sesi ve titreşimi ayrı ayrı haber veriyordu, uygulama ikisini de kendisi çalıyordu. Üç sonucu vardı:

- İki haber ayrı yollardan geçiyor, ses ile titreşim aynı anda başlamıyordu.
- Üst üste gelen iki sesin hangisinin kalacağını kimse bilmiyordu. Kutlamada damga, yıldız ve karakter birlikte çalabiliyordu.
- Her uygulama aynı oynatıcıyı yeniden yazmak zorundaydı.

## Karar

### 1. Bileşen ses değil an ister

Bileşen ne olduğunu söyler: `moment('correct')`. Sesi, titreşimi ya da ikisi birden olup olmadığını bilmez. 42 anın listesi `packages/brand/src/names.ts` içindedir. Hangi dosyayı hangi bileşen çalar: [ses eşleşmesi](../son-tur/ses-eslesmesi.md).

### 2. Tek oynatıcı, tek satır

`@ds/player` web'de ve telefonda aynı kurallarla çalışır. Uygulama onu bir kez kurar:

```tsx
const player = createPlayer();

<AppProvider player={player}>
```

Bileşen paketleri oynatıcıyı içe aktarmaz. Oynatıcı verilmezse her şey sessizdir ve hiçbir şey eksik değildir. Sesler ve hisler marka klasöründen gelir, sesi olmayan marka da çalışır.

**Üç kanal baştan kapalıdır:** efekt, titreşim, müzik. Kapalı kanal ağdan hiçbir şey indirmez, dosyaların listesini bile. Kelimenin sesi hiçbir kanala bağlı değildir.

### 3. Kurallar

| Kural | Değer | Neden |
|---|---|---|
| Ses ve titreşim aynı çağrıda başlar | Vuruşlar arası en çok 25 ms | Daha uzağı iki ayrı olay gibi hissedilir |
| Aynı anda tek efekt | Konuşma, sonuç, kutlama, dokunuş sırasıyla | Çocuk en önemlisini duyar |
| Görüntünün vurduğu anda bir nota vardır | Vuruşlar arası en çok 25 ms | Vuruş yerleri `packages/brand/build/strike.ts` içindedir. Sesi uymayan markada derleme durur |
| Eşit ya da yüksek gelen öncekini keser | 40 ms'de söner | Birden kesilen ses "çıt" eder |
| Düşük gelen çalmaz | Süresi 0 döner | Sonucun üstüne dokunuş sesi binmez |
| Kutlama sonucu bekler | Sonucun ilk 400 ms'i, görüntü de birlikte bekler | Son doğru cevabın sesi söylenmiş olur, kutlama sessiz kalmaz |
| Titreşimi olmayan an | Başlamış tek vuruşu kesmez | Ekran geçerken butonun tıkı yarım kalmaz |
| Aynı an kısa sürede yinelenirse | 60 ms içinde tek sayılır | İki parmak bir dokunuştur |
| Kelime ya da kayıt başlayınca | Süren ses 60 ms'de söner, bekleyen titreşim gelmez | Öğretilen ses temiz duyulur, kayda efekt girmez |
| Yüklenmemiş ses | Beklenmez, o an sessiz geçer | Geç gelen ses yanlış yere düşer. Telefonda karakterin on iki sesi ilk istekte yüklenir |
| Kelimeyi uygulama çalarken mikrofona basılırsa | "Sıra sende" kelimenin bitmesini bekler | Kelime kaydın içine girmez |
| İmza sesleri | Baştan inmez. Önce `player.load('signature')`, sonra `play` | Yalnızca reklam ve videoda çalar |
| Kulaklık gecikmesi | Titreşim beklemez | Parmak, dokunduğu anı bilir |

**Eşit gelen, yerini kendi ilk vuruşunda alır.** Dört beceri birlikte dolunca notalar 110 ms arayla gelir, her sesin notası 200. ms'dedir. Öncekini baştan kesseydi yalnızca son nota duyulurdu.

**Konuşmanın sırası değişmez.** Çalan kelime susar, "sıra sende" duyulur ve biter, kayıt açılır. Kayıt kapanır, "kayıt bitti" ondan sonra duyulur.

### 4. Titreşim dili

Titreşim sesin vuruşuna düşer ve sesi kapalı çocuğa sonucu söyler. Desenler `brands/<marka>/haptics/haptics.json` içindedir.

| Anlam | Parmakta | Neden böyle |
|---|---|---|
| Dokunuş | Tek hafif tık | Yüzlerce kez gelir, yormaz |
| Henüz değil | Tek yumuşak vuruş | Yarım kalmış bir cümle gibidir, ceza değildir |
| Doğru | Aynı yerden başlar, ikinci güçlü vuruşla tamamlanır | "Henüz değil" ile karışmaz |
| Damga | Tek ağır vuruş | Kâğıda basılan damganın ağırlığı |
| Görev bitti | İki hafif, damgada bir ağır | Ezginin üç notası |
| Şehir bitti | Damgada ağır, dört hafif, sonda orta | Ezginin altı vuruşu |
| Silme | Tek net vuruş, sesi yok | Yalnızca yetişkin görür |

- **Uyarı titreşimi kullanılmaz.** iPhone'un `success`, `warning`, `error` bildirimleri ve Android'in `reject` vuruşu derlemeyi durdurur.
- **Kendiliğinden olan titremez.** Kaydırma, ekran geçişi, bildirim ve ipucu yalnızca duyulur.
- **iPhone'da altı hazır vuruş vardır, anlam daha çoktur.** Üç grup aynı vuruşu paylaşır: seçim ile kapanan ayar, açılan ayar ile "sıra sende", basılı tutma ile damga ve silme. Bunlar aynı ekranda art arda gelmez. Yeni bir çift çıkarsa `pnpm marka` söyler.
- **Web'de yalnızca Android'deki Chrome titrer.** Safari'de ve masaüstünde titreşimin satırı durur, yanında "Not on this device." yazar. Dokunmatik ekranlı bilgisayarda satır açık görünebilir: tarayıcı motoru olup olmadığını söylemez.
- **Motoru zayıf Android'de tık bulanık gelebilir.** Telefon bunu uygulamaya bildirmez, o yüzden sessiz kalmayı seçemeyiz. Deneme kartının ilk satırı budur.

### 5. Core Haptics neden yok

iPhone'da özel desen Core Haptics ister. `expo-haptics` onu açmaz, yalnızca hazır vuruşları verir. Kendi native modülümüzü yazmak her uygulamaya bir modül daha ekler ve Android'e bir şey kazandırmaz.

Desen bunun yerine zamanlı vuruş dizisidir. Vuruşların yeri anın başından sayılır, biri gecikse de sonraki kaymaz. Kaybettiğimiz, vuruşlar arasında yükselen sürekli titreşimdir; çocuk ürününde gerekmiyor.

Android'de `impactAsync` 43 ile 60 ms arası düz uğultu verir. Yalnızca `performAndroidHapticsAsync` kullanılır: cihaz vuruşu kendi motoruna göre çizer. Eski sürümün tanımadığı vuruşun yerine ağırlığı en yakın olan geçer.

### 6. Sessiz mod

Efekt ve müzik telefonun sessiz moduna uyar, kelime uymaz. `expo-audio` bu ayarı tek oynatıcı için vermez, uygulamanın tamamı için verir. Oynatıcı ayarı kelimeden önce açar, kelime bitince kapatır; uygulama hiçbir şey yazmaz.

- **Kelimeyi uygulama kendi çalıcısıyla çalsa da olur.** Ses kapısı tutulduğu an ayar açılır.
- **Kayıt sürerken ayara dokunulmaz.** Verilmeyen `allowsRecording` kapalı sayılır, her yazış süren kaydı durdururdu.
- **Bilinen sınırı:** müzik açık ve telefon sessizdeyken, kelime süresince müzik 12 dB kısık duyulabilir.

### 7. Müzik

- Ayrı giriştir: `@ds/player/music`. İstemeyen uygulama kodunu da dosyasını da almaz.
- On parça, her biri 0,6 ile 1,3 MB. Dosya yalnızca `music.start('istanbul')` denince iner.
- Kelimenin altında 80 ms'de 12 dB iner, 400 ms'de geri gelir. Arka planda susar. Kayıttan önce "sıra sende" sesiyle birlikte söner, sönüşü kayda girmez.
- Döngünün ek yeri web'de ölçüldü. Telefonda henüz ölçülmedi, deneme kartındadır.
- Biçimi `.m4a`: iki telefon ve bütün tarayıcılar açar, döngü ek yerini duyurmaz. Ogg beşte bir küçüktür ama eski Safari açmaz.

## Ölçüm

Görüntü ile ses arasındaki fark, gerçek saatle, web'de. Eksi değer görüntünün önce geldiğini söyler.

| Görev kutlaması | Önce | Sonra |
|---|---|---|
| Damga, çizim ilk kez iniyor | 188 ms geç | 30 ms erken |
| Damga, çizim bellekte | 39 ms geç | 11 ile 24 ms arası erken |
| Beşlik, çizim ilk kez iniyor | 76 ms geç | 4 ms içinde |
| Beşlik, çizim bellekte | 42 ms geç | 4 ms içinde |

Geç inen çizim baştan değil, ezginin bulunduğu yerden başlar. Ses hiçbir zaman çizimi beklemez.

**Hareket azaltılınca an ilk vuruşundan başlar.** Görüntü ilk karede tamamdır; şehir kutlamasının ilk notası ise dosyada 760 ms’dedir. Sağlayıcı bunu oynatıcıya söyler, ses ile titreşim ilk vuruşlarına kadar öne alınır, araları değişmez. Üçü yine aynı karede başlar.

## Değerlendirilen seçenekler

- **`onSound` ve `onHaptic` ile uygulamaya haber vermek:** Her uygulama önceliği, kesmeyi ve eşzamanı yeniden yazardı.
- **Ses kütüphanesi (Howler gibi):** Web Audio'nun kendisi yetiyor. Müziksiz oynatıcı 4 KB sınırının altında, sınırı `pnpm size` tutar.
- **Sesleri ayrı dosya olarak vermek:** Paketleyicinin dosya ayarı gerekirdi. Efektler kodla gelir, ancak kanal açılınca iner.
- **Titreşimi token yapmak:** Token tek değerdir, desen üç ayrı cihazda üç dizidir. Yeri marka klasörüdür.

## Denetim

- Akış kuralları tek dosyadadır, iki kütüphane de onu okur: `packages/player/test/flow-rules.ts`. Gerçek bileşenler sahte saatle oynar; üst üste binen efekt, kelimede ses, bitmeden açılan kayıt ve 25 ms'den uzak görüntü testi düşürür.
- `pnpm marka` bilinmeyen anı, sırasız vuruşu, uyarı titreşimini ve sesinden kopuk vuruşu geçirmez.
- Bütün dosyalar Chromium'da açılır. Firefox ve WebKit `tarayicilar.yml` iş akışındadır.
- Ses eşleşmesi betikle üretilir, bayatlarsa `pnpm verify` düşer.
- **Makinenin söyleyemediği:** hissin kendisi, sessiz mod ve kulaklık gecikmesi. Bunlar [deneme kartındadır](../son-tur/titresim-deneme-karti.md), iki telefonda on dakika sürer.
