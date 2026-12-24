---
description: "Liste, tablo, görsel ve kart. Bilgiyi okunur hâle getirir."
icon: table
tone: sun
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Veri ve içerik

Bu grupta 12 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td><a href="../.gitbook/assets/kapak/list-item--default-dar.webp">kapak/list-item--default-dar.webp</a></td></tr><tr><td><strong>Table</strong></td><td>Aynı türden kayıtları sütunlarla yan yana gösterir; dar kapta her satır bir kart olur.</td><td><a href="table.md">table.md</a></td><td><a href="../.gitbook/assets/kapak/table--default-dar.webp">kapak/table--default-dar.webp</a></td></tr><tr><td><strong>Accordion</strong></td><td>Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik.</td><td><a href="accordion.md">accordion.md</a></td><td><a href="../.gitbook/assets/kapak/accordion--default-dar.webp">kapak/accordion--default-dar.webp</a></td></tr><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td><a href="../.gitbook/assets/kapak/progress-bar--default-dar.webp">kapak/progress-bar--default-dar.webp</a></td></tr><tr><td><strong>Spinner</strong></td><td>Bir şey beklenirken pati izinin dört parmağını sırayla doldurur.</td><td><a href="spinner.md">spinner.md</a></td><td><a href="../.gitbook/assets/kapak/spinner--default-dar.webp">kapak/spinner--default-dar.webp</a></td></tr><tr><td><strong>Skeleton</strong></td><td>İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim.</td><td><a href="skeleton.md">skeleton.md</a></td><td><a href="../.gitbook/assets/kapak/skeleton--default-dar.webp">kapak/skeleton--default-dar.webp</a></td></tr><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="empty-state.md">empty-state.md</a></td><td><a href="../.gitbook/assets/kapak/empty-state--default-dar.webp">kapak/empty-state--default-dar.webp</a></td></tr><tr><td><strong>Collapsible</strong></td><td>İçeriğin devamını yerinde açan tek buton.</td><td><a href="collapsible.md">collapsible.md</a></td><td><a href="../.gitbook/assets/kapak/collapsible--default-dar.webp">kapak/collapsible--default-dar.webp</a></td></tr><tr><td><strong>Carousel</strong></td><td>Aynı türden birkaç kartı yana dizer; parmakla ya da butonla tek tek gezilir.</td><td><a href="carousel.md">carousel.md</a></td><td><a href="../.gitbook/assets/kapak/carousel--default-dar.webp">kapak/carousel--default-dar.webp</a></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="description-list.md">description-list.md</a></td><td><a href="../.gitbook/assets/kapak/description-list--default-dar.webp">kapak/description-list--default-dar.webp</a></td></tr><tr><td><strong>AudioPlayer</strong></td><td>Hikâye gibi uzun bir sesi çalar ve yazılı hâlini gösterir.</td><td><a href="audio-player.md">audio-player.md</a></td><td><a href="../.gitbook/assets/kapak/audio-player--default-dar.webp">kapak/audio-player--default-dar.webp</a></td></tr><tr><td><strong>VideoPlayer</strong></td><td>Kısa bir anlatım videosunu altyazısıyla oynatır.</td><td><a href="video-player.md">video-player.md</a></td><td><a href="../.gitbook/assets/kapak/video-player--default-dar.webp">kapak/video-player--default-dar.webp</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [ListItem](list-item.md) | Resimle anlatılan az sayıda seçenek varsa | [Card](card.md) |
| [ListItem](list-item.md) | Sorunun cevabıysa | [AnswerOption](answer-option.md) |
| [ListItem](list-item.md) | Bir ayar açılıp kapanıyorsa | [Switch](switch.md) |
| [ListItem](list-item.md) | Satırlar sütun sütun karşılaştırılıyorsa | [Table](table.md) |
| [ListItem](list-item.md) | Yalnızca ad ve değer çiftleri okunuyorsa | [DescriptionList](description-list.md) |
| [Table](table.md) | Tek bir kaydın bilgileri gösterilecekse | [DescriptionList](description-list.md) |
| [Table](table.md) | Satırda yalnızca bir ad ve bir ok varsa | [ListItem](list-item.md) |
| [Table](table.md) | Çocuk ekranında. Sütunlu bilgi çocuğa göre değildir | [Card](card.md) |
| [Accordion](accordion.md) | Tek bir parça açılacaksa | [Collapsible](collapsible.md) |
| [Accordion](accordion.md) | Bölümler arasında sık sık gidip gelinecekse | [Tabs](tabs.md) |
| [Accordion](accordion.md) | Herkes hepsini okuyacaksa | [Heading](heading.md) |
| [Accordion](accordion.md) | Satıra basınca başka ekrana gidilecekse | [ListItem](list-item.md) |
| [ProgressBar](progress-bar.md) | Görevin içindeki soru sayısı gösterilecekse | [LessonProgress](lesson-progress.md) |
| [ProgressBar](progress-bar.md) | Okuma, dinleme, konuşma ve yazma gösterilecekse | [PawProgress](paw-progress.md) |
| [ProgressBar](progress-bar.md) | Bekleme kısaysa | [Spinner](spinner.md) |
| [ProgressBar](progress-bar.md) | Kurulumun adımları gösterilecekse | [Stepper](stepper.md) |
| [Spinner](spinner.md) | Bütün ekran beklenecekse | [LoadingPaws](loading-paws.md) |
| [Spinner](spinner.md) | Gelecek içeriğin yeri belliyse | [Skeleton](skeleton.md) |
| [Spinner](spinner.md) | Ne kadarının bittiği biliniyorsa | [ProgressBar](progress-bar.md) |
| [Spinner](spinner.md) | Bir butonun işi sürüyorsa | [Button](button.md) |
| [Skeleton](skeleton.md) | Bütün ekran yükleniyorsa | [LoadingPaws](loading-paws.md) |
| [Skeleton](skeleton.md) | Beklenen şey butona basınca başladıysa: butonun kendi `loading` hâli vardır | [Button](button.md) |
| [Skeleton](skeleton.md) | Ne kadarının bittiği biliniyorsa | [ProgressBar](progress-bar.md) |
| [Skeleton](skeleton.md) | Hiç içerik yoksa | [EmptyState](empty-state.md) |
| [EmptyState](empty-state.md) | İçerik yoldaysa | [Skeleton](skeleton.md) |
| [EmptyState](empty-state.md) | Bağlantı yoksa | [OfflineState](offline-state.md) |
| [EmptyState](empty-state.md) | Günün işi bittiyse | [DayDone](day-done.md) |
| [Collapsible](collapsible.md) | Birden çok bölüm alt alta geliyorsa | [Accordion](accordion.md) |
| [Collapsible](collapsible.md) | Okunması zorunlu bir uyarıysa | [Alert](alert.md) |
| [Collapsible](collapsible.md) | Kısa bir açıklamaysa | [Tooltip](tooltip.md) |
| [Collapsible](collapsible.md) | Ayrı bir ekran dolduracak kadar uzunsa | [Link](link.md) |
| [Carousel](carousel.md) | Kartların hepsi görülmek zorundaysa | [Grid](grid.md) |
| [Carousel](carousel.md) | Yetişkin uzun bir listede gezecekse | [Pagination](pagination.md) |
| [Carousel](carousel.md) | Ders içindeki sorular arasında | [LessonProgress](lesson-progress.md) |
| [Carousel](carousel.md) | Şehirler sırayla açılacaksa | [JourneyMap](journey-map.md) |
| [DescriptionList](description-list.md) | Aynı bilgi birçok kayıt için yan yana karşılaştırılacaksa | [Table](table.md) |
| [DescriptionList](description-list.md) | Değerler burada değiştirilecekse | [TextField](text-field.md) |
| [DescriptionList](description-list.md) | Satıra dokununca başka sayfa açılacaksa | [ListItem](list-item.md) |
| [AudioPlayer](audio-player.md) | Tek bir kelime ya da cümle çalınacaksa | [AudioButton](audio-button.md) |
| [AudioPlayer](audio-player.md) | Görüntü de varsa | [VideoPlayer](video-player.md) |
| [AudioPlayer](audio-player.md) | Yalnızca ne kadar kaldığı gösterilecekse | [ProgressBar](progress-bar.md) |
| [VideoPlayer](video-player.md) | Yalnızca ses varsa | [AudioPlayer](audio-player.md) |
| [VideoPlayer](video-player.md) | Tek kare yetiyorsa | [LearningImage](learning-image.md) |
| [VideoPlayer](video-player.md) | Tofy bir şeye tepki verecekse | [TofyStage](tofy-stage.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [ListItem](list-item.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` |
| [Table](table.md) | React ve React Native | Yetişkin | `xs` `sm` `md` |
| [Accordion](accordion.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [ProgressBar](progress-bar.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` |
| [Spinner](spinner.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` |
| [Skeleton](skeleton.md) | React ve React Native | Çocuk ve Yetişkin |  |
| [EmptyState](empty-state.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [Collapsible](collapsible.md) | React ve React Native | Çocuk ve Yetişkin |  |
| [Carousel](carousel.md) | React ve React Native | Çocuk ve Yetişkin |  |
| [DescriptionList](description-list.md) | React ve React Native | Yetişkin | `sm` `md` |
| [AudioPlayer](audio-player.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [VideoPlayer](video-player.md) | React ve React Native | Çocuk ve Yetişkin | `md` `full` |
