---
description: "Beklerken, boşken ve bağlantı yokken ekranda duranlar."
icon: hourglass-half
tone: record
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Durum

Bu grupta 6 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LoadingState</strong></td><td>Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.</td><td><a href="loading-state.md">loading-state.md</a></td><td><a href="../.gitbook/assets/kapak/loading-state--default-dar.png">kapak/loading-state--default-dar.png</a></td></tr><tr><td><strong>OfflineState</strong></td><td>Bağlantı olmadığını ya da sayfanın açılmadığını kimseyi suçlamadan söyler ve yeniden denetir.</td><td><a href="offline-state.md">offline-state.md</a></td><td><a href="../.gitbook/assets/kapak/offline-state--default-dar.png">kapak/offline-state--default-dar.png</a></td></tr><tr><td><strong>DayDone</strong></td><td>Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı.</td><td><a href="day-done.md">day-done.md</a></td><td><a href="../.gitbook/assets/kapak/day-done--default-dar.png">kapak/day-done--default-dar.png</a></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td><a href="../.gitbook/assets/bilesen/parent-gate/no-lock-yap.png">bilesen/parent-gate/no-lock-yap.png</a></td></tr><tr><td><strong>AppOpening</strong></td><td>Uygulama açılırken bir kez oynar: amblem basar, markanın adı harf harf yerine oturur.</td><td><a href="app-opening.md">app-opening.md</a></td><td><a href="../.gitbook/assets/bilesen/app-opening/tap-anywhere-yap.png">bilesen/app-opening/tap-anywhere-yap.png</a></td></tr><tr><td><strong>SoundWelcome</strong></td><td>İlk açılışta sesleri sorar; çocuk önce bir örnek duyar, sonra seçer.</td><td><a href="sound-welcome.md">sound-welcome.md</a></td><td><a href="../.gitbook/assets/kapak/sound-welcome--default-dar.png">kapak/sound-welcome--default-dar.png</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [LoadingState](loading-state.md) | Gelecek içeriğin biçimi belliyse | [Skeleton](skeleton.md) |
| [LoadingState](loading-state.md) | Yalnızca bir buton ya da küçük bir parça bekliyorsa | [Spinner](spinner.md) |
| [LoadingState](loading-state.md) | Ne kadarının bittiği sayılabiliyorsa | [ProgressBar](progress-bar.md) |
| [LoadingState](loading-state.md) | Bağlantı yoksa | [OfflineState](offline-state.md) |
| [OfflineState](offline-state.md) | Ekran çalışıyor, yalnızca bağlantı zayıfsa | [Banner](banner.md) |
| [OfflineState](offline-state.md) | Yetişkin ekranında kayıtlar bağlantı varken gelmediyse | [Alert](alert.md) |
| [OfflineState](offline-state.md) | İçerik henüz hiç yoksa | [EmptyState](empty-state.md) |
| [OfflineState](offline-state.md) | Cevap hâlâ bekleniyorsa | [LoadingState](loading-state.md) |
| [DayDone](day-done.md) | Tek bir görev bittiyse | [Celebration](celebration.md) |
| [DayDone](day-done.md) | Şehir bitip damga basılıyorsa | [Stamp](stamp.md) |
| [DayDone](day-done.md) | Henüz hiçbir şey yapılmadıysa | [EmptyState](empty-state.md) |
| [ParentGate](parent-gate.md) | Yetişkin zaten kendi ekranındaysa ve yalnızca onay isteniyorsa | [Dialog](dialog.md) |
| [ParentGate](parent-gate.md) | Hesaba kodla giriliyorsa | [PinInput](pin-input.md) |
| [ParentGate](parent-gate.md) | Çocuğa sayı sorusu soruluyorsa | [NumberPad](number-pad.md) |
| [AppOpening](app-opening.md) | Bir ekran yükleniyorsa | [LoadingState](loading-state.md) |
| [AppOpening](app-opening.md) | Bir ekrandan öbürüne geçiliyorsa | [ScreenTransition](screen-transition.md) |
| [AppOpening](app-opening.md) | Yalnızca logo gösterilecekse | [Logo](logo.md) |
| [SoundWelcome](sound-welcome.md) | Kişi ayarını sonradan değiştirecekse | [SoundSettings](sound-settings.md) |
| [SoundWelcome](sound-welcome.md) | Çocuk konuşacaksa: mikrofonun butonu | [SpeakButton](speak-button.md) |
| [SoundWelcome](sound-welcome.md) | Tek bir ses yeniden dinletilecekse | [AudioButton](audio-button.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [LoadingState](loading-state.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [OfflineState](offline-state.md) | React ve React Native | Çocuk ve Yetişkin | `md` `full` |
| [DayDone](day-done.md) | React ve React Native | Çocuk | `full` |
| [ParentGate](parent-gate.md) | React ve React Native | Çocuk ve Yetişkin | `full` |
| [AppOpening](app-opening.md) | React ve React Native | Çocuk ve Yetişkin | `full` |
| [SoundWelcome](sound-welcome.md) | React ve React Native | Çocuk | `md` `full` |
