---
description: "Dolu, yuvarlak, tek renk. Uzaktan bakınca bile tanınır."
icon: icons
tone: mint
keywords:
  - "solar"
  - "icon"
  - "ikon ekle"
  - "svg"
---

# İkonlar

<figure><img src="../.gitbook/assets/sema/ikon/learning.svg" alt="Öğrenme ikonları"></figure>

## Üç kaynak, tek görünüş

Sıra değişmez: önce TofyGo’nun ikonu, sonra Solar Bold, ikisinde de yoksa yeni çizim.

{% content-ref url="ikon-listesi.md" %}
[ikon-listesi.md](ikon-listesi.md)
{% endcontent-ref %}

## Kullanmak

İkonun adı değil kendisi verilir. Uygulamaya yalnızca kullanılan ikon girer.

{% tabs %}

{% tab title="React" %}

{% code title="Listen.tsx" %}
```tsx
import { ListenIcon } from '@tofygo/icons';
import { Button, Icon } from '@tofygo/react';

<Button icon={ListenIcon}>Listen</Button>;
<Icon icon={ListenIcon} label="Listen" />;
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Listen.tsx" %}
```tsx
// Kullanılmayan ikon kendiliğinden atılmaz: tek tek alın.
import { ListenIcon } from '@tofygo/icons/icons/Listen';
import { Button, Icon } from '@tofygo/react-native';

<Button icon={ListenIcon}>Listen</Button>;
<Icon icon={ListenIcon} label="Listen" />;
```
{% endcode %}

{% endtab %}

{% endtabs %}

- En küçük ikon 24 px. Daha küçüğü seçilmez.
- Tek başına anlam taşıyan ikona `label` verilir. Süs olana verilmez.
- Emoji ikon yerine geçmez.

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/ikonlar/yazili-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/ikonlar/yazili-yap.webp" alt="Yap: İkon yazının yanında, ona yardım ediyor."></picture></figure>

{% hint style="success" %}
**Yap.** İkon yazının yanında, ona yardım ediyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/ikonlar/yazili-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/ikonlar/yazili-yapma.webp" alt="Yapma: İkon tek başına; ne yaptığı belli değil."></picture></figure>

{% hint style="danger" %}
**Yapma.** İkon tek başına; ne yaptığı belli değil.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Okumayı yeni öğrenen çocuk ikonu tahmin etmemeli. Yazısız yalnızca kapat, geri ve dinle durur.

## Yeni ikon çizmek

<figure><img src="../.gitbook/assets/sema/ikonlar/izgara.svg" alt="Dinle ikonu 24 birimlik ızgarada, kenar payıyla"></figure>

| Kural | Değer |
| --- | --- |
| Kenar payı | En az 2 birim |
| En ince yer | En az 2, temel işarette 3 |
| İç boşluk | En az 1,5 |
| Renk | Tek |
| Kopuk küçük parça | Yok |
| Dosya | Sıkıştırılmış 1 KB altı |

{% code title="Solar’da varsa: tek komut" %}
```bash
pnpm icons:add bell-bing Reminder \
  --kategori device --tr "hatırlatma" --en "reminder"
```
{% endcode %}

{% code title="Yoksa: çiz, denetle, ekle" %}
```bash
pnpm icons:new paw-trail \
  --kategori travel --tr "pati izi" --en "paw trail"
pnpm icons:check paw-trail
pnpm icons:build
```
{% endcode %}

Denetleyici bu kuralları ölçer, sonra ikonu en yakın 12 Solar ikonuyla yan yana basar.

## İkonun küçük hareketi

Dokuz hareket var. Bir kez oynar, en çok 420 ms sürer.

```tsx
<Icon icon={BookmarkIcon} playKey={saveCount} />
<Icon icon={ListenIcon} playing={isPlaying} />
```
