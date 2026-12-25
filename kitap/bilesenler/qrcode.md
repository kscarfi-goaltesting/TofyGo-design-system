---
description: "Telefonun kamerasıyla okunan kare kod: sınıfa katılmak ya da uygulamayı indirmek için."
icon: table
tone: notice
keywords:
  - "QRCode"
  - "kare kod karekod okutma"
  - "Veri ve içerik"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# QRCode

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=qrcode--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=qrcode--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/qrcode--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Öğretmen sınıf kodunu tahtada ya da kâğıtta paylaşacaksa.
- Bilgisayar ekranından telefona geçilecekse: uygulamayı indirmek, raporu açmak.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Kodu okutacak telefon, onu gösteren telefonsa: [Button](button.md)
- Aynı ekranda başka bir sayfaya gidilecekse: [Link](link.md)
- Kod yalnızca kopyalanacaksa: [CopyButton](copy-button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/short-link-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/short-link-yap.png" alt="Yap: Bağlantı kısa, kareler iri."></picture></figure>

{% hint style="success" %}
**Yap.** Bağlantı kısa, kareler iri.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/short-link-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/short-link-yapma.png" alt="Yapma: Bağlantı uzun, kareler ince."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bağlantı uzun, kareler ince.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kareler inceldikçe telefon daha çok yaklaşmak ister. İzleme ekleri bağlantıdan çıkarılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/with-caption-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/with-caption-yap.png" alt="Yap: Altında elle yazılacak kod var."></picture></figure>

{% hint style="success" %}
**Yap.** Altında elle yazılacak kod var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/with-caption-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/with-caption-yapma.png" alt="Yapma: Kod tek başına."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kod tek başına.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kamerası olmayan da katılabilmeli. Öğretmen kodu sesli de okuyabilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/say-what-yap.png" alt="Yap: Yanında ne olacağı yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yanında ne olacağı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/say-what-yapma.png" alt="Yapma: Kod açıklamasız duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kod açıklamasız duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kare kod nereye gittiğini göstermez. Okutan, ne açılacağını önceden bilmeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/same-phone-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/same-phone-yap.png" alt="Yap: Telefonda buton duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Telefonda buton duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/same-phone-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/same-phone-yapma.png" alt="Yapma: Telefonda kare kod duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Telefonda kare kod duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Telefon kendi ekranını okutamaz. Aynı işi telefonda bir buton yapar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/qrcode/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/qrcode/parcalar.png" alt="QRCode bileşeninin numaralı parçaları: 1 Kart, 2 Kod, 3 Alt yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kart.** Her temada beyaz. Kodun çevresinde dört karelik boşluk bırakır.
2. **Kod.** Bağlantıyı taşıyan kareler. Telefon kodu üç yuvarlak köşesinden bulur.
3. **Alt yazı.** Elle yazılacak kod. Dokununca hepsi birden seçilir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- |
| **sm** | 128 px | 12 px | 18 px kalın |  |
| **md** | 192 px | 16 px | 28 px kalın | Yetişkin |
| **lg** | 240 px | 24 px | 36 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Renk** | Kart beyaz, kareler koyudur. Koyu temada ve yüksek karşıtlıkta da değişmez: ters kodu bazı telefonlar okumaz. |
| **Boy** | `sm` masadaki ekran, `md` kart ve pencere, `lg` tahta ve poster içindir. Uzaktan okunacak kod büyük seçilir. |
| **Hata payı** | `level="M"` ekranda yeter. Baskıda `Q` seçilir: kâğıt kirlense de okunur, kareler biraz sıklaşır. |
| **Üretim** | Kod cihazda üretilir. Bağlantı hiçbir servise gönderilmez, internet gerekmez. |
| **Kopyalama** | Kopyalama butonu kartın içinde değildir. `CopyButton` bir `Stack` ile kartın altına ya da yanına konur. |
| **Dar kap** | Kart kabına sığar, kod kare kalır. Yanındaki yazıya yer açmak için küçülmez. |
| **Uzun alt yazı** | Kelime sığmazsa yazı küçülür, ortadan bölünmez. |
| **Uzun bağlantı** | Bağlantı uzadıkça kareler incelir. En çok 666 harf sığar, `Q` ile 482. “ş” ve “ğ” gibi harfler iki yer tutar. |
| **Boş hâl** | `value` boşken aynı boyda bir yer tutucu durur, kod gelince sayfa kaymaz. Ekran okuyucu olmayan kodu söylemez. |
| **Hata hâli** | Sığmayan bağlantıda yanlış kod çizilmez, kartta kısa bir bağlantı istenir. Geliştirme sürümünde uyarı da çıkar. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- `label` okutunca ne olacağını söyler, “QR code” demez.
- Alt yazı kısa koddur, bağlantının kendisi değildir.
- Sınıf kodu bir kelime ve iki rakamdır: “RIVER 27”. Sesli okununca harfler karışmaz.
- Yanındaki cümle ne yapılacağını söyler: “Open the camera and point it at the code.”

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Scan to join class 4A* | *QR code* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Scan to join class 4A, image
>
> RIVER 27

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Durmaz. Kod basılmaz, yalnızca okunur. |

- Kod tek resimdir, kareler tek tek okunmaz.
- Kamera kullanamayan için alt yazı ya da bir bağlantı her zaman yanında durur.
- Alt yazı gerçek yazıdır: büyür, seçilir ve ekran okuyucu okur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="QRCodeExample.tsx" %}
```tsx
import { Card, CopyButton, Heading, QRCode, Stack, Text } from '@tofygo/react';

export default function Example() {
  const code = 'RIVER 27';

  return (
    <Card>
      <Stack gap="sm" align="center">
        <Heading level={2} align="center">
          Join class 4A
        </Heading>
        <Text align="center">Open the camera and point it at the code.</Text>
        <QRCode value="https://example.com/join/4A" label="Scan to join class 4A" caption={code} size="lg" />
        <CopyButton value={code} label="Copy class code" />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="QRCodeExample.tsx" %}
```tsx
import { Card, CopyButton, Heading, QRCode, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const code = 'RIVER 27';

  return (
    <Card>
      <Stack gap="sm" align="center">
        <Heading level={2} align="center">
          Join class 4A
        </Heading>
        <Text align="center">Open the camera and point it at the code.</Text>
        <QRCode value="https://example.com/join/4A" label="Scan to join class 4A" caption={code} size="lg" />
        <CopyButton value={code} label="Copy class code" />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `value` (zorunlu) | `string` |  | Kodun taşıdığı yazı: bağlantı ya da sınıf kodu. |
| `label` (zorunlu) | `string` |  | Ne işe yaradığı: "Scan to join class 4A". Ekran okuyucu söyler. |
| `caption` | `string` |  | Kodun altındaki yazı: okutamayan elle yazsın. Sınıf kodunda her zaman verilir. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Kenar: 128, 192 ya da 240 px. Dar kapta kabına sığar. |
| `level` | `'M' \| 'Q'` | `'M'` | Kirlenen ya da uzaktan okunan kodun payı. `M` ekranda, `Q` baskıda. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>QRCode okur: 14 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `qrcode.fill` | `#ffffff` | `surface.scan` |
| `qrcode.ink` | `#3a2462` | `text.on-scan` |
| `qrcode.padding.sm` | 12 px | `inner.md` |
| `qrcode.padding.md` | 16 px | `inner.lg` |
| `qrcode.padding.lg` | 24 px | `space.md` |
| `qrcode.place.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `qrcode.place.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-neutral` |
| `qrcode.size.sm` | 128 px | `ref.size.128` |
| `qrcode.size.md` | 192 px | `ref.size.192` |
| `qrcode.size.lg` | 240 px | `ref.size.240` |
| `qrcode.tracking` | 2 px | `ref.size.2` |
| `qrcode.type.sm` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `qrcode.type.md` | Atkinson Hyperlegible Next 700, 28/1.2 | `type.number` |
| `qrcode.type.lg` | Atkinson Hyperlegible Next 700, 36/1.2 | `type.word` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `radius.card`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>CopyButton</strong></td><td>Kısa bir yazıyı panoya alan buton: sınıf kodu, davet bağlantısı.</td><td><a href="copy-button.md">copy-button.md</a></td><td></td></tr><tr><td><strong>Link</strong></td><td>Başka bir sayfaya ya da belgeye götürür.</td><td><a href="link.md">link.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr><tr><td><strong>Image</strong></td><td>Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.</td><td><a href="image.md">image.md</a></td><td></td></tr></tbody></table>
