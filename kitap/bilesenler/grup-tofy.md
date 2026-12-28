---
description: "Yol arkadaşının sahnesi ve sözleri."
icon: face-smile
tone: page
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Tofy

Bu grupta 4 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td><a href="../.gitbook/assets/kapak/character-stage--hello-dar.png">kapak/character-stage--hello-dar.png</a></td></tr><tr><td><strong>SpeechBubble</strong></td><td>Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu.</td><td><a href="speech-bubble.md">speech-bubble.md</a></td><td><a href="../.gitbook/assets/kapak/speech-bubble--default-dar.png">kapak/speech-bubble--default-dar.png</a></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td><a href="../.gitbook/assets/kapak/celebration--default-dar.png">kapak/celebration--default-dar.png</a></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="screen-transition.md">screen-transition.md</a></td><td><a href="../.gitbook/assets/kapak/screen-transition--overview-dar.png">kapak/screen-transition--overview-dar.png</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [CharacterStage](character-stage.md) | Bir şey bekleniyorsa | [Spinner](spinner.md) |
| [CharacterStage](character-stage.md) | Bağlantı koptuysa: haritalı Tofy onun içindedir | [OfflineState](offline-state.md) |
| [CharacterStage](character-stage.md) | Bir hata ya da silme uyarısı varsa | [Alert](alert.md) |
| [CharacterStage](character-stage.md) | Tofy bir cümle söyleyecekse, yanına | [SpeechBubble](speech-bubble.md) |
| [SpeechBubble](speech-bubble.md) | Cevabın sonucu söylenecekse | [FeedbackBar](feedback-bar.md) |
| [SpeechBubble](speech-bubble.md) | Bir haber ya da uyarı verilecekse | [Banner](banner.md) |
| [SpeechBubble](speech-bubble.md) | Sözü Tofy söylemiyorsa | [Text](text.md) |
| [Celebration](celebration.md) | Tek bir soru doğru cevaplanınca | [FeedbackBar](feedback-bar.md) |
| [Celebration](celebration.md) | Gün bitince ya da mola önerilirken | [DayDone](day-done.md) |
| [Celebration](celebration.md) | Kazanılan damgalar gezilirken | [PassportPage](passport-page.md) |
| [ScreenTransition](screen-transition.md) | Aynı ekranda bölüm değişiyorsa | [Tabs](tabs.md) |
| [ScreenTransition](screen-transition.md) | Bir seçim ya da onay isteniyorsa | [Sheet](sheet.md) |
| [ScreenTransition](screen-transition.md) | Bir parça açılıp kapanıyorsa | [Collapsible](collapsible.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [CharacterStage](character-stage.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` |
| [SpeechBubble](speech-bubble.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [Celebration](celebration.md) | React ve React Native | Çocuk | `full` |
| [ScreenTransition](screen-transition.md) | React ve React Native | Çocuk ve Yetişkin |  |
