---
description: "Ekranın üstünde açılan parçalar. Kapanınca kaldığınız yere dönersiniz."
icon: layer-group
tone: dusk
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Açılır katman

Bu grupta 9 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="dialog.md">dialog.md</a></td><td><a href="../.gitbook/assets/kapak/dialog--default-dar.webp">kapak/dialog--default-dar.webp</a></td></tr><tr><td><strong>Sheet</strong></td><td>Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.</td><td><a href="sheet.md">sheet.md</a></td><td><a href="../.gitbook/assets/kapak/sheet--default-dar.webp">kapak/sheet--default-dar.webp</a></td></tr><tr><td><strong>Popover</strong></td><td>Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.</td><td><a href="popover.md">popover.md</a></td><td><a href="../.gitbook/assets/kapak/popover--default-dar.webp">kapak/popover--default-dar.webp</a></td></tr><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="dropdown-menu.md">dropdown-menu.md</a></td><td><a href="../.gitbook/assets/kapak/dropdown-menu--default-dar.webp">kapak/dropdown-menu--default-dar.webp</a></td></tr><tr><td><strong>Tooltip</strong></td><td>Bir butona bağlı, bir cümlelik açıklama.</td><td><a href="tooltip.md">tooltip.md</a></td><td><a href="../.gitbook/assets/kapak/tooltip--default-dar.webp">kapak/tooltip--default-dar.webp</a></td></tr><tr><td><strong>Toast</strong></td><td>Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.</td><td><a href="toast.md">toast.md</a></td><td><a href="../.gitbook/assets/kapak/toast--default-dar.webp">kapak/toast--default-dar.webp</a></td></tr><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td><a href="../.gitbook/assets/kapak/alert--default-dar.webp">kapak/alert--default-dar.webp</a></td></tr><tr><td><strong>Banner</strong></td><td>Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir.</td><td><a href="banner.md">banner.md</a></td><td><a href="../.gitbook/assets/kapak/banner--default-dar.webp">kapak/banner--default-dar.webp</a></td></tr><tr><td><strong>ContextMenu</strong></td><td>Bir satır ya da kart için sağ tıkla, uzun basarak veya üç noktayla açılan menü.</td><td><a href="context-menu.md">context-menu.md</a></td><td><a href="../.gitbook/assets/kapak/context-menu--default-dar.webp">kapak/context-menu--default-dar.webp</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [Dialog](dialog.md) | Yalnızca bir şeyin olduğunu söylüyorsan | [Toast](toast.md) |
| [Dialog](dialog.md) | Uzun bir liste ya da seçim gösterilecekse | [Sheet](sheet.md) |
| [Dialog](dialog.md) | Çocuk bir ekrandan çıkıyorsa pencere açma, doğrudan çıksın | [IconButton](icon-button.md) |
| [Dialog](dialog.md) | Ayarlar ya da mağaza çocuk ekranından açılacaksa | [ParentGate](parent-gate.md) |
| [Sheet](sheet.md) | Bir karar isteniyorsa | [Dialog](dialog.md) |
| [Sheet](sheet.md) | Bir butona bağlı kısa bir açıklamaysa | [Popover](popover.md) |
| [Sheet](sheet.md) | İçerik başlı başına bir sayfaysa yeni ekran aç | [ScreenTransition](screen-transition.md) |
| [Popover](popover.md) | Bir karar verilmesi gerekiyorsa | [Dialog](dialog.md) |
| [Popover](popover.md) | Yalnızca iş listesiyse | [DropdownMenu](dropdown-menu.md) |
| [Popover](popover.md) | Bir butonun adını söyleyecekse | [Tooltip](tooltip.md) |
| [Popover](popover.md) | Bilgi her çocuğa gerekliyse | [Alert](alert.md) |
| [DropdownMenu](dropdown-menu.md) | Yalnızca bir ya da iki iş varsa | [Button](button.md) |
| [DropdownMenu](dropdown-menu.md) | Formda bir değer seçilecekse | [Select](select.md) |
| [DropdownMenu](dropdown-menu.md) | Kullanıcı sayfadan sayfaya geçecekse | [SideNavigation](side-navigation.md) |
| [DropdownMenu](dropdown-menu.md) | Çocuk ekranındaysa işi kendi butonuyla göster | [Button](button.md) |
| [Tooltip](tooltip.md) | Bilgi olmadan iş yapılamıyorsa, onu ekrana yaz | [Text](text.md) |
| [Tooltip](tooltip.md) | İçinde buton, bağlantı ya da resim olacaksa | [Popover](popover.md) |
| [Tooltip](tooltip.md) | Bir alanın nasıl doldurulacağı anlatılacaksa, alanın açıklamasını kullan | [TextField](text-field.md) |
| [Toast](toast.md) | Bilgi okunmadan gitmemeliyse | [Alert](alert.md) |
| [Toast](toast.md) | Sayfanın tamamını ilgilendiriyorsa | [Banner](banner.md) |
| [Toast](toast.md) | Yanıt bekleniyorsa | [Dialog](dialog.md) |
| [Toast](toast.md) | Bir cevabın sonucuysa | [FeedbackBar](feedback-bar.md) |
| [Toast](toast.md) | Bir alanın hatasıysa | [TextField](text-field.md) |
| [Alert](alert.md) | Birkaç saniye görünüp gidecek kısa haberse | [Toast](toast.md) |
| [Alert](alert.md) | Bütün ekranı ilgilendiriyorsa, örneğin internet yoksa | [Banner](banner.md) |
| [Alert](alert.md) | Sorunun sonucunu söylüyorsa | [FeedbackBar](feedback-bar.md) |
| [Alert](alert.md) | Tek bir alanla ilgiliyse alanın kendi `message` cümlesi yeter | [TextField](text-field.md) |
| [Alert](alert.md) | Devam etmeden önce onay gerekiyorsa | [Dialog](dialog.md) |
| [Banner](banner.md) | Sayfanın tek bir bölümüyle ilgiliyse | [Alert](alert.md) |
| [Banner](banner.md) | Biten bir işi söyleyip gidecekse | [Toast](toast.md) |
| [Banner](banner.md) | Devam etmeden önce karar gerekiyorsa | [Dialog](dialog.md) |
| [ContextMenu](context-menu.md) | Tek bir buton yetiyorsa | [Button](button.md) |
| [ContextMenu](context-menu.md) | Menü bir satıra değil sayfaya aitse | [DropdownMenu](dropdown-menu.md) |
| [ContextMenu](context-menu.md) | Satırın tek işi açılmaksa | [ListItem](list-item.md) |
| [ContextMenu](context-menu.md) | Telefonda satırı kaydırarak yapılacak tek iş varsa | [SwipeActions](swipe-actions.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [Dialog](dialog.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` |
| [Sheet](sheet.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` `full` |
| [Popover](popover.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` |
| [DropdownMenu](dropdown-menu.md) | React ve React Native | Yetişkin | `sm` `md` |
| [Tooltip](tooltip.md) | React ve React Native | Çocuk ve Yetişkin | `md` |
| [Toast](toast.md) | React ve React Native | Çocuk ve Yetişkin | `md` |
| [Alert](alert.md) | React ve React Native | Çocuk ve Yetişkin | `md` |
| [Banner](banner.md) | React ve React Native | Çocuk ve Yetişkin | `md` |
| [ContextMenu](context-menu.md) | React ve React Native | Yetişkin | `sm` `md` |
