# İkonlar

Hepsi dolu lekedir, tek renktir ve en küçük boyu 24 px'tir.

<!-- ds:begin ikon-kaynaklari -->
Pakette 227 ikon var; 63 tanesinin kendi küçük hareketi var.

| Kaynak | Sayı | Ne zaman kullanılır |
| --- | --- | --- |
| TofyGo | 20 | Her zaman önce bunlar. Markanın 19 çizimi değişmeden durur. "Henüz değil", yeniden çiziminin sakin hareketli hâlidir: şekli aynı, adı ve hareketi ayrıdır |
| Solar Bold | 156 | Markada karşılığı olmayan genel işler |
| Yeni çizim | 51 | Solar'da olmayan ya da ince kalan işaretler: ok, artı, arama, mikrofon, pati izi, pasaport damgası |
<!-- ds:end -->

Bütün ikonları açık ve koyu temada tek sayfaya basmak için: `pnpm icons:sheet`.

## Kullanım

İkonun adını değil, kendisini verirsin. Yazımı web'de ve native'de aynıdır.

```tsx
import { Button, Icon } from '@tofygo/react'; // native'de: '@tofygo/react-native'
import { ListenIcon } from '@tofygo/icons';

<Button icon={ListenIcon}>Listen</Button>
<Icon icon={ListenIcon} label="Listen" />
```

- Uygulamaya yalnızca kullandığın ikon girer. Bir ikon sıkıştırılmış hâlde yaklaşık 0,5 KB'tır.
- Native'de kullanılmayan ikon kendiliğinden atılmaz. Orada ikonu tek tek al: `import { ListenIcon } from '@tofygo/icons/icons/Listen'`.
- Arama ve belge için `@tofygo/icons/meta` var. Ad, kategori, Türkçe ve İngilizce arama kelimeleri orada durur.
- Koda ihtiyacın yoksa SVG dosyası `@tofygo/icons/svg/listen.svg` yolundadır. `<img>` içinde rengi hep koyu mordur; koyu temada `Icon` kullan.

**Çocuk ekranında:** Yazısız ikon yalnızca kapat, geri ve dinle içindir. Kilit ve anahtar kullanılmaz; bunların `childAllowed` değeri `false`.

## Hareket

Her hareket en çok 420 ms sürer ve bir kez oynar. Azaltılmış harekette ikon yerinde durur.

| Hareket | Ne olur | İkonlar |
|---|---|---|
| `listen` | Hoparlör çekilir, iki dalga sırayla yayılır | dinle |
| `speak` | Mikrofonun başı kalkar, ayağına oturur | mikrofon |
| `correct` | İşaret pati gibi basar ve oturur | doğru, yıldız, pati, damga |
| `not-yet` | Sakin bir tam tur | henüz değil |
| `retry` | Geriye kurulur, bir tur atar | yeniden |
| `favorite` | Ayraç yukarıdan iner, sayfaya takılır | yer imi |
| `download` | Ok kalkar, tablaya basar | indir |
| `toggle` | Ok yarım tur döner ve orada kalır | aşağı ok |
| `select` | İkon kalkar, basar, oturur | sekme ve kart ikonları |
| `thump` | Kutu bir kez basar, pes bir vuruş gibi | hoparlör kutusu |
| `vibrate` | Telefon bir kez basar, izi iki yana açılır | titreşim |

```tsx
<Icon icon={ListenIcon} playing={isPlaying} />  {/* sürerken döner */}
<Icon icon={BookmarkIcon} playKey={saveCount} /> {/* değer değişince bir kez oynar */}
```

Hareketin verisi `packages/icons/src/motion.ts` içindedir. İki kütüphane de aynı veriyi okur.

Hareketi olan her ikonun kendi başına oynayan dosyası da var: `packages/icons/generated/svg/live/`. İçinde betik yoktur, en çok 5 saniye oynar ve durur. Sayfaya şöyle koy:

```html
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="listen.svg">
  <img src="live/listen.svg" alt="" width="48" height="48">
</picture>
```

## Yeni ikon

Sıra değişmez: önce TofyGo'nun ikonuna, sonra Solar'a bak. İkisinde de yoksa çiz.

**Solar'da varsa** tek komut yeter. İnce çizgili ikonu ve ikinci kopyayı komut geri çevirir.

```bash
pnpm icons:add bell-bing Reminder --kategori device --tr "hatırlatma" --en "reminder"
```

**Yoksa** şablon aç, çiz, denetle:

```bash
pnpm icons:new emblem-trail --kategori travel --tr "pati izi" --en "paw trail"
```

```bash
pnpm icons:check emblem-trail
```

```bash
pnpm icons:build
```

`icons:new` bir tarif dosyası açar. Tarifte hazır parçalar vardır: Solar'ın köşesi, markanın pati ve damga biçimi, kalın çizgi, yay. Figma'da çizdiysen `--svg` ekle ve açılan dosyanın üstüne yaz.

`icons:check` kuralları denetler, sonra bir görüntü basar. Görüntüde ikonun, en yakın 12 Solar ikonuyla 24 px'te yan yana durur. Görüntü `packages/icons/sheets/` klasörüne yazılır.

Testten geçmek yetmez, görüntüye bak: 24 px'te ne olduğu anlaşılıyor mu?

## Çizim kuralları

Ölçüler 24 birimlik ızgaraya göredir. Marka ızgarasındaki 8, 8 ve 6 birimin karşılığıdır.

| Kural | Değer | Uymazsa |
|---|---|---|
| Kenar payı | en az 2 | hata |
| En ince yer | en az 2; ayrıntılı ikonda 2,5, temel işarette 3 | hata |
| İç boşluk | en az 1,5 | hata |
| Kopuk küçük parça | yok | hata |
| Renk | tek; sabit renk yalnızca mürekkepte | hata |
| Dosya | sıkıştırılmış 1 KB altı | hata |
| Arama kelimesi | Türkçe ve İngilizce | hata |
| Dış köşe | en az 0,75 yuvarlak | uyarı |
| Leke | alanın yüzde 8 ile 66'sı | uyarı |

Markanın çizimleri ve Solar'ın kendi payları bu kurallardan biraz sapar. Bunlar hata değil uyarıdır, çünkü o çizimleri değiştirmiyoruz. Şu an 41 uyarı var: `pnpm icons:check --ayrinti`.

## İki setin ağırlığı

Bütün ikonları aynı ızgarada ölçtüm, sonra 24 px'te yan yana basıp baktım.

| | Dolu alan | Gövde kalınlığı | Kenar payı |
|---|---:|---:|---:|
| TofyGo | %30 | 3,9 | 2,4 |
| Solar Bold | %44 | 5,0 | 2,0 |
| Yeni çizim | %24 | 3,1 | 2,4 |

Solar daha dolgun. Fark en çok kare zeminli ikonlarda görünüyor: grafik, takvim, gelen kutusu. Yeni çizimlerin hafifliği konudan gelir, çoğu ok ve işarettir.

**Öneri: çizimlere ve boylara dokunma.** Aynı satırda yan yana durduklarında göz bunu hata gibi görmüyor. Üç alışkanlık yeter:

1. Çocuk ekranında aynı satırdaki ikonları aynı kaynaktan seç.
2. Kare zeminli Solar ikonunu markanın ikonuyla yan yana koyma. Buton gibi görünür.
3. Ok, artı ve çarpıyı hep bu paketten al. Kalınlıkları markanın kapat ve doğru işaretine göre çizildi.

## Bilinen sınırlar

- Canlı SVG'ler yalnızca Chromium'da denendi. Safari ve Firefox denenmedi.
- Yoğunluğu 1 olan ekranda pasaport ikonunun içindeki pati seçilmiyor. Çizim markanındır.
- Native'de ikon ölçümü henüz yapılmadı.

Lisans: Solar Icon Set, 480 Design, CC BY 4.0. Ayrıntı: [LICENSE-THIRD-PARTY.md](../packages/icons/LICENSE-THIRD-PARTY.md).
