---
description: "Ağır kalkar, hızlı basar, iz bırakır."
icon: person-running
tone: welcome
keywords:
  - "animasyon"
  - "animation"
  - "motion"
  - "easing"
---

# Hareket

[Eğrileri ve cevap anını Storybook'ta oynatın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-hareket--belge)

## Dört eğri

Pati yürürken ne yapıyorsa arayüz de onu yapar.

<figure><img src="../.gitbook/assets/sema/hareket/egriler.svg" alt="Dört eğri: kalkar, basar, oturur, akar"></figure>

{% hint style="warning" %}
`settle` opaklıkta kullanılmaz: saydamlık birin üstüne çıkamaz. Yalnızca konum, dönme ve boyutta durur.
{% endhint %}

## Cevap anı

Önce renk, sonra işaret ve çubuk, en son Tofy.

### Doğru cevap

<figure><img src="../.gitbook/assets/sema/hareket/dogru.svg" alt="Doğru cevabın zaman çizgisi"></figure>

### Henüz değil

<figure><img src="../.gitbook/assets/sema/hareket/henuz-degil.svg" alt="Henüz değil cevabının zaman çizgisi"></figure>

Çocuk bunu beklemez. Buton ilk andan çalışır ve dokunuş hareketi sonuna götürür.

## Süre bütçesi

Her anın bir üst sınırı var. Kutlama büyüdükçe seyrekleşir.

<figure><img src="../.gitbook/assets/sema/hareket/butce.svg" alt="Yedi anın süre sınırı, 100 ile 2800 ms arasında"></figure>

## Kurallar

- Yalnızca `transform` ve `opacity` canlanır.
- React Native’de hareket JavaScript iş parçacığında çalışmaz.
- Dokunuş hareketi yarıda keser. Çocuk hiçbir hareketi beklemez.
- Titreme, kırmızı parlama ve her doğruda konfeti yoktur.
- Saniyede üçten fazla parlama olmaz.

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/hareket/tek-hareket-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/hareket/tek-hareket-yap.png" alt="Doğru: Tek şey kıpırdıyor: işaret basıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Tek şey kıpırdıyor: işaret basıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/hareket/tek-hareket-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/hareket/tek-hareket-yapma.png" alt="Yanlış: Her şey aynı anda kıpırdıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her şey aynı anda kıpırdıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz tek hareketi izler. İkincisi anlamı değil yalnızca yükü artırır.

## Hareketi azaltan çocuk

<figure><img src="../.gitbook/assets/sema/hareket/azaltilmis.svg" alt="Tam hareket ve azaltılmış hareket yan yana"></figure>

| Ne | Ne olur |
| --- | --- |
| Geçişler | Süre 0 olur, son kare 150 ms içinde belirir |
| Tofy | En anlamlı duruşunda durur |
| Damga ve pati | Dolmuş hâli görünür, kazanım kaybolmaz |
| Ses ve titreşim | Değişmez, ayrı ayarı vardır |

{% content-ref url="../hareket/README.md" %}
[../hareket/README.md](../hareket/README.md)
{% endcontent-ref %}
