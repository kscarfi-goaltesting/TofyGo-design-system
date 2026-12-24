---
description: "Kısa cevaplar ve gidilecek sayfa."
icon: circle-question
tone: lilac
---

# Sık sorulanlar

Cevap iki cümleyi geçiyorsa bağlantıya gidin.

<figure><img src="../.gitbook/assets/sema/tokenlar/katman.svg" alt="Ham, anlamsal ve bileşen katmanları"></figure>

## Tasarım

<details>

<summary>Aradığım renk paletten farklı. Kendi rengimi yazabilir miyim?</summary>

Hayır. Kodda renk değeri yazılmaz. Uygun bir rol yoksa önce [token](../temeller/tokenlar.md) açılır, böylece sonra gelen de onu bulur.

</details>

<details>

<summary>Hata için neden kırmızı yok?</summary>

Kırmızı çocuğa ceza gibi okunur. Yanlış cevap `not-yet`, silme işlemi `critical` rolünü kullanır. Ayrıntısı [Renk](../temeller/renk.md) sayfasında.

</details>

<details>

<summary>Gölge olmadan kart nasıl öne çıkar?</summary>

Zemin rengiyle. Yükselen yüzey bir ton açılır. [Koyu mod](../temeller/koyu-mod.md) sayfasında dört yüzey yan yana durur.

</details>

<details>

<summary>Tofy’yi ekranıma koyabilir miyim?</summary>

Cevap verilmeden önce sorunun yanına konmaz. Raporda, hatada ve silme uyarısında da durmaz. Yerleri [Tofy](../temeller/tofy.md) sayfasında yazar.

</details>

## Kod

<details>

<summary>React ve React Native için ayrı kod mu yazacağım?</summary>

Bileşen adları ve prop’lar aynıdır. Çoğu ekranda yalnızca `import` satırı değişir.

</details>

<details>

<summary>Koyu mod için ne yapmalıyım?</summary>

Hiçbir şey. Sağlayıcı cihazın temasını izler, bileşen de rolünü okur. Kendi parçanızda token kullanmanız yeter.

</details>

<details>

<summary>Ses çıkmıyor. Neden?</summary>

Ses ve titreşim varsayılan olarak kapalıdır. `onSound` ve `onHaptic` verince başlar. Örneği [Ses ve titreşim](../temeller/ses.md) sayfasında.

</details>

<details>

<summary>Bileşenin rengini tek bir yerde değiştirebilir miyim?</summary>

Önce varyantlara bakın. Yetmiyorsa bileşenin kendi token’ı değişir ve bütün ekranlar birlikte değişir.

</details>

<details>

<summary>Hangi sürümler deneniyor?</summary>

React 19.3, React Native 0.88 ve Expo 58. Tam liste [Sürümler](../surumler.md) sayfasında.

</details>

## Metin

<details>

<summary>Çocuk ekranının dili Türkçe olabilir mi?</summary>

Butonların ve yönergelerin dili olabilir: `locale="tr"` hazır sözleri Türkçeye çevirir. Soru, şık ve öğretilen kelime İngilizce kalır.

</details>

<details>

<summary>“Wrong” yerine ne yazacağım?</summary>

“Not yet. Listen once more.” Öteki karşılıklar [Yasak sözler](../metin/yasak-sozler.md) sayfasında.

</details>
