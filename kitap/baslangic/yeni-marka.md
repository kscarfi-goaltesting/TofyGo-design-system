---
description: "Boş klasörden çalışan ekrana: renk, yazı, köşe, logo ve isteğe bağlı maskot."
icon: palette
tone: play
keywords:
  - "marka"
  - "brand"
  - "klon"
  - "white label"
  - "tema"
  - "logo"
  - "maskot"
  - "kerte"
  - "pırpır"
---

# Yeni marka çıkarma

[Örnek ekranları Storybook'ta üç markayla yan yana görün](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-markalar--belge)

Aynı bileşenler başka bir ürünün rengi, yazısı ve sesiyle açılır. Bir klasör eklersiniz, bileşen koduna dokunmazsınız.

<figure><img src="../.gitbook/assets/marka/uc-marka.png" alt="Aynı cevap ekranı üç markada: TofyGo mor ve yuvarlak, Kerte petrol yeşili ve keskin köşeli, Pırpır mavi ve hap biçimli"><figcaption><p>Soldan sağa TofyGo, Kerte ve Pırpır. Son ikisi deneme için uydurduğumuz markalardır.</p></figcaption></figure>

## Sizden istenenler

| Ne | Biçimi | Gerekli mi |
| --- | --- | --- |
| **Ad ve bir cümle** | Markanın kime ne hissettirdiği | Evet |
| **Ana renk** | Tek renk kodu. Öbür bütün renkler ondan çıkar | Evet |
| **Yazı** | TTF ya da OTF, normal ve kalın | Evet |
| **Köşe ve hareket** | 12 köşe, 4 eğri. Var olan bir markadan kopyalanır | Evet |
| **Logo ve uygulama simgesi** | SVG. Vermezseniz yazıdan yalın bir taslak çizilir | Hayır |
| **İmza biçim** | Dört parçalı tek renk SVG | Hayır |
| **Maskot** | 16 hareket ve 4 poz | Hayır |
| **Ses, titreşim, müzik** | `.m4a` dosyaları ve vuruşların yeri | Hayır |

Boşluklar, yazı boyları, kontrol yükseklikleri ve süreler markayla değişmez. Onlar 48 px dokunma alanına ve %200 yazıya göre denendi.

## Adım adım

Bu adımları depoda, `pnpm install` bittikten sonra izleyin. Örnekteki Acme bir muhasebe uygulamasıdır.

{% stepper %}
{% step %}

### Klasörü açın

```bash
pnpm marka:yeni acme --ad "Acme"
```

Komut `brands/acme` klasörünü açar ve eksikleri sırayla söyler. Markayı iki cümleyle tanıtın:

{% code title="brands/acme/brand.json" %}
```json
{
  "id": "acme",
  "name": "Acme",
  "prefix": "ac",
  "scope": "@acme",
  "shape": "pill",
  "description": "Küçük dükkânların hesabını tutan sakin bir uygulama.",
  "about": "a calm bookkeeping app for small shops"
}
```
{% endcode %}

`shape`, buton ve alanların biçimidir: `rounded` köşe ölçeğini kullanır, `pill` hap yapar. `prefix` ve `scope` paketlerin adında geçer: `--ac-…`, `@acme/react`.

{% endstep %}

{% step %}

### Rengi verin

```bash
pnpm marka:renk acme brand=#0b7a5b
```

Bir renkten bütün palet çıkar: yumuşak eşi, metin, koyu zemin, sayfa, doğru, henüz değil ve danger. Her çift dört modda ölçülür.

{% hint style="info" %}
**Rengim değişti mi?** Beyaz yazıyı taşımayan renk koyulaşır ve komut bunu söyler. Sarı gibi açık bir renginiz varsa onu vurgu yapın: `accent=#ffcc00`.
{% endhint %}

Yan yana duran iki zemin karışırsa derleme durur ve hangi rengi ayıracağınızı söyler. Komutun ürettiği renkler bu denetimden geçer.

{% endstep %}

{% step %}

### Yazıyı koyun

```bash
pnpm marka:font acme metin=Acme-Regular.ttf,Acme-Bold.ttf
```

Aile adı, ağırlık ve lisans fontun içinden okunur. Web ve telefon dosyaları küçültülür. Başlığın yazısı ayrıysa `baslik=` ile verin. Değişken fontta tek dosya yeter.

{% endstep %}

{% step %}

### Köşeyi ve hareketi seçin

```bash
cp brands/tofygo/tokens/shape.json brands/tofygo/tokens/motion.json brands/acme/tokens/
```

Köşe on basamaktır, keskinden yumuşağa. Hepsi sıfır olabilir; Kerte öyledir. İki değer daha var: `tag` çip ve etiketin, `bar` ilerleme çubuğunun köşesidir. Yuvarlak kalsın isterseniz 9999 yazın. Dört eğri hareketin karakteridir: kalkış, basış, yerine oturma, akış.

{% endstep %}

{% step %}

### Logoyu ve simgeyi çizdirin

```bash
pnpm marka:ciz acme
```

Komut yalnızca eksik dosyayı çizer. Çizerin dosyasını aynı adla üstüne koyun; bir daha dokunmaz.

{% hint style="info" %}
**Maskotunuz varsa** her hareketin duruşunu saydam zeminde, kare bir dosya olarak verin. Bileşenler karakterin yerini bu görüntüden ölçer. Kutlama ve cevap gibi hareketler bir kez oynar: ekran onların bitmesini bekler.
{% endhint %}

{% endstep %}

{% step %}

### Derleyin ve bakın

```bash
pnpm marka acme
```

```bash
BRAND=acme pnpm storybook
```

Eksik ya da okunmayan bir değer varsa derleme burada durur. Neyin eksik olduğunu ve onu kimin okuduğunu yazar.

{% endstep %}

{% step %}

### Paketleyin

```bash
pnpm build && pnpm marka:paket acme --base https://example.com/acme/1.0.0
```

Paketler `dist-paket/` klasörüne çıkar. İçlerinde yalnızca sizin adınız geçer: `@acme/react`, `--ac-text-default`. Birbirlerini `--base` adresinden bulurlar; dosyaları oraya koyun.

{% endstep %}
{% endstepper %}

## Boş kalınca ne olur

Vermediğiniz parça ekranda boşluk bırakmaz. Bileşen onsuz da tamdır.

| Yoksa | Ne görünür |
| --- | --- |
| **Maskot** | Boş ekranda ikonun yeri, gün sonunda ay durur. Kutlama ve yükleme yazı ve biçimle kurulur |
| **İmza biçim** | Beceri ilerlemesi dört yalın kareyle çizilir |
| **Ses** | Uygulama sessizdir. Her anın görsel karşılığı durur |
| **Titreşim** | Telefon hiçbir anda titremez |
| **Müzik** | Ayarlarda müzik anahtarı çıkmaz |
| **Kendi ikonunuz** | Hepsi Solar Bold’dan gelir |
| **Kelime çizimi** | Kelime kartı resimsiz açılır |
| **Şehir** | Damga, pasaport ve şehir penceresi yerin adını yazar, çizim göstermez |

## Çizere verilecek liste

{% tabs %}

{% tab title="Logo" %}

| Dosya | Biçimi |
| --- | --- |
| `logo/logo.json` | Harflerin yolu, renkleri ve hangi zeminde hangisinin durduğu |
| `logo/primary.svg`, `on-dark.svg`, `mono-*.svg` | Yazı logosu, dört renkte |
| `logo/lockup/*.svg` | Simgeyle birlikte, yan yana ve alt alta |
| `app-icon/ios-1024.png` ve kardeşleri | Uygulama simgesi. Liste ilk çizimde klasöre çıkar |

{% endtab %}

{% tab title="İmza biçim" %}

| Dosya | Biçimi |
| --- | --- |
| `emblem/emblem.json` | `0 0 480 384` içinde dört parça: okuma, dinleme, konuşma, yazma |
| `emblem/emblem.svg` | Aynı çizim, tek renk |

Üç hareketi isteğe bağlıdır: dolma, yükleme, damga. Vermezseniz bileşen parçaları kendisi oynatır.

{% endtab %}

{% tab title="Maskot" %}

| Dosya | Biçimi |
| --- | --- |
| `character/lottie/<ad>.json` | Lottie, telefon ve web için |
| `character/svg/<ad>.svg` | Aynı hareketin SVG’si. Çerçevesi Lottie ile aynıdır |
| `character/still/<ad>.svg` ve `.png` | Durgun kare. PNG 512 × 512, zemini saydam |
| `character/pose/<ad>.svg` ve `.webp` | Dört yerin pozu: `welcome`, `loading`, `empty`, `offline`. Yanına kendi pozlarınızı ekleyebilirsiniz |
| `character/character.json` | Her hareketin süresi, iniş anları ve iki dilde bir cümlesi |

On altı adın hepsi dolu olmalıdır ama aynı klip birkaç ada bağlanabilir. Pırpır dört klipten on altı hareket çıkarır.

Maskot bir harekette öbürlerinden küçük ya da kayık duruyorsa farkını `stand` alanına yazın. Bileşen o sahnedeki bütün kareleri aynı boyda çizer.

{% endtab %}

{% tab title="Ses" %}

| Dosya | Biçimi |
| --- | --- |
| `sounds/<ad>.m4a` | AAC, 48 kHz. Baştaki sessizlik kırpılmış olmalıdır |
| `sounds/sounds.json` | Her anın dosyası ve sesin vurduğu milisaniyeler |
| `sounds/peaks.json` | Ses sayfasındaki dalgalar. `pnpm marka` yazar, ses değişince yenilenir |
| `haptics/haptics.json` | Hangi an nasıl titrer: iPhone, Android ve tarayıcı için |
| `music/music.json` | Müzik dosyaları ve başa dönüş noktası |

Ses, görüntünün vurduğu anda bir nota taşır. Beklenen yerler şunlardır:

| An | Notanın yeri |
|---|---|
| Ayar açılır ya da kapanır, topuz karşı uca varır | 240 ms’nin, oturma eğrinizin hedefe değdiği yeri |
| Doğru cevap | 100 ms |
| Kazanç sayaca değer | 168 ms |
| Beceri parçası yerine oturur | 200 ms |
| Görev biter, damga basılır | 320 ms |
| Şehir biter: damga, kalkış, yere basış | 760, 1080 ve 1700 ms |
| Uygulama açılır: amblem basar, ilk ve son harf yerine değer | 200, 400 ve 860 ms |

Fark 25 ms’yi geçerse derleme durur ve hangi milisaniyede nota beklediğini söyler. Titreşim de sesin vuruşuna aynı yakınlıkta durur.

{% endtab %}

{% endtabs %}

## Bittiğini nasıl anlarsınız

1. `pnpm marka acme` eksik söylemiyor.
2. Storybook’un araç çubuğundan açık, koyu, çocuk ve yetişkin ekranlarına baktınız.
3. `BRAND=acme pnpm test` geçiyor.
4. 390 px’te, %200 yazıyla ve klavyeyle bir ekranı baştan sona kullandınız.
5. Fontların ve çizimlerin lisansı `LICENSE-THIRD-PARTY.md` içinde yazıyor.
6. Markanın kendi lisansı varsa `brands/acme/LICENSE` dosyasında. Paketlere o girer, TofyGo’nun metni girmez.

{% content-ref url="../temeller/tokenlar.md" %}
[tokenlar.md](../temeller/tokenlar.md)
{% endcontent-ref %}
