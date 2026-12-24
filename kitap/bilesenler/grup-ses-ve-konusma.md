---
description: "Dinleme ve konuşma. Her sesin yanında görünen bir işaret vardır."
icon: volume-high
tone: coral
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Ses ve konuşma

Bu grupta 3 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td><a href="../.gitbook/assets/kapak/audio-button--default-dar.webp">kapak/audio-button--default-dar.webp</a></td></tr><tr><td><strong>SpeakButton</strong></td><td>Çocuğun konuşmasını dinleyen büyük mikrofon butonu.</td><td><a href="speak-button.md">speak-button.md</a></td><td><a href="../.gitbook/assets/kapak/speak-button--default-dar.webp">kapak/speak-button--default-dar.webp</a></td></tr><tr><td><strong>Waveform</strong></td><td>Sesin sürdüğünü gösteren çubuklar.</td><td><a href="waveform.md">waveform.md</a></td><td><a href="../.gitbook/assets/kapak/waveform--default-dar.webp">kapak/waveform--default-dar.webp</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [AudioButton](audio-button.md) | Ses bir hikâye kadar uzunsa | [AudioPlayer](audio-player.md) |
| [AudioButton](audio-button.md) | Çocuk kendisi konuşacaksa | [SpeakButton](speak-button.md) |
| [AudioButton](audio-button.md) | Buton ses dışında bir iş yapıyorsa | [IconButton](icon-button.md) |
| [SpeakButton](speak-button.md) | Çocuk yalnızca dinleyecekse | [AudioButton](audio-button.md) |
| [SpeakButton](speak-button.md) | Cevap seçerek verilebiliyorsa | [AnswerGroup](answer-group.md) |
| [SpeakButton](speak-button.md) | Dinlenen ses yalnızca gösterilecekse | [Waveform](waveform.md) |
| [Waveform](waveform.md) | Bir işin sürdüğü gösterilecekse | [Spinner](spinner.md) |
| [Waveform](waveform.md) | Görevde ilerleme gösterilecekse | [LessonProgress](lesson-progress.md) |
| [Waveform](waveform.md) | Çocuk sesin içinde ileri geri gidecekse | [AudioPlayer](audio-player.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [AudioButton](audio-button.md) | React ve React Native | Çocuk | `md` `lg` `xl` |
| [SpeakButton](speak-button.md) | React ve React Native | Çocuk | `lg` `xl` |
| [Waveform](waveform.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
