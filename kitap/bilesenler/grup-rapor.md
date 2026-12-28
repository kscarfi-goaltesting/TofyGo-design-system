---
description: "Ebeveyn ve öğretmen için sakin özetler. Sıralama ve kıyas yoktur."
icon: chart-simple
tone: notice
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Rapor

Bu grupta 4 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ReportCard</strong></td><td>Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.</td><td><a href="report-card.md">report-card.md</a></td><td><a href="../.gitbook/assets/kapak/report-card--default-dar.png">kapak/report-card--default-dar.png</a></td></tr><tr><td><strong>ReportBars</strong></td><td>Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.</td><td><a href="report-bars.md">report-bars.md</a></td><td><a href="../.gitbook/assets/kapak/report-bars--default-dar.png">kapak/report-bars--default-dar.png</a></td></tr><tr><td><strong>ChildRow</strong></td><td>Listede bir çocuğun satırı: adı ve son yaptığı iş.</td><td><a href="child-row.md">child-row.md</a></td><td><a href="../.gitbook/assets/kapak/child-row--default-dar.png">kapak/child-row--default-dar.png</a></td></tr><tr><td><strong>ActivityRow</strong></td><td>Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.</td><td><a href="activity-row.md">activity-row.md</a></td><td><a href="../.gitbook/assets/kapak/activity-row--default-dar.png">kapak/activity-row--default-dar.png</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [ReportCard](report-card.md) | Yalnızca ad ve değerler sıralanıyorsa | [DescriptionList](description-list.md) |
| [ReportCard](report-card.md) | Çocuğun gördüğü bir ekransa | [PassportPage](passport-page.md) |
| [ReportCard](report-card.md) | Satırlar sütun sütun okunuyorsa | [Table](table.md) |
| [ReportBars](report-bars.md) | Çocuğun dört becerisi gösteriliyorsa | [SkillProgress](skill-progress.md) |
| [ReportBars](report-bars.md) | Tek bir işin ne kadarı bittiği gösteriliyorsa | [ProgressBar](progress-bar.md) |
| [ReportBars](report-bars.md) | Sekizden çok satır varsa | [Table](table.md) |
| [ReportBars](report-bars.md) | Satırlar yalnızca bir listeyi açıyorsa, sayıları karşılaştırılmıyorsa | [Accordion](accordion.md) |
| [ChildRow](child-row.md) | Satır bir çocuğu değil, yapılan bir işi anlatıyorsa | [ActivityRow](activity-row.md) |
| [ChildRow](child-row.md) | Çocuk kendi hesabını seçiyorsa | [Card](card.md) |
| [ChildRow](child-row.md) | Birkaç kişi yalnızca küçük işaretleriyle gösteriliyorsa | [AvatarGroup](avatar-group.md) |
| [ActivityRow](activity-row.md) | Satır bir çocuğu anlatıyorsa | [ChildRow](child-row.md) |
| [ActivityRow](activity-row.md) | Satır bir ayara ya da sayfaya gidiyorsa | [ListItem](list-item.md) |
| [ActivityRow](activity-row.md) | İşlerin sayısı karşılaştırılıyorsa | [ReportBars](report-bars.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [ReportCard](report-card.md) | React ve React Native | Yetişkin | `md` `lg` |
| [ReportBars](report-bars.md) | React ve React Native | Yetişkin | `md` `lg` |
| [ChildRow](child-row.md) | React ve React Native | Yetişkin | `sm` `md` `lg` |
| [ActivityRow](activity-row.md) | React ve React Native | Yetişkin | `sm` `md` `lg` |
