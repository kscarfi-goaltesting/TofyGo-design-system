---
description: "iOS ve Android’de klavye açılınca odaktaki alanı ve ana butonu görünür tutan form kabı."
icon: pen-to-square
tone: lilac
keywords:
  - "KeyboardAwareForm"
  - "klavye açılınca form"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# KeyboardAwareForm

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | Yalnızca React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=keyboard-aware-form--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 3 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/keyboard-aware-form--belge). Önizleme tarayıcıdadır, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Ekranda en az bir yazı alanı vardır.
- Ana buton klavye açıkken de basılabilmelidir.
- Form ekrandan uzundur.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yazı alanı bir pencerenin içindeyse. Pencere klavyeyi kendi izler: [Dialog](dialog.md)
- Yalnızca rakam girilecekse: [NumberPad](number-pad.md)
- Web’de. Orada tarayıcı alanı kendisi görünür yere kaydırır

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/keyboard-aware-form/button-in-footer-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/keyboard-aware-form/button-in-footer-yap.webp" alt="Yap: Ana buton klavyenin üstünde duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ana buton klavyenin üstünde duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/keyboard-aware-form/button-in-footer-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/keyboard-aware-form/button-in-footer-yapma.webp" alt="Yapma: Ana buton alanların altında kalıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ana buton alanların altında kalıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Klavye açılınca buton kaybolur. Çocuk klavyeyi nasıl kapatacağını bilemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/keyboard-aware-form/title-outside-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/keyboard-aware-form/title-outside-yap.webp" alt="Yap: Başlık formun üstünde, yerinde duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Başlık formun üstünde, yerinde duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/keyboard-aware-form/title-outside-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/keyboard-aware-form/title-outside-yapma.webp" alt="Yapma: Başlık alanlarla birlikte kayıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Başlık alanlarla birlikte kayıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kullanıcı alan doldururken hangi ekranda olduğunu görmeye devam eder.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/keyboard-aware-form/only-action-in-footer-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/keyboard-aware-form/only-action-in-footer-yap.webp" alt="Yap: Altta yalnızca ana buton var."></picture></figure>

{% hint style="success" %}
**Yap.** Altta yalnızca ana buton var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/keyboard-aware-form/only-action-in-footer-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/keyboard-aware-form/only-action-in-footer-yapma.webp" alt="Yapma: Altta açıklama ve buton birlikte."></picture></figure>

{% hint style="danger" %}
**Yapma.** Altta açıklama ve buton birlikte.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Klavye açıkken görünen yer azdır. Açıklama alanın altına yazılır.

## Parçaları

1. **Alan.** Odaklanınca klavyenin üstüne kayar.
2. **Ana buton.** `footer` ile verilir, klavyeyle birlikte yükselir.

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Odaktaki alan** | Klavyenin ya da alttaki butonun en az 24 piksel üstüne kayar. Uzun yazıda imleç izlenir. |
| **Alt parça** | Klavyeyle birlikte yükselir ve iner. Güvenli alan payı klavyenin arkasında kalır. |
| **Butona dokunmak** | Klavye açıkken ilk dokunuş sayılır. Önce klavyeyi kapatmak gerekmez. |
| **Ekranın içinde** | `SafeAreaScreen` içinde kenardan kenara uzanır. Ekranın `scroll` seçeneği açılmaz, form kendisi kayar. |
| **Dar kap** | Form ekranın genişliğini alır. Yatay telefonda klavyeden kalan yer kısalır, form içinde kayar. |
| **Uzun metin** | Alan uzayınca form kayar, imleç klavyenin üstünde kalır. |
| **Boş hâl** | Yoktur: alanı olmayan ekranda gerekmez. |
| **Hata hâli** | Kendi hata hâli yoktur. Eksik alanın mesajı alanın altındadır, uygulama odağı oraya taşır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Klavye açılınca ve kapanınca** | Alt parça ve alanlar klavyenin kendi hızıyla yol alır. Ayrı bir süre yoktur. |  |

## Metin

- Ana buton işi söyler: "Create class".
- Yardım yazısı alanın altındadır, butonun üstünde değil.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Continue* | *Submit the form* |
| Yetişkin | *Sınıfı oluştur* | *Gönder* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class name, text field
>
> Create class, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Dış klavyede sonraki alana geçer. Alan görünür yere kayar. |

- Azaltılmış harekette de alt parça klavyeyle birlikte yükselir. Yoksa klavyenin altında kalır.
- Önce alanlar, sonra alttaki buton okunur.
- Klavye açılınca ekran okuyucunun imleci alanda kalır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React Native" %}

{% code title="KeyboardAwareFormExample.tsx" %}
```tsx
import { useState } from 'react';
import { ActionBar, Button, KeyboardAwareForm, PageHeader, SafeAreaScreen, TextField } from '@tofygo/react-native';

export default function Example() {
  const [name, setName] = useState('');
  return (
    <SafeAreaScreen>
      <PageHeader title="New class" onBack={() => {}} />
      <KeyboardAwareForm
        footer={
          <ActionBar>
            <Button fullWidth onPress={() => setName('')}>
              Create class
            </Button>
          </ActionBar>
        }
      >
        <TextField label="Class name" value={name} onChange={setName} />
        <TextField label="School" />
      </KeyboardAwareForm>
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
| `children` (zorunlu) | `ReactNode` |  | Form alanları. |
| `footer` | `ReactNode` |  | Klavyenin üstünde duran parça, çoğunlukla ActionBar. |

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

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="safe-area-screen.md">safe-area-screen.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>Fieldset</strong></td><td>İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.</td><td><a href="fieldset.md">fieldset.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr></tbody></table>
