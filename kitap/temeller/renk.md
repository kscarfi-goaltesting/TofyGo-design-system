---
description: "Bir ekranda tek renk konuşur, ötekiler susar."
icon: palette
tone: brand
keywords:
  - "color"
  - "palet"
  - "kontrast"
  - "ana renk"
  - "mor"
  - "sarı"
  - "yeşil"
  - "mercan"
  - "kırmızı"
---

# Renk

Storybook'ta [renk rampalarını](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-renk--belge#aile) açın, [kontrastı canlı deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-renk--belge#denetim).

## Marka renkleri

Sekiz aile var. Bileşen bu değerleri doğrudan okumaz; rolünü okur.

<figure><img src="../.gitbook/assets/sema/renk/palet.svg" alt="Sekiz marka renginin bütün tonları"></figure>

## Dokuz rol

Bileşene renk adı değil iş verilir. Rol, açık ve koyu temada doğru rengi kendi bulur. Solda açık, sağda koyu tema var.

<figure><img src="../.gitbook/assets/sema/renk/roller.svg" alt="Dokuz rol, açık ve koyu temada"></figure>

| Rol | Adı | Nerede |
| --- | --- | --- |
| Ana | `fill.primary.default` | Ekrandaki tek ana iş |
| İkincil | `fill.secondary.default` | Ana işin yanındaki yol |
| Nötr | `fill.neutral.default` | Kapat, geri, sayaç |
| Vurgu | `fill.accent.default` | Koyu yüzeyde tek çağrı |
| Doğru | `fill.correct.default` | Doğru cevap, biten iş |
| Henüz değil | `fill.not-yet.default` | Yanlış cevap, eksik alan |
| Bilgi | `fill.info.default` | Not ve ipucu |
| Önemli | `fill.danger.default` | Silme, yalnızca yetişkin |
| Ters | `fill.inverse.default` | Açık ekranda koyu parça |

## Okunuyor mu?

Yazı için en az 4,5, ikon ve kenar için en az 3 gerekir.

<figure><img src="../.gitbook/assets/sema/renk/kontrast.svg" alt="Dört yazı ve zemin çifti, kontrast oranlarıyla"></figure>

{% hint style="success" %}
Bu hesap her derlemede bütün çiftlerde yapılır. Biri sınırın altına düşerse derleme durur; renk sessizce değişmez.
{% endhint %}

## Renk görmeden de anlaşılır

Aynı üç şık, üç farklı gözle. Biçim, ikon ve kelime ne olduğunu renk olmadan söyler.

{% columns %}
{% column %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/gorme-normal-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/gorme-normal.png" alt="Seçili, doğru ve henüz değil şıkları"></picture><figcaption><p>Normal görüş</p></figcaption></figure>

{% endcolumn %}

{% column %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/gorme-doteranopi-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/gorme-doteranopi.png" alt="Aynı şıklar, yeşili ayırt edemeyen gözle"></picture><figcaption><p>Yeşili görmeyen</p></figcaption></figure>

{% endcolumn %}

{% column %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/gorme-gri-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/gorme-gri.png" alt="Aynı şıklar, gri tonda"></picture><figcaption><p>Gri ton</p></figcaption></figure>

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/tek-buton-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/tek-buton-yap.png" alt="Doğru: Bir ekranda tek ana buton ve tek vurgu var."></picture></figure>

{% hint style="success" %}
**Doğru.** Bir ekranda tek ana buton ve tek vurgu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/tek-buton-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/tek-buton-yapma.png" alt="Yanlış: Üç dolu buton aynı anda sesleniyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Üç dolu buton aynı anda sesleniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz tek yere gider. Çocuk ne yapacağını iki saniyede görür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/kelime-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/kelime-yap.png" alt="Doğru: Yanlış cevap sarı, dönen ok ve cümleyle anlatılıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Yanlış cevap sarı, dönen ok ve cümleyle anlatılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/kelime-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/kelime-yapma.png" alt="Yanlış: Yalnızca renk değişiyor, neden belli değil."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca renk değişiyor, neden belli değil.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kırmızı ceza gibi okunur, tek başına renk de herkese ulaşmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/sari-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/sari-yap.png" alt="Doğru: Sarı zeminde koyu mor yazı."></picture></figure>

{% hint style="success" %}
**Doğru.** Sarı zeminde koyu mor yazı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/renk/sari-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/renk/sari-yapma.png" alt="Yanlış: Sarı zeminde beyaz yazı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sarı zeminde beyaz yazı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Beyaz yazı sarıda 1,4 : 1 kalır. Okumak için 4,5 gerekir.

## Hiç yapmadıklarımız

- Gradyan, gölge, parlama ve cam efekti yok. Yükseklik yalnızca zemin rengiyle anlatılır.
- Çocuk ekranında kırmızı yok. Kırmızı yalnızca yetişkinindir: silme ve hata, `danger` rolüyle. Çocuğun yanlışı sarı `not-yet` rolüdür.
- Beyaz yazı yalnızca Passport ve Night Train üstünde durur.
- Tofy’nin kahverengisi arayüzde kullanılmaz.
- Kodda renk değeri yazılmaz. Token yoksa önce token açılır.

## Kodda nasıl okunur

| İş | React | React Native |
| --- | --- | --- |
| Metin | `color: var(--tg-text-default)` | `color: t.text.default` |
| Kart zemini | `background: var(--tg-surface-raised)` | `backgroundColor: t.surface.raised` |
| Doğru kenarı | `border-color: var(--tg-border-correct)` | `borderColor: t.border.correct` |
