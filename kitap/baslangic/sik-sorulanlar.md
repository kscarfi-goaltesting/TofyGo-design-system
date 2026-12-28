---
description: "Kısa cevaplar ve gidilecek sayfa."
icon: circle-question
tone: calm
keywords:
  - "sss"
  - "faq"
  - "sorun"
  - "hata"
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

<summary>Çocuk ekranında neden kırmızı yok?</summary>

Kırmızı çocuğa ceza gibi okunur. Yanlış cevap sarı `not-yet` rolünü kullanır. Kırmızı `danger` yalnızca yetişkinindir: silme ve form hatası. Ayrıntısı [Renk](../temeller/renk.md) sayfasında.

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

<summary>Koyu tema için ne yapmalıyım?</summary>

Web’de hiçbir şey. Sağlayıcı cihazın temasını izler, bileşen de rolünü okur. Kendi parçanızda token kullanmanız yeter.

</details>

<details>

<summary>Koyu tema telefonda gelmiyor. Neden?</summary>

Expo projesi açık temaya kilitli gelir. `app.json` içinde `userInterfaceStyle` değerini `automatic` yapın ve uygulamayı yeniden derleyin.

</details>

<details>

<summary>Sunucuda çizilir mi (Next.js)?</summary>

Evet. Web örneklerinin hepsini her sürümde sunucuda çizip tarayıcıda canlandırıyoruz. Denemeyi Vite ile yapıyoruz, Next.js projesinde denemedik.

</details>

<details>

<summary>Expo Go yeter mi?</summary>

Gereken paketlerin hepsi Expo Go 58 içinde var. Biz kendi derlememizde deniyoruz, Expo Go’da denemedik.

</details>

<details>

<summary>React Native testim süre sınırına takılıyor. Neden?</summary>

Aynı dosyada sahte ve gerçek saat karışmış olabilir: React Native’in durum çubuğu bekleyen işini testler arasında taşır. Dosyanın bütününde tek saat kullanın, ya hep `jest.useFakeTimers()` ya hiç.

</details>

<details>

<summary>Kuralları bir araç denetleyebilir mi?</summary>

Evet, `@tofygo/lint`. Elle yazılan rengi, olmayan token’ı ve çocuğa söylenmeyen sözü yakalar. [Kurulum](kurulum.md) sayfasında.

</details>

<details>

<summary>Ses çıkmıyor. Neden?</summary>

Telefonda sorunun ve kelimenin sesi için `createAudio` verilir: [Ses, video ve mikrofon](ses-ve-video.md). Efekt ve titreşim için sağlayıcıya oynatıcı verilir, sonra kullanıcı ayarlardan açar: [Ses ve titreşim](../temeller/ses.md).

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
