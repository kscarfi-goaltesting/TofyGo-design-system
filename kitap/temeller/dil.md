---
description: "Kısa, sıcak, dürüst. Sekiz yaşındaki çocuk da anlar."
icon: language
tone: brand
keywords:
  - "çeviri"
  - "locale"
  - "i18n"
---

# Dil

[Örnek sözleri Storybook'ta canlı görün](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-dil--belge)

## Kime ne kadar

Her kutu bir kelimedir. Bir cümle bundan uzun olmaz.

<figure><img src="../.gitbook/assets/sema/dil/cumle.svg" alt="Bir cümlede en çok kelime: çocuk 8, ebeveyn 18, öğretmen 22"></figure>

| Kime | Nasıl | Örnek |
| --- | --- | --- |
| Çocuk | Fiille başlar, ne yapacağını söyler | *Not yet. Listen once more.* |
| Ebeveyn | Ne olduğunu ve ne yapabileceğini söyler | *Deniz finished three lessons this week.* |
| Öğretmen | Sayı ve sonraki adım verir | *Twelve of eighteen students finished the listening task.* |

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/dil/adim-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/dil/adim-yap.png" alt="Doğru: Ne yapacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ne yapacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/dil/adim-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/dil/adim-yapma.png" alt="Yanlış: Yanlış olduğunu söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yanlış olduğunu söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk hatasını zaten görür. İhtiyacı olan sıradaki adımdır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/dil/buton-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/dil/buton-yap.png" alt="Doğru: Buton ne olacağını yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Buton ne olacağını yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/dil/buton-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/dil/buton-yapma.png" alt="Yanlış: Buton yalnızca onay istiyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Buton yalnızca onay istiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazı tek başına okununca da anlamlı olmalı. Ekran okuyucu butonları tek tek okur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/dil/mesaj-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/dil/mesaj-yap.png" alt="Doğru: Mesaj nasıl düzeltileceğini söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Mesaj nasıl düzeltileceğini söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/temel/dil/mesaj-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/temel/dil/mesaj-yapma.png" alt="Yanlış: Mesaj yalnızca hatayı bildiriyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Mesaj yalnızca hatayı bildiriyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** “Geçersiz” demek kapıyı kapatır. Ne yazılacağı kapıyı açar.

## Dili seçmek

```tsx
<AppProvider locale="tr">
  <App />
</AppProvider>
```

- Soru, şık ve öğretilen kelime İngilizce kalır; onları siz yazarsınız.
- `locale` bileşenlerin hazır sözlerini değiştirir: "Next", "Show a hint", ekran okuyucunun cümleleri.
- En yakın sağlayıcının dili geçerlidir. Bir ekranda iki dil yan yana durabilir.
- İngilizce kelime `lang="en"` ile işaretlenir; ekran okuyucu doğru seslendirir.
- Tarih, sayı ve sıralama dile göre biçimlenir. Elle biçimlendirilmez.

{% content-ref url="../metin/README.md" %}
[../metin/README.md](../metin/README.md)
{% endcontent-ref %}
