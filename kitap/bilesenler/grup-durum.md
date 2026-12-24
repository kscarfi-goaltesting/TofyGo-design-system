---
description: "Beklerken, boşken ve bağlantı yokken ekranda duranlar."
icon: hourglass-half
tone: paper
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Durum

Bu grupta 4 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LoadingPaws</strong></td><td>Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.</td><td><a href="loading-paws.md">loading-paws.md</a></td><td><a href="../.gitbook/assets/kapak/loading-paws--default-dar.webp">kapak/loading-paws--default-dar.webp</a></td></tr><tr><td><strong>OfflineState</strong></td><td>Bağlantı olmadığını kimseyi suçlamadan söyler ve yeniden denetir.</td><td><a href="offline-state.md">offline-state.md</a></td><td><a href="../.gitbook/assets/kapak/offline-state--default-dar.webp">kapak/offline-state--default-dar.webp</a></td></tr><tr><td><strong>DayDone</strong></td><td>Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı.</td><td><a href="day-done.md">day-done.md</a></td><td><a href="../.gitbook/assets/kapak/day-done--default-dar.webp">kapak/day-done--default-dar.webp</a></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td><a href="../.gitbook/assets/kapak/parent-gate--default-dar.webp">kapak/parent-gate--default-dar.webp</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [LoadingPaws](loading-paws.md) | Gelecek içeriğin biçimi belliyse | [Skeleton](skeleton.md) |
| [LoadingPaws](loading-paws.md) | Yalnızca bir buton ya da küçük bir parça bekliyorsa | [Spinner](spinner.md) |
| [LoadingPaws](loading-paws.md) | Ne kadarının bittiği sayılabiliyorsa | [ProgressBar](progress-bar.md) |
| [LoadingPaws](loading-paws.md) | Bağlantı yoksa | [OfflineState](offline-state.md) |
| [OfflineState](offline-state.md) | Ekran çalışıyor, yalnızca bağlantı zayıfsa | [Banner](banner.md) |
| [OfflineState](offline-state.md) | İçerik henüz hiç yoksa | [EmptyState](empty-state.md) |
| [OfflineState](offline-state.md) | Cevap hâlâ bekleniyorsa | [LoadingPaws](loading-paws.md) |
| [DayDone](day-done.md) | Tek bir görev bittiyse | [Celebration](celebration.md) |
| [DayDone](day-done.md) | Şehir bitip damga basılıyorsa | [Stamp](stamp.md) |
| [DayDone](day-done.md) | Henüz hiçbir şey yapılmadıysa | [EmptyState](empty-state.md) |
| [ParentGate](parent-gate.md) | Yetişkin zaten kendi ekranındaysa ve yalnızca onay isteniyorsa | [Dialog](dialog.md) |
| [ParentGate](parent-gate.md) | Hesaba kodla giriliyorsa | [PinInput](pin-input.md) |
| [ParentGate](parent-gate.md) | Çocuğa sayı sorusu soruluyorsa | [NumberPad](number-pad.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [LoadingPaws](loading-paws.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [OfflineState](offline-state.md) | React ve React Native | Çocuk ve Yetişkin | `md` `full` |
| [DayDone](day-done.md) | React ve React Native | Çocuk | `full` |
| [ParentGate](parent-gate.md) | React ve React Native | Çocuk ve Yetişkin | `full` |
