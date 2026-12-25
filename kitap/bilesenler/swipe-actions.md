---
description: "iOS ve Android’de satırı kaydırınca çıkan ve satırdaki menüde de duran en fazla iki iş."
icon: hand-pointer
tone: accent
keywords:
  - "SwipeActions"
  - "satırı kaydırma kaydırarak silme"
  - "Eylem"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SwipeActions

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | Yalnızca React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=swipe-actions--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/swipe-actions--belge). Önizleme tarayıcıdadır, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Öğretmen aynı işi art arda birçok satırda yapar.
- İşler satırın kendisiyle ilgilidir: yazdır, sil.
- Satıra dokunmak zaten başka bir şey açar.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- İkiden çok iş varsa: [DropdownMenu](dropdown-menu.md)
- Silinen geri gelmeyecekse önce sorulur: [AlertDialog](alert-dialog.md)
- Çocuk ekranında. Gizli hareket orada kullanılmaz: [Button](button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/swipe-actions/name-the-row-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/swipe-actions/name-the-row-yap.png" alt="Yap: Menünün adında satırın adı var."></picture></figure>

{% hint style="success" %}
**Yap.** Menünün adında satırın adı var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/swipe-actions/name-the-row-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/swipe-actions/name-the-row-yapma.png" alt="Yapma: Her menünün adı &quot;More&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her menünün adı "More".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucuyla gezen kişi hangi raporun menüsünde olduğunu adından anlar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/swipe-actions/not-the-main-job-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/swipe-actions/not-the-main-job-yap.png" alt="Yap: Ana iş görünen bir buton."></picture></figure>

{% hint style="success" %}
**Yap.** Ana iş görünen bir buton.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/swipe-actions/not-the-main-job-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/swipe-actions/not-the-main-job-yapma.png" alt="Yapma: Ana iş kaydırmanın arkasında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ana iş kaydırmanın arkasında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kaydırmayı herkes denemez. Ekranın ana işi hiçbir zaman gizlenmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/swipe-actions/same-in-every-row-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/swipe-actions/same-in-every-row-yap.png" alt="Yap: Her satırda aynı işler var."></picture></figure>

{% hint style="success" %}
**Yap.** Her satırda aynı işler var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/swipe-actions/same-in-every-row-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/swipe-actions/same-in-every-row-yapma.png" alt="Yapma: Yalnızca bir satır kayıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca bir satır kayıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Öğretmen hangi satırın kaydığını denemeden bilemez.

## Parçaları

1. **Satır.** Çoğunlukla `ListItem`. Sola kayar.
2. **Menü butonu.** Aynı işleri menüde açar. Adı satırı söyler.

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Kaydırmak** | Satır sola doğru parmağı izler. Yarıyı geçince telefon bir kez titrer, bırakınca açık kalır. |
| **Hızlı itiş** | Yarıyı geçmese de açar ya da kapatır. |
| **Kapanmak** | İş yapılınca, satıra dokununca ya da başka bir satır açılınca kapanır. |
| **Kaydırmak silmez** | Satır sonuna kadar çekilse de iş kendiliğinden yapılmaz. Butonuna basmak gerekir. |
| **Silme** | `danger` iş her zaman en dıştadır ve menüde en sondadır. Silinen geri gelebiliyorsa `Toast` onu geri getirmeyi sunar. |
| **Dar kap** | Satır kabını doldurur. Kaydırınca açılan butonlar yazılarının genişliğindedir. |
| **Uzun metin** | Satırdaki yazı alt satıra iner, butonlar satırın yüksekliğini alır. İşlerin adını kısa tutun. |
| **Boş hâl** | Yoktur: yapılacak iş yoksa satır `SwipeActions` içine konmaz. |
| **Hata hâli** | Bileşen işin sonucunu bilmez. Silinemeyen satır yerinde kalır ve nedenini `Toast` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Kaydırırken** | Satır parmağı izler. Süresi yoktur. |  |
| **Bırakınca** | Satır açık ya da kapalı yerine kayar. | `motion.slide` |

{% tabs %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Bırakınca
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- İş bir ya da iki kelimedir: "Print", "Delete report". Silen iş neyi sildiğini söyler.
- Menünün adı satırı söyler: "Actions for Deniz".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Raporu sil* | *Bu raporu kalıcı olarak sil* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Deniz, button, actions available
>
> Actions for Deniz, button, collapsed

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Satıra, sonra menü butonuna geçer. |
| <kbd>Enter ya da Boşluk</kbd> | Menüyü açar. |

- Azaltılmış harekette satır yine parmağı izler. Bırakınca yol almadan yerine geçer.
- Basılan satırda VoiceOver ve TalkBack işleri satırın kendi eylemleri olarak okur.
- Kaydırınca çıkan butonlar okunmaz, aynıları menüdedir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React Native" %}

{% code title="SwipeActionsExample.tsx" %}
```tsx
import { useState } from 'react';
import { PrinterIcon, TrashIcon } from '@tofygo/icons';
import { List, ListItem, SwipeActions, ToastProvider, useToast } from '@tofygo/react-native';

function Reports() {
  const toast = useToast();
  const [names, setNames] = useState(['Deniz', 'Ada', 'Can']);

  // Rapor geri gelebilir: sormadan silinir, haber geri getirmeyi sunar.
  const remove = (name: string) => {
    setNames(names.filter((other) => other !== name));
    toast.show({ title: `The report for ${name} is deleted`, action: { label: 'Bring it back', onPress: () => setNames(names) } });
  };

  return (
    <List label="Reports">
      {names.map((name) => (
        <SwipeActions
          key={name}
          menuLabel={`Actions for ${name}`}
          actions={[
            { id: 'print', label: 'Print', icon: PrinterIcon, onPress: () => {} },
            { id: 'delete', label: 'Delete report', icon: TrashIcon, tone: 'danger', onPress: () => remove(name) },
          ]}
        >
          <ListItem title={name} />
        </SwipeActions>
      ))}
    </List>
  );
}

// ToastProvider uygulamanın kökünde, AppProvider'ın içinde bir kez durur.
export default function Example() {
  return (
    <ToastProvider>
      <Reports />
    </ToastProvider>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | Kaydırılan satır. |
| `actions` (zorunlu) | `readonly SwipeAction[]` |  | En fazla iki iş. |
| `menuLabel` (zorunlu) | `string` |  | Menü butonunun adı: "Actions for Deniz". |

### SwipeAction

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Butonun yazısı. |
| `icon` (zorunlu) | `IconData` |  | `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. |
| `onPress` (zorunlu) | `() => void` |  | Butona basılınca çalışır. Kaydırmak tek başına iş yapmaz. |
| `tone` | `'default' \| 'danger'` |  | `danger` silme içindir. |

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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="dropdown-menu.md">dropdown-menu.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>PullToRefresh</strong></td><td>iOS ve Android’de listeyi aşağı çekerek ya da butona basarak yenileme.</td><td><a href="pull-to-refresh.md">pull-to-refresh.md</a></td><td></td></tr><tr><td><strong>ContextMenu</strong></td><td>Bir satır ya da kart için sağ tıkla, uzun basarak veya üç noktayla açılan menü.</td><td><a href="context-menu.md">context-menu.md</a></td><td></td></tr></tbody></table>
