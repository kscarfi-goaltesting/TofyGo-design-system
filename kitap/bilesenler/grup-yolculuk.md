---
description: "Harita, pasaport, damga ve pati. Kazanılan hiçbir şey eksilmez."
icon: passport
tone: finale
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Yolculuk

Bu grupta 9 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td><a href="../.gitbook/assets/kapak/skill-progress--default-dar.png">kapak/skill-progress--default-dar.png</a></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td><a href="../.gitbook/assets/kapak/stamp--default-dar.png">kapak/stamp--default-dar.png</a></td></tr><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="passport-page.md">passport-page.md</a></td><td><a href="../.gitbook/assets/kapak/passport-page--default-dar.png">kapak/passport-page--default-dar.png</a></td></tr><tr><td><strong>StampPress</strong></td><td>Kazanılan damgayı çocuğun kendi eliyle bastığı pasaport sayfası.</td><td><a href="stamp-press.md">stamp-press.md</a></td><td><a href="../.gitbook/assets/bilesen/stamp-press/own-hand-yap.png">bilesen/stamp-press/own-hand-yap.png</a></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="journey-map.md">journey-map.md</a></td><td><a href="../.gitbook/assets/kapak/journey-map--default-dar.png">kapak/journey-map--default-dar.png</a></td></tr><tr><td><strong>CityWindow</strong></td><td>Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.</td><td><a href="city-window.md">city-window.md</a></td><td><a href="../.gitbook/assets/kapak/city-window--default-dar.png">kapak/city-window--default-dar.png</a></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="visited-days.md">visited-days.md</a></td><td><a href="../.gitbook/assets/kapak/visited-days--default-dar.png">kapak/visited-days--default-dar.png</a></td></tr><tr><td><strong>InkCounter</strong></td><td>Çocuğun görevlerden topladığı mürekkep damlalarını sayar.</td><td><a href="ink-counter.md">ink-counter.md</a></td><td><a href="../.gitbook/assets/kapak/ink-counter--default-dar.png">kapak/ink-counter--default-dar.png</a></td></tr><tr><td><strong>TaskStars</strong></td><td>Biten bir görevin dört üzerinden kaç yıldız aldığını gösterir.</td><td><a href="task-stars.md">task-stars.md</a></td><td><a href="../.gitbook/assets/kapak/task-stars--default-dar.png">kapak/task-stars--default-dar.png</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [SkillProgress](skill-progress.md) | Dersteki soru sayısı gösterilecekse | [LessonProgress](lesson-progress.md) |
| [SkillProgress](skill-progress.md) | Bekleme gösterilecekse | [LoadingState](loading-state.md) |
| [SkillProgress](skill-progress.md) | Şehir bittiyse ve pasaportta duracaksa | [Stamp](stamp.md) |
| [Stamp](stamp.md) | Damgaların tamamı gösterilecekse | [PassportPage](passport-page.md) |
| [Stamp](stamp.md) | Kazanılan damgayı çocuk basacaksa | [StampPress](stamp-press.md) |
| [Stamp](stamp.md) | Şehir daha bitmediyse ve ilerleme gösterilecekse | [SkillProgress](skill-progress.md) |
| [Stamp](stamp.md) | Şehrin büyük resmi gerekiyorsa | [CityWindow](city-window.md) |
| [PassportPage](passport-page.md) | Yeni kazanılan damgayı çocuk basacaksa | [StampPress](stamp-press.md) |
| [PassportPage](passport-page.md) | Tek bir damga gösterilecekse | [Stamp](stamp.md) |
| [PassportPage](passport-page.md) | Şehirler arası yol gösterilecekse | [JourneyMap](journey-map.md) |
| [PassportPage](passport-page.md) | Gelinen günler gösterilecekse | [VisitedDays](visited-days.md) |
| [StampPress](stamp-press.md) | Yalnızca basılmış damgalar gösterilecekse | [PassportPage](passport-page.md) |
| [StampPress](stamp-press.md) | Tek bir damga gösterilecekse | [Stamp](stamp.md) |
| [StampPress](stamp-press.md) | Şehrin bitişi bütün ekranda kutlanacaksa | [Celebration](celebration.md) |
| [JourneyMap](journey-map.md) | Toplanan damgalar gösterilecekse | [PassportPage](passport-page.md) |
| [JourneyMap](journey-map.md) | Bir şehrin içindeki beceriler gösterilecekse | [SkillProgress](skill-progress.md) |
| [JourneyMap](journey-map.md) | Dersin adımları gösterilecekse | [LessonProgress](lesson-progress.md) |
| [CityWindow](city-window.md) | Şehirler arasından seçim yapılacaksa | [JourneyMap](journey-map.md) |
| [CityWindow](city-window.md) | Biten şehir gösterilecekse | [Stamp](stamp.md) |
| [CityWindow](city-window.md) | Becerilerin ilerlemesi gösterilecekse | [SkillProgress](skill-progress.md) |
| [VisitedDays](visited-days.md) | Tarih seçtirilecekse | [Calendar](calendar.md) |
| [VisitedDays](visited-days.md) | Şehrin ilerlemesi gösterilecekse | [SkillProgress](skill-progress.md) |
| [VisitedDays](visited-days.md) | Toplanan ödül gösterilecekse | [InkCounter](ink-counter.md) |
| [InkCounter](ink-counter.md) | Gelinen günler sayılacaksa | [VisitedDays](visited-days.md) |
| [InkCounter](ink-counter.md) | Bir görevin sonucu gösterilecekse | [TaskStars](task-stars.md) |
| [InkCounter](ink-counter.md) | Bildirim sayısı gösterilecekse | [Indicator](indicator.md) |
| [TaskStars](task-stars.md) | Şehrin becerileri gösterilecekse | [SkillProgress](skill-progress.md) |
| [TaskStars](task-stars.md) | Toplanan bir sayı gösterilecekse | [InkCounter](ink-counter.md) |
| [TaskStars](task-stars.md) | Dersin neresinde olunduğu gösterilecekse | [LessonProgress](lesson-progress.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [SkillProgress](skill-progress.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` `xl` |
| [Stamp](stamp.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` `xl` |
| [PassportPage](passport-page.md) | React ve React Native | Çocuk | `md` `lg` |
| [StampPress](stamp-press.md) | React ve React Native | Çocuk |  |
| [JourneyMap](journey-map.md) | React ve React Native | Çocuk | `full` |
| [CityWindow](city-window.md) | React ve React Native | Çocuk | `lg` `xl` |
| [VisitedDays](visited-days.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [InkCounter](ink-counter.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` |
| [TaskStars](task-stars.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` |
