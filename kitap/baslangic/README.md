---
description: "Rolünüze göre nereden başlayacağınız."
icon: flag
tone: calm
---

# Başlangıç

[İlk soruyu Storybook'ta çalıştırıp deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/baslangic--belge)

## Rolünüzü seçin

{% columns %}

{% column %}

### Tasarımcı

1. [İlkeler](../temeller/ilkeler.md)\
   Karar veremediğinizde bakılan yer.
2. [Renk](../temeller/renk.md)\
   Bir ekranda tek renk konuşur.
3. [Hareket](../temeller/hareket.md)\
   Hareket bir şey anlatır.

{% endcolumn %}

{% column %}

### Geliştirici

1. [Kurulum](kurulum.md)\
   React ve React Native.
2. [30 dakikada soru ekranı](ilk-ekran.md)\
   Çalışan bir ekranla başlayın.
3. [Bileşenler](../bilesenler/README.md)\
   Kod, prop ve token tabloları.

{% endcolumn %}

{% endcolumns %}

{% columns %}

{% column %}

### İçerik yazarı

1. [Çocuğa yazmak](../metin/cocuk.md)\
   En çok sekiz kelime.
2. [Yasak sözler](../metin/yasak-sozler.md)\
   Yerine ne denir, burada.
3. [Hazır metinler](../metin/hazir-metinler.md)\
   Bileşenlerin içindeki sözler.

{% endcolumn %}

{% column %}

### Yönetici

1. [İlkeler](../temeller/ilkeler.md)\
   Çocuğun güvenliği her kuraldan önce gelir.
2. [Erişilebilirlik](../temeller/erisilebilirlik.md)\
   Sınırlar ve nasıl denetlendikleri.
3. [Örnek ekranlar](../ekranlar/README.md)\
   Sistemin ürüne dönüşmüş hâli.

{% endcolumn %}

{% endcolumns %}

## Kurmaya başlayın

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Kurulum</strong></td><td>Paketi ekleyin, sağlayıcıyı bir kez koyun.</td><td><a href="kurulum.md">kurulum.md</a></td><td><a href="../.gitbook/assets/sema/kapak/baslangic.svg">sema/kapak/baslangic.svg</a></td></tr><tr><td><strong>30 dakikada soru ekranı</strong></td><td>Çalışan bir dinleme sorusunu adım adım kurun.</td><td><a href="ilk-ekran.md">ilk-ekran.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-soru.svg">sema/kapak/grup-soru.svg</a></td></tr><tr><td><strong>Kancalar</strong></td><td>Cevap akışı, ses, ekran genişliği ve oyunlar.</td><td><a href="kancalar.md">kancalar.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-oyun.svg">sema/kapak/grup-oyun.svg</a></td></tr><tr><td><strong>Ses, video ve mikrofon</strong></td><td>Telefonda çalıcıyı ve mikrofonu bağlayın.</td><td><a href="ses-ve-video.md">ses-ve-video.md</a></td><td><a href="../.gitbook/assets/sema/kapak/grup-ses-ve-konusma.svg">sema/kapak/grup-ses-ve-konusma.svg</a></td></tr><tr><td><strong>Yeni marka çıkarma</strong></td><td>Boş klasörden çalışan ekrana: renk, yazı, köşe, logo.</td><td><a href="yeni-marka.md">yeni-marka.md</a></td><td><a href="../.gitbook/assets/sema/kapak/baslangic-yeni-marka.svg">sema/kapak/baslangic-yeni-marka.svg</a></td></tr><tr><td><strong>Sık sorulanlar</strong></td><td>Kısa cevaplar ve gidilecek sayfa.</td><td><a href="sik-sorulanlar.md">sik-sorulanlar.md</a></td><td><a href="../.gitbook/assets/sema/kapak/metin.svg">sema/kapak/metin.svg</a></td></tr></tbody></table>

## Tek kaynak, iki kütüphane

TofyGo Design System tek kaynaktan iki kütüphane çıkarır. Bir renk değişince web ve telefon birlikte değişir.

<figure><img src="../.gitbook/assets/sema/baslangic/paketler.svg" alt="Tokenlar çekirdeği, çekirdek React ve React Native kütüphanelerini besler"></figure>

## Hangi site ne için

| Site | Ne için |
|---|---|
| Bu kitap | Okumak: ne zaman kullanılır, doğrusu ne, neden böyle |
| [Atölye (Storybook)](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/) | Denemek: boyu, rengi ve yazıyı değiştirin, kodu kopyalayın |
| [Telefon önizlemesi](https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/) | React Native bileşenlerini tarayıcıda görmek |

## Kitabı nasıl okursunuz

- Bileşen sayfasının ilk yarısı herkes içindir: ne zaman kullanılır, canlı örnek, doğru ve yanlış.
- İkinci yarısı geliştirici içindir: kod, prop’lar, token’lar.
- Canlı örnekler Storybook’tan gelir. Dokunun, klavyeyle gezin, temayı değiştirin.
- Aradığınızı bulmak için `/` tuşuna basın ve yazın.
