---
description: "Dokununca bir iş yapan parçalar. Ekranda tek ana iş vardır."
icon: hand-pointer
tone: accent
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Eylem

Bu grupta 10 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td><a href="../.gitbook/assets/kapak/button--primary-dar.png">kapak/button--primary-dar.png</a></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td><a href="../.gitbook/assets/bilesen/icon-button/known-icons-yap.png">bilesen/icon-button/known-icons-yap.png</a></td></tr><tr><td><strong>Link</strong></td><td>Başka bir sayfaya ya da belgeye götürür.</td><td><a href="link.md">link.md</a></td><td><a href="../.gitbook/assets/kapak/link--in-sentence-dar.png">kapak/link--in-sentence-dar.png</a></td></tr><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="chip.md">chip.md</a></td><td><a href="../.gitbook/assets/kapak/chip--default-dar.png">kapak/chip--default-dar.png</a></td></tr><tr><td><strong>Toolbar</strong></td><td>Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında.</td><td><a href="toolbar.md">toolbar.md</a></td><td><a href="../.gitbook/assets/kapak/toolbar--default-dar.png">kapak/toolbar--default-dar.png</a></td></tr><tr><td><strong>SwipeActions</strong></td><td>iOS ve Android’de satırı kaydırınca çıkan ve satırdaki menüde de duran en fazla iki iş.</td><td><a href="swipe-actions.md">swipe-actions.md</a></td><td><a href="../.gitbook/assets/kapak/swipe-actions--default-native.png">kapak/swipe-actions--default-native.png</a></td></tr><tr><td><strong>PullToRefresh</strong></td><td>iOS ve Android’de listeyi aşağı çekerek ya da butona basarak yenileme.</td><td><a href="pull-to-refresh.md">pull-to-refresh.md</a></td><td><a href="../.gitbook/assets/bilesen/pull-to-refresh/one-indicator-yap.png">bilesen/pull-to-refresh/one-indicator-yap.png</a></td></tr><tr><td><strong>ButtonGroup</strong></td><td>Aynı şey üstünde çalışan butonları bir arada tutar: bitişik ya da aralıklı.</td><td><a href="button-group.md">button-group.md</a></td><td><a href="../.gitbook/assets/kapak/button-group--default-dar.png">kapak/button-group--default-dar.png</a></td></tr><tr><td><strong>ToggleButton</strong></td><td>Basınca açık kalan, yeniden basınca kapanan buton: altyazı, yavaş ses.</td><td><a href="toggle-button.md">toggle-button.md</a></td><td><a href="../.gitbook/assets/kapak/toggle-button--default-dar.png">kapak/toggle-button--default-dar.png</a></td></tr><tr><td><strong>CopyButton</strong></td><td>Kısa bir yazıyı panoya alan buton: sınıf kodu, davet bağlantısı.</td><td><a href="copy-button.md">copy-button.md</a></td><td><a href="../.gitbook/assets/kapak/copy-button--default-dar.png">kapak/copy-button--default-dar.png</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [Button](button.md) | Yalnızca başka bir sayfaya götürüyorsa | [Link](link.md) |
| [Button](button.md) | Yazıya yer yoksa ve ikon tek başına anlaşılıyorsa | [IconButton](icon-button.md) |
| [Button](button.md) | Sorunun cevabıysa | [AnswerOption](answer-option.md) |
| [Button](button.md) | Birkaç seçenekten biri seçiliyorsa | [SegmentedControl](segmented-control.md) |
| [IconButton](icon-button.md) | İkonun anlamı tek başına belli değilse | [Button](button.md) |
| [IconButton](icon-button.md) | Ekranın ana işiyse | [Button](button.md) |
| [IconButton](icon-button.md) | Bir ses çalacaksa | [AudioButton](audio-button.md) |
| [IconButton](icon-button.md) | Birden çok işi açacaksa | [DropdownMenu](dropdown-menu.md) |
| [Link](link.md) | Bir iş yapıyorsa: kaydetmek, göndermek, başlatmak | [Button](button.md) |
| [Link](link.md) | Satırın tamamı bir sayfaya gidiyorsa | [ListItem](list-item.md) |
| [Link](link.md) | Uygulamanın ana sayfaları arasında geçiliyorsa | [NavigationBar](navigation-bar.md) |
| [Chip](chip.md) | Yalnızca bir seçenek seçilecekse ve seçenek beşten azsa | [SegmentedControl](segmented-control.md) |
| [Chip](chip.md) | Yalnızca durum söylenecekse | [Badge](badge.md) |
| [Chip](chip.md) | Ekranın ana işi başlatılacaksa | [Button](button.md) |
| [Chip](chip.md) | Bir sorunun cevabıysa | [AnswerGroup](answer-group.md) |
| [Toolbar](toolbar.md) | Ekranda tek ana iş varsa | [ActionBar](action-bar.md) |
| [Toolbar](toolbar.md) | İşler seyrek kullanılıyorsa | [DropdownMenu](dropdown-menu.md) |
| [Toolbar](toolbar.md) | Seçeneklerden biri seçilecekse | [SegmentedControl](segmented-control.md) |
| [Toolbar](toolbar.md) | Bölümler arasında geçilecekse | [Tabs](tabs.md) |
| [SwipeActions](swipe-actions.md) | İkiden çok iş varsa | [DropdownMenu](dropdown-menu.md) |
| [SwipeActions](swipe-actions.md) | Silinen geri gelmeyecekse önce sorulur | [AlertDialog](alert-dialog.md) |
| [SwipeActions](swipe-actions.md) | Çocuk ekranında. Gizli hareket orada kullanılmaz | [Button](button.md) |
| [PullToRefresh](pull-to-refresh.md) | Sayfa ilk kez yükleniyorsa | [Skeleton](skeleton.md) |
| [PullToRefresh](pull-to-refresh.md) | Yükleme başarısız olduysa | [Alert](alert.md) |
| [ButtonGroup](button-group.md) | Seçeneklerden biri seçiliyorsa | [SegmentedControl](segmented-control.md) |
| [ButtonGroup](button-group.md) | İkonlu işler çoksa ve sığmayanlar bir menüye girecekse | [Toolbar](toolbar.md) |
| [ButtonGroup](button-group.md) | Ekranın altındaki ana iş ve yanındakiyse | [ActionBar](action-bar.md) |
| [ToggleButton](toggle-button.md) | Ayarlar ekranında kalıcı bir tercihse | [Switch](switch.md) |
| [ToggleButton](toggle-button.md) | Seçeneklerden yalnızca biri açık olacaksa | [SegmentedControl](segmented-control.md) |
| [ToggleButton](toggle-button.md) | Bir listeyi süzüyorsa ya da konu seçtiriyorsa | [Chip](chip.md) |
| [ToggleButton](toggle-button.md) | Yazıya yer yoksa ve ikon tek başına anlaşılıyorsa | [IconButton](icon-button.md) |
| [CopyButton](copy-button.md) | Bağlantı başka bir telefonda açılacaksa | [QRCode](qrcode.md) |
| [CopyButton](copy-button.md) | Bağlantı buradan bir kişiye gönderilecekse | [Button](button.md) |
| [CopyButton](copy-button.md) | Yazı değiştirilebiliyorsa | [TextField](text-field.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [Button](button.md) | React ve React Native | Çocuk ve Yetişkin | `xs` `sm` `md` `lg` `xl` |
| [IconButton](icon-button.md) | React ve React Native | Çocuk ve Yetişkin | `xs` `sm` `md` `lg` `xl` |
| [Link](link.md) | React ve React Native | Çocuk ve Yetişkin |  |
| [Chip](chip.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` |
| [Toolbar](toolbar.md) | React ve React Native | Yetişkin | `xs` `sm` `md` |
| [SwipeActions](swipe-actions.md) | Yalnızca React Native | Yetişkin |  |
| [PullToRefresh](pull-to-refresh.md) | Yalnızca React Native | Yetişkin |  |
| [ButtonGroup](button-group.md) | React ve React Native | Çocuk ve Yetişkin | `xs` `sm` `md` `lg` `xl` |
| [ToggleButton](toggle-button.md) | React ve React Native | Çocuk ve Yetişkin | `xs` `sm` `md` `lg` `xl` |
| [CopyButton](copy-button.md) | React ve React Native | Yetişkin | `xs` `sm` `md` `lg` `xl` |
