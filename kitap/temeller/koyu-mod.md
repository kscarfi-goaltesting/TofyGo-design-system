---
description: "Gece treninde de aynı ekran: aynı yer, aynı anlam, dinlenen göz."
icon: moon
tone: night
keywords:
  - "dark mode"
  - "koyu tema"
  - "gece"
---

# Koyu mod

## Aynı ekran, iki tema

Yerleşim kıpırdamaz, yalnızca renk değişir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/koyu-mod/ekran-acik-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/koyu-mod/ekran-acik.webp" alt="Soru ekranı, açık tema"></picture><figcaption><p>Açık</p></figcaption></figure>

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/koyu-mod/ekran-koyu-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/koyu-mod/ekran-koyu.webp" alt="Aynı soru ekranı, koyu tema"></picture><figcaption><p>Koyu</p></figcaption></figure>

{% endcolumn %}
{% endcolumns %}

## Nasıl çalışır

- Koyu mod rengin tersi değildir. Her rol iki temada ayrı seçilir ve ayrı ölçülür.
- Bileşen hangi temada olduğunu bilmez. Yalnızca rolünü okur.
- Tofy, damgalar ve logo renk değiştirmez. Koyu yüzeyde logonun açık hâli kullanılır.

### Yükselen yüzey açılır

Sayfa, bölüm ve kart sırayla bir ton aydınlanır. Gölge kullanılmaz.

<figure><img src="../.gitbook/assets/sema/koyu-mod/yukselen.svg" alt="Sayfa, bölüm, kart ve seçili yüzey, açık ve koyu temada"></figure>

## Yüzeyler

Renkli yüzeylerin koyu karşılığı. Passport, Night ve Street Light iki temada da kendisi kalır.

<figure><img src="../.gitbook/assets/sema/koyu-mod/yuzeyler.svg" alt="On yüzey tonu, sol yarısı açık, sağ yarısı koyu temada"></figure>

## En yakın tema kazanır

Açık ekranın içinde koyu bir yüzey olabilir. İçindeki bileşen kendiliğinden uyum sağlar.

<figure><picture><source srcset="../.gitbook/assets/temel/koyu-mod/ic-ice-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/koyu-mod/ic-ice.webp" alt="Açık kartın içinde koyu bir yüzey ve sarı buton"></picture></figure>

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/koyu-mod/elle-renk-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/koyu-mod/elle-renk-yap.webp" alt="Yap: Koyu yüzeyin içi temaya bırakılıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Koyu yüzeyin içi temaya bırakılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/koyu-mod/elle-renk-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/koyu-mod/elle-renk-yapma.webp" alt="Yapma: Koyu yüzeye elle renk verilmiş, yazı kayboluyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Koyu yüzeye elle renk verilmiş, yazı kayboluyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Elle yazılan renk öteki temada okunmaz hâle gelir. `Surface` içindekileri kendisi uyarlar.

## Kod

Ayar tek yerde durur. Aynı prop iki platformda da çalışır.

{% code title="React ve React Native" %}
```tsx
<TofyProvider theme="auto" contrast="auto">
  <App />
</TofyProvider>
```
{% endcode %}

{% code title="React olmadan" %}
```html
<html data-theme="auto" data-contrast="auto">
  <section data-theme="dark">…</section>
</html>
```
{% endcode %}

{% hint style="info" %}
Çocuk ekranında tema seçimi sunulmaz, cihaz ne diyorsa odur. Seçim ebeveyn ayarlarındadır.
{% endhint %}
