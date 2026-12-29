---
description: "Başlık gülümser, metin okunur."
icon: font
tone: record
keywords:
  - "font"
  - "yazı tipi"
  - "typography"
  - "baloo"
  - "atkinson"
---

# Yazı

[Yazı ölçeğini Storybook'ta canlı görün](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-yazi--belge#olcek)

## İki yazı tipi

<figure><img src="../.gitbook/assets/sema/yazi/iki-yazi.svg" alt="Baloo 2 başlıkta, Atkinson Hyperlegible Next kalan her şeyde"></figure>

Baloo 2 uzun metinde okumayı yavaşlatır, bu yüzden yalnızca başlıktadır. Atkinson az görenler için çizildi: benzeyen harfler birbirine karışmaz.

<figure><img src="../.gitbook/assets/sema/yazi/benzeyenler.svg" alt="Karışmayan harfler: I l 1, O 0 o, rn m, b d p q, S 5, Z 2"></figure>

## Ölçek

Dokuz boy bütün ekranlara yeter. Başlık, kendi kabının genişliğine göre büyür.

<figure><img src="../.gitbook/assets/sema/yazi/olcek.svg" alt="Yazı boyları kendi ölçüsünde"></figure>

## Kurallar

- Gövde 18 px, en küçük yazı 15 px. Çocuk ekranında 15 px yalnızca yardımcı metindedir.
- Soru, buton ve öğretilen kelime Atkinson ile yazılır. Çocuk harfi doğru görmeli.
- Satır çocukta 45, yetişkinde 75 karakteri geçmez.
- Metin sola yaslanır. Ortalanan yazı en çok iki satırdır.
- Bütünü büyük harfle yazılmaz, altı yalnızca bağlantıda çizilir.
- Yazı kesilmez, üç nokta ile kısaltılmaz. Kap büyür ya da yazı alt satıra iner.

## Yüzde 200’de de taşmaz

Cihazdaki yazı boyu iki katına çıkınca satır sayısı artar. Hiçbir şey üst üste binmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/yazi/yuzde-100-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/yazi/yuzde-100.png" alt="Pick a city kartı, normal yazı boyunda"></picture><figcaption><p>Yüzde 100</p></figcaption></figure>

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/yazi/yuzde-200-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/yazi/yuzde-200.png" alt="Aynı kart, iki kat büyük yazıyla"></picture><figcaption><p>Yüzde 200</p></figcaption></figure>

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/yazi/soru-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/yazi/soru-yap.png" alt="Doğru: Soru Atkinson ile, sola yaslı."></picture></figure>

{% hint style="success" %}
**Doğru.** Soru Atkinson ile, sola yaslı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/yazi/soru-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/yazi/soru-yapma.png" alt="Yanlış: Soru başlık yazısıyla, ortalı ve büyük harf."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Soru başlık yazısıyla, ortalı ve büyük harf.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk harfi yeni öğreniyor. Süslü biçim ve büyük harf kelimenin görünüşünü bozar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/yazi/uzun-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/yazi/uzun-yap.png" alt="Doğru: Uzun yazı alt satıra iniyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Uzun yazı alt satıra iniyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/yazi/uzun-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/yazi/uzun-yapma.png" alt="Yanlış: Uzun yazı üç noktayla kesiliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Uzun yazı üç noktayla kesiliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kesilen yerde çoğu kez cümlenin anlamı durur.

## Kod

| İş | Bileşen | Token |
| --- | --- | --- |
| Başlık | `<Heading level={1}>` | `font: var(--tg-type-display-wide)` |
| Soru | `<Text size="question">` | `font: var(--tg-type-question)` |
| Gövde | `<Text>` | `font: var(--tg-type-body)` |

Fontlar pakette durur, dışarıdan inmez. İki dilde ilk açılışta en çok 55 KB yüklenir.
