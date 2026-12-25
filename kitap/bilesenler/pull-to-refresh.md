---
description: "iOS ve Android’de listeyi aşağı çekerek ya da butona basarak yenileme."
icon: hand-pointer
tone: accent
keywords:
  - "PullToRefresh"
  - "aşağı çek yenile yenileme"
  - "Eylem"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# PullToRefresh

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | Yalnızca React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=pull-to-refresh--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/pull-to-refresh--belge). Önizleme tarayıcıdadır, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Liste sunucudan gelir ve ekran açıkken eskiyebilir.
- Öğretmen yeni raporun gelip gelmediğine bakıyordur.
- Listenin tamamı tek seferde yenilenir.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Sayfa ilk kez yükleniyorsa: [Skeleton](skeleton.md)
- Yükleme başarısız olduysa: [Alert](alert.md)
- Çocuk ekranında. Orada içerik kendiliğinden tazelenir

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pull-to-refresh/one-indicator-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pull-to-refresh/one-indicator-yap.png" alt="Yap: Yalnızca bu bileşenin göstergesi var."></picture></figure>

{% hint style="success" %}
**Yap.** Yalnızca bu bileşenin göstergesi var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pull-to-refresh/one-indicator-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pull-to-refresh/one-indicator-yapma.png" alt="Yapma: Listenin üstünde ikinci bir gösterge."></picture></figure>

{% hint style="danger" %}
**Yapma.** Listenin üstünde ikinci bir gösterge.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki pati iki ayrı iş sürüyor gibi görünür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pull-to-refresh/lists-not-forms-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pull-to-refresh/lists-not-forms-yap.png" alt="Yap: Yenilenen şey bir liste."></picture></figure>

{% hint style="success" %}
**Yap.** Yenilenen şey bir liste.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pull-to-refresh/lists-not-forms-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pull-to-refresh/lists-not-forms-yapma.png" alt="Yapma: Yenilenen sayfada yazı alanı var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yenilenen sayfada yazı alanı var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazarken kayan parmak sayfayı yeniler ve yazılan silinebilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pull-to-refresh/title-stays-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pull-to-refresh/title-stays-yap.png" alt="Yap: Başlık yenilenen alanın dışında."></picture></figure>

{% hint style="success" %}
**Yap.** Başlık yenilenen alanın dışında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/pull-to-refresh/title-stays-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/pull-to-refresh/title-stays-yapma.png" alt="Yapma: Başlık listeyle birlikte iniyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Başlık listeyle birlikte iniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yenilenen şeyin liste olduğu, yalnızca liste inince anlaşılır.

## Parçaları

1. **Yenileme butonu.** Çekmeden de yeniler.
2. **Liste.** Çekilince iner, altından pati çıkar.

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Çekmek** | Liste parmağın yarısı kadar iner. Dört parmak sırayla dolar, dördüncüsü dolunca bırakmak yeniler. |
| **Vazgeçmek** | Dördüncü parmak dolmadan bırakılırsa ya da geri itilirse hiçbir şey olmaz. |
| **Buton** | Listenin üstündeki buton aynı işi yapar. Butonla başlayan yenileme listeyi yerinden oynatmaz. |
| **Bitince** | Liste yerine döner ve butonun yanında "Up to date" yazar. Yeni yenilemeye kadar orada kalır. |
| **`refreshing`** | `onRefresh` içinde `true` yapılır. Liste bunu yarım saniye bekler, gelmezse yerine döner ve yeniden çekilebilir. |
| **Dar kap** | Liste kabını doldurur. Buton ve yanındaki söz dar yerde alt alta iner. |
| **Uzun metin** | Yoktur: yalnızca kendi kısa sözleri görünür. Uzun liste her zamanki gibi kayar. |
| **Boş hâl** | Boş liste de çekilir ve yenilenir. İçine `EmptyState` konur. |
| **Hata hâli** | Yenileme başaramazsa uygulama `refreshing` değerini kapatır ve nedenini `Alert` ile yazar. Eski liste yerinde kalır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Çekerken** | Liste ve parmaklar parmağı izler. Süresi yoktur. |  |
| **Bırakınca** | Liste yenileme yerine ya da başa oturur. | `motion.place` |
| **Yenilerken** | Amblem yerinde kalır. Dolu parmaklar solar, sonra sırayla dolar ve silinir. | `motion.fade` `motion.loading` |

{% tabs %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { Spinner, animate, fadeOut, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Bırakınca
<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.place, 'transform'),
  ]}
/>

// Yenilerken
<Spinner label="Loading" />

<Animated.View style={animate([fadeOut, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Yazılar bileşenle gelir ve kısa tutulur.
- Bitince ne olduğu söylenir: "Up to date".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Güncel* | *İşlem başarıyla tamamlandı* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Refresh, button
>
> Refreshing
>
> Up to date

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Butondayken yeniler. |

- Azaltılmış harekette liste yine parmağı izler. Bırakınca yol almadan yerine geçer.
- Çekme hareketi okuyucu açıkken gerekmez, buton yeter.
- Yenilemenin başı ve sonu bir kez söylenir.
- Eşik geçilince telefon bir kez titrer.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React Native" %}

{% code title="PullToRefreshExample.tsx" %}
```tsx
import { useEffect, useState } from 'react';
import { List, ListItem, PageHeader, PullToRefresh, SafeAreaScreen } from '@tofygo/react-native';

export default function Example() {
  const [refreshing, setRefreshing] = useState(false);
  useEffect(() => {
    if (!refreshing) return;
    const timer = setTimeout(() => setRefreshing(false), 2000);
    return () => clearTimeout(timer);
  }, [refreshing]);
  return (
    <SafeAreaScreen>
      <PageHeader title="Class 4B" />
      <PullToRefresh refreshing={refreshing} onRefresh={() => setRefreshing(true)}>
        <List label="Children">
          <ListItem title="Deniz" description="12 words this week" />
          <ListItem title="Ada" description="9 words this week" />
        </List>
      </PullToRefresh>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | Çekilerek yenilenen içerik. |
| `onRefresh` (zorunlu) | `() => void` |  | Yeterince çekilip bırakılınca çalışır. |
| `refreshing` (zorunlu) | `boolean` |  | Yenileme sürerken `true`. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Spinner</strong></td><td>Bir şey beklenirken pati izinin dört parmağını sırayla doldurur.</td><td><a href="spinner.md">spinner.md</a></td><td></td></tr><tr><td><strong>Skeleton</strong></td><td>İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim.</td><td><a href="skeleton.md">skeleton.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="safe-area-screen.md">safe-area-screen.md</a></td><td></td></tr><tr><td><strong>SwipeActions</strong></td><td>iOS ve Android’de satırı kaydırınca çıkan ve satırdaki menüde de duran en fazla iki iş.</td><td><a href="swipe-actions.md">swipe-actions.md</a></td><td></td></tr></tbody></table>
