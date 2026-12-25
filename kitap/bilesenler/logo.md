---
description: "TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir."
icon: align-left
tone: record
keywords:
  - "Logo"
  - "logo marka"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Logo

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=logo--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=logo--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/logo--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Açılış, giriş ve paylaşım ekranında uygulamanın kim olduğunu söylemek için.
- Ebeveyn raporunun ve basılacak bir sayfanın altında.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Çocuk zaten uygulamanın içindeyse: her ekranda logo durmaz: [PageHeader](page-header.md)
- Tofy bir şey anlatacaksa: [CharacterStage](character-stage.md)
- Yalnızca bir süs gerekiyorsa: dev pati izi: [Surface](surface.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/logo/space-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/logo/space-yap.png" alt="Yap: Dört yanında bir &quot;o&quot; kadar boşluk var."></picture></figure>

{% hint style="success" %}
**Yap.** Dört yanında bir "o" kadar boşluk var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/logo/space-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/logo/space-yapma.png" alt="Yapma: Yazı logoya yapışmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yazı logoya yapışmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boşluk logonun parçasıdır. En az payı logo genişliğinin %17’sidir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/logo/once-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/logo/once-yap.png" alt="Yap: Logo ekranda bir kez duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Logo ekranda bir kez duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/logo/once-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/logo/once-yapma.png" alt="Yapma: Her kartın başında logo var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her kartın başında logo var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk hangi uygulamada olduğunu zaten bilir. Tekrarlanan logo içeriğin yerini yer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/logo/typed-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/logo/typed-yap.png" alt="Yap: Logo dosyadan geliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Logo dosyadan geliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/logo/typed-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/logo/typed-yapma.png" alt="Yapma: Logo klavyeyle yazılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Logo klavyeyle yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Baloo 2 logoya benzer ama aynı değildir. Yazıyla kurulan logo her ekranda başka görünür.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/logo/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/logo/parcalar.png" alt="Logo bileşeninin numaralı parçaları: 1 Uygulama simgesi, 2 Yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Uygulama simgesi.** Yatayda yazıyla aynı yükseklikte, dikeyde yazının yarı genişliğinde.
2. **Yazı.** Bir çizimdir, yazı tipiyle kurulmaz.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Varsayılan |
| --- | --- | --- |
| **sm** | 32 px |  |
| **md** | 48 px | Her ekranda |
| **lg** | 96 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boy** | Boy, yazının yüksekliğidir: 32, 48 ve 96 px. Simge buna göre büyür. |
| **Renk** | Açık yüzeyde iki renk, gecede açık renkler, dolu renkli yüzeyde tek renk olur. Seçmek gerekmez. |
| **Zemin** | Yalnızca düz renkte durur. Fotoğrafın ve desenin üstüne konmaz, çünkü açık ve koyu yerler harfleri böler. |
| **Dar kap** | Sığmazsa oranını bozmadan küçülür. 64 px altında harfler okunmaz, kendiliğinden uygulama simgesine geçer. Yer açılınca yazı döner. |
| **Tek renk** | `mono` yalnızca yazıyı çizer. Uygulama simgesinin tek renkli hâli yoktur, bu yüzden dar kapta da yazı kalır. |
| **Uzun metin** | Yoktur: logo tek bir çizimdir, dile göre değişmez. |
| **Boş hâl** | Yoktur: logo hiçbir şey beklemeden çizilir. |
| **Hata hâli** | Yoktur: çizim paketin içindedir, sonradan inmez. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Metinde ad bitişik ve büyük G ile yazılır: TofyGo.
- Yanında ad yazıyorsa `decorative` verilir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Welcome to TofyGo* | *Welcome to tofy go* |
| Yetişkin | *TofyGo report* | *TOFYGO REPORT* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> TofyGo, image

- Yüksek kontrast modunda harfler sistemin yazı rengini alır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="LogoExample.tsx" %}
```tsx
import { Button, Logo, Stack, Surface, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Surface tone="page" emblem="top-right" rounded>
      <Stack gap="lg" align="start">
        <Logo kind="horizontal" />
        <Text>Pack your bag. The first city is waiting.</Text>
        <Button>Start</Button>
      </Stack>
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="LogoExample.tsx" %}
```tsx
import { Button, Logo, Stack, Surface, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Surface tone="page" emblem="top-right" rounded>
      <Stack gap="lg" align="start">
        <Logo kind="horizontal" />
        <Text>Pack your bag. The first city is waiting.</Text>
        <Button>Start</Button>
      </Stack>
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `kind` | `'wordmark' \| 'horizontal' \| 'stacked' \| 'app-icon'` | `'wordmark'` | `wordmark` yalnızca yazı, `horizontal` ve `stacked` uygulama simgesiyle birlikte. Koyu zemine uygun olanı tema seçer. |
| `mono` | `boolean` |  | Tek renk. Yalnızca renkli logonun basılamadığı yerde. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Yazının yüksekliği: 32, 48 ya da 96 px. Simge buna göre büyür. |
| `decorative` | `boolean` |  | Yanında uygulamanın adı yazıyorsa `true`: ekran okuyucu iki kez okumaz. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLSpanElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Logo okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `logo.color.first` | açık `#3a2462`, koyu `#ffffff` | `logo.first` |
| `logo.color.second` | açık `#8350da`, koyu `#b596e9` | `logo.second` |
| `logo.height.sm` | 32 px | `ref.size.32` |
| `logo.height.md` | 48 px | `ref.size.48` |
| `logo.height.lg` | 96 px | `ref.size.96` |

</details>

Doğrudan okuduğu anlamsal değerler: `text.default`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Surface</strong></td><td>Markanın tek renkli büyük yüzeyi ve köşesinden taşan dev pati izi.</td><td><a href="surface.md">surface.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr></tbody></table>
