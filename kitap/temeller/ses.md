---
description: "Görüntü, ses ve titreşim aynı karede başlar. Önce kelime duyulur."
icon: music
tone: notice
keywords:
  - "efekt"
  - "titreşim"
  - "haptic"
  - "sound"
  - "müzik"
---

# Ses ve titreşim

[Sesi ve titreşimi Storybook'taki stüdyoda deneyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-ses--belge#studyo)

<figure><img src="../.gitbook/assets/sema/ses/an.svg" alt="Şehir kutlaması, tek zaman çizgisinde. Damga vururken ses ve en güçlü titreşim aynı karededir. Ardından beş nota gelir, her biri kendi titreşimiyle."></figure>

Bileşen ses çalmaz, **ne olduğunu** söyler: "doğru cevap", "damga basıldı". Oynatıcı o anın sesini ve titreşimini birlikte başlatır.

{% content-ref url="ses-listesi.md" %}
[ses-listesi.md](ses-listesi.md)
{% endcontent-ref %}

## Açmak

Oynatıcıyı uygulama açılırken bir kez kurun ve sağlayıcıya verin. Başka kod gerekmez.

{% tabs %}

{% tab title="React" %}

{% code title="Terminal" %}
```bash
npm install https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-player-3.0.0.tgz
```
{% endcode %}

{% code title="Root.tsx" %}
```tsx
import { createPlayer } from '@tofygo/player';
import { AppProvider } from '@tofygo/react';

const player = createPlayer();

<AppProvider player={player}>
  <App />
</AppProvider>;
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Terminal" %}
```bash
npm install https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v3.0.0/tofygo-player-3.0.0.tgz
npx expo install expo-audio expo-haptics
```
{% endcode %}

{% code title="Root.tsx" %}
```tsx
import { createPlayer } from '@tofygo/player/native';
import { AppProvider } from '@tofygo/react-native';

const player = createPlayer();

<AppProvider player={player}>
  <App />
</AppProvider>;
```
{% endcode %}

{% endtab %}

{% endtabs %}

Oynatıcı verilmezse her şey sessiz çalışır, hiçbir şey eksik görünmez.

## Ayarlar

| Kanal | Ne çalar | Başlangıç |
| --- | --- | --- |
| Efekt | Dokunuş, sonuç, kutlama | Kapalı |
| Titreşim | Aynı anların vuruşu | Kapalı |
| Müzik | Şehirlerin on parçası | Kapalı |

- [SoundWelcome](../bilesenler/sound-welcome.md) ilk açılışta bir kez sorar: önce örnek duyulur, sonra seçilir.
- [SoundSettings](../bilesenler/sound-settings.md) ayarlar ekranında durur. Her kanalın yanında deneme butonu vardır.
- Öğretilen kelimenin sesi hiçbir kanala bağlı değildir. Kullanıcı efektleri kapatsa da kelime duyulur.

Seçimi uygulama saklar: `createPlayer({ settings, onSettingsChange })`. Saklama yeri dolu ya da kapalıysa seçim yine geçerlidir, ekran sürer.

## Kurallar

- Aynı anda tek efekt çalar. Sıra: kelime, çocuğun konuşması, sonuç, kutlama, dokunuş, müzik.
- İngilizce kelime çalarken ve kayıt sürerken hiçbir efekt duyulmaz, hiçbir şey titremez.
- Her sesin görsel karşılığı vardır. Sesi kapatan çocuk hiçbir şey kaçırmaz.
- Telefon sessizdeyken efekt ve müzik susar, öğretilen kelime duyulur.
- Sayfa kaydırma ve kendiliğinden olan hiçbir şey titremez.
- Hareket azaltılınca ses ilk vuruşundan başlar: görüntü ilk karede tamamsa kulak da beklemez.
- Art arda gelen doğru cevapta aynı ses yinelenmez, dört çeşit sırayla çalar.

## Titreşimin dili

| Anlam | Parmakta |
| --- | --- |
| Dokunuş | Tek hafif tık |
| Henüz değil | Tek yumuşak vuruş, yarım kalmış bir cümle gibi |
| Doğru | Aynı yerden başlar, ikinci güçlü vuruşla tamamlanır |
| Damga | Tek ağır vuruş |
| Görev bitti | İki hafif, damgada bir ağır |
| Şehir bitti | Damgada ağır, dört hafif, sonda orta |

{% hint style="info" %}
Yanlış cevapta uyarı titreşimi yoktur. Yanlış cevap cezalandırılmaz.
{% endhint %}

Tarayıcılardan yalnızca Android'deki Chrome titrer. Öbürlerinde titreşimin satırı ayarda durur, yanında "Not on this device." yazar.

## Dört ses ailesi

<figure><img src="../.gitbook/assets/sema/ses/aileler.svg" alt="Dört ses ailesi ve düzeyleri: tahta, kâğıt, mürekkep, ıslık"></figure>

Her nokta bir sestir. Sağa gittikçe ses yükselir.

[Seslerin dalgalarını yan yana görün, dinleyin](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-ses--belge#dalga)

Öğretilen kelimenin sesi ayrı kurulur: [Ses, video ve mikrofon](../baslangic/ses-ve-video.md).
