---
description: "Sorunun kendisi, şıkları, ipucu ve cevap anı."
icon: circle-question
tone: brand
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Soru

Bu grupta 9 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="question-header.md">question-header.md</a></td><td><a href="../.gitbook/assets/kapak/question-header--default-dar.png">kapak/question-header--default-dar.png</a></td></tr><tr><td><strong>SceneCard</strong></td><td>Konuşmanın geçtiği yer: şehrin sahnesi, konuşan komşu ve dinle butonu.</td><td><a href="scene-card.md">scene-card.md</a></td><td><a href="../.gitbook/assets/kapak/scene-card--default-dar.png">kapak/scene-card--default-dar.png</a></td></tr><tr><td><strong>LearningImage</strong></td><td>Sorunun ya da metnin büyük görseli ve altındaki tek cümle.</td><td><a href="learning-image.md">learning-image.md</a></td><td><a href="../.gitbook/assets/kapak/learning-image--default-dar.png">kapak/learning-image--default-dar.png</a></td></tr><tr><td><strong>ProcessFrames</strong></td><td>Bir işin adımlarını kare kare gösterir, istenirse çocuk kareleri sıraya koyar.</td><td><a href="process-frames.md">process-frames.md</a></td><td><a href="../.gitbook/assets/kapak/process-frames--default-dar.png">kapak/process-frames--default-dar.png</a></td></tr><tr><td><strong>AnswerOption</strong></td><td>Sorunun bir şıkkı; dokunmak cevap vermektir.</td><td><a href="answer-option.md">answer-option.md</a></td><td><a href="../.gitbook/assets/kapak/answer-option--default-dar.png">kapak/answer-option--default-dar.png</a></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td><a href="../.gitbook/assets/kapak/answer-group--list-dar.png">kapak/answer-group--list-dar.png</a></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td><a href="../.gitbook/assets/kapak/feedback-bar--correct-dar.png">kapak/feedback-bar--correct-dar.png</a></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td><a href="../.gitbook/assets/kapak/hint-button--default-dar.png">kapak/hint-button--default-dar.png</a></td></tr><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="lesson-progress.md">lesson-progress.md</a></td><td><a href="../.gitbook/assets/kapak/lesson-progress--default-dar.png">kapak/lesson-progress--default-dar.png</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [QuestionHeader](question-header.md) | Ekranın ya da bölümün adı yazılacaksa | [Heading](heading.md) |
| [QuestionHeader](question-header.md) | Yalnızca bir kelime çalınacaksa | [AudioButton](audio-button.md) |
| [QuestionHeader](question-header.md) | Konuşmanın geçtiği yer ve konuşan da görünecekse | [SceneCard](scene-card.md) |
| [QuestionHeader](question-header.md) | Uzun bir konuşma dinletilecekse | [AudioPlayer](audio-player.md) |
| [SceneCard](scene-card.md) | Çocuk cevabı resme bakarak bulacaksa | [LearningImage](learning-image.md) |
| [SceneCard](scene-card.md) | Nesneler sahnenin içinde aranacaksa | [HiddenObject](hidden-object.md) |
| [SceneCard](scene-card.md) | Yalnızca soru cümlesi okunacaksa | [QuestionHeader](question-header.md) |
| [SceneCard](scene-card.md) | Sesin süresi ve hızı da görünecekse | [AudioPlayer](audio-player.md) |
| [LearningImage](learning-image.md) | Bir iş adım adım anlatılacaksa | [ProcessFrames](process-frames.md) |
| [LearningImage](learning-image.md) | Tek kelime öğretiliyorsa | [WordCard](word-card.md) |
| [LearningImage](learning-image.md) | Görselde bir şey aranacaksa | [HiddenObject](hidden-object.md) |
| [LearningImage](learning-image.md) | Sayfanın süsü ise | [Image](image.md) |
| [ProcessFrames](process-frames.md) | Tek görsel yetiyorsa | [LearningImage](learning-image.md) |
| [ProcessFrames](process-frames.md) | Çocuğun kendi ilerlemesi gösterilecekse | [Stepper](stepper.md) |
| [ProcessFrames](process-frames.md) | İki şey eşleştirilecekse | [MatchPair](match-pair.md) |
| [AnswerOption](answer-option.md) | Soru şıkları, denemeleri ve sırasıyla birlikte kurulacaksa | [AnswerGroup](answer-group.md) |
| [AnswerOption](answer-option.md) | Doğru cevabı olmayan bir seçimse | [RadioGroup](radio-group.md) |
| [AnswerOption](answer-option.md) | Kelime ile çizim eşlenecekse | [MatchPair](match-pair.md) |
| [AnswerOption](answer-option.md) | Birden çok şey seçilecekse | [CheckboxGroup](checkbox-group.md) |
| [AnswerGroup](answer-group.md) | Doğru cevabı yoksa | [RadioGroup](radio-group.md) |
| [AnswerGroup](answer-group.md) | Harf harf yazılacaksa | [SpellRow](spell-row.md) |
| [AnswerGroup](answer-group.md) | İki sütun eşlenecekse | [MatchPair](match-pair.md) |
| [AnswerGroup](answer-group.md) | Kareler sıraya dizilecekse | [ProcessFrames](process-frames.md) |
| [FeedbackBar](feedback-bar.md) | Görev ya da şehir bittiyse | [Celebration](celebration.md) |
| [FeedbackBar](feedback-bar.md) | Kısa bir haber verilecekse | [Toast](toast.md) |
| [FeedbackBar](feedback-bar.md) | Bağlantı koptuysa | [OfflineState](offline-state.md) |
| [HintButton](hint-button.md) | Cevaptan hemen sonra tek cümle söylenecekse | [FeedbackBar](feedback-bar.md) |
| [HintButton](hint-button.md) | Bir alanın ne istediği anlatılacaksa | [Tooltip](tooltip.md) |
| [HintButton](hint-button.md) | Konu anlatılacaksa | [LearningImage](learning-image.md) |
| [LessonProgress](lesson-progress.md) | Dört becerinin ilerlemesi gösterilecekse | [SkillProgress](skill-progress.md) |
| [LessonProgress](lesson-progress.md) | Bir dosya ya da indirme beklenecekse | [ProgressBar](progress-bar.md) |
| [LessonProgress](lesson-progress.md) | Adımların adı varsa | [Stepper](stepper.md) |
| [LessonProgress](lesson-progress.md) | Yıldızlar gösterilecekse | [TaskStars](task-stars.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [QuestionHeader](question-header.md) | React ve React Native | Çocuk | `lg` |
| [SceneCard](scene-card.md) | React ve React Native | Çocuk | `md` `lg` |
| [LearningImage](learning-image.md) | React ve React Native | Çocuk | `md` `lg` |
| [ProcessFrames](process-frames.md) | React ve React Native | Çocuk | `md` `lg` |
| [AnswerOption](answer-option.md) | React ve React Native | Çocuk | `lg` `xl` |
| [AnswerGroup](answer-group.md) | React ve React Native | Çocuk | `lg` `xl` |
| [FeedbackBar](feedback-bar.md) | React ve React Native | Çocuk | `lg` |
| [HintButton](hint-button.md) | React ve React Native | Çocuk | `md` `lg` |
| [LessonProgress](lesson-progress.md) | React ve React Native | Çocuk | `lg` |
