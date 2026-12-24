---
description: "Nerede olduğunu gösterir, başka yere götürür."
icon: compass
tone: mint
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Gezinme

Bu grupta 9 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td><a href="../.gitbook/assets/kapak/navigation-bar--default-dar.webp">kapak/navigation-bar--default-dar.webp</a></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="page-header.md">page-header.md</a></td><td><a href="../.gitbook/assets/kapak/page-header--default-dar.webp">kapak/page-header--default-dar.webp</a></td></tr><tr><td><strong>Tabs</strong></td><td>Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.</td><td><a href="tabs.md">tabs.md</a></td><td><a href="../.gitbook/assets/kapak/tabs--default-dar.webp">kapak/tabs--default-dar.webp</a></td></tr><tr><td><strong>Breadcrumbs</strong></td><td>Yetişkin ekranında bulunulan sayfanın yolu ve üst sayfalara dönüş.</td><td><a href="breadcrumbs.md">breadcrumbs.md</a></td><td><a href="../.gitbook/assets/kapak/breadcrumbs--default-dar.webp">kapak/breadcrumbs--default-dar.webp</a></td></tr><tr><td><strong>Pagination</strong></td><td>Uzun bir listeyi sayfalara böler ve sayfalar arasında gezdirir.</td><td><a href="pagination.md">pagination.md</a></td><td><a href="../.gitbook/assets/kapak/pagination--default-dar.webp">kapak/pagination--default-dar.webp</a></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="stepper.md">stepper.md</a></td><td><a href="../.gitbook/assets/kapak/stepper--default-dar.webp">kapak/stepper--default-dar.webp</a></td></tr><tr><td><strong>SkipLink</strong></td><td>Klavyeyle gelen kişiyi menüyü atlayıp doğrudan içeriğe götüren, yalnızca web’de bulunan bağlantı.</td><td><a href="skip-link.md">skip-link.md</a></td><td><a href="../.gitbook/assets/kapak/skip-link--default-dar.webp">kapak/skip-link--default-dar.webp</a></td></tr><tr><td><strong>SideNavigation</strong></td><td>iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.</td><td><a href="side-navigation.md">side-navigation.md</a></td><td><a href="../.gitbook/assets/kapak/side-navigation--default-dar.webp">kapak/side-navigation--default-dar.webp</a></td></tr><tr><td><strong>ActionBar</strong></td><td>Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır.</td><td><a href="action-bar.md">action-bar.md</a></td><td><a href="../.gitbook/assets/kapak/action-bar--default-dar.webp">kapak/action-bar--default-dar.webp</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [NavigationBar](navigation-bar.md) | iPad’de ve masaüstünde, kap 840 pikselden genişse | [SideNavigation](side-navigation.md) |
| [NavigationBar](navigation-bar.md) | Aynı sayfanın bölümleri arasında geçilecekse | [Tabs](tabs.md) |
| [NavigationBar](navigation-bar.md) | Ekranda tek bir iş varsa: soru, damga anı, kayıt | [Button](button.md) |
| [PageHeader](page-header.md) | Sayfanın içindeki bölümün adı için | [Heading](heading.md) |
| [PageHeader](page-header.md) | Sayfa yolun derininde duruyorsa üstüne eklenir | [Breadcrumbs](breadcrumbs.md) |
| [PageHeader](page-header.md) | Soru ekranında. Orada ilerleme çubuğu ve kapatma vardır | [LessonProgress](lesson-progress.md) |
| [Tabs](tabs.md) | Uygulamanın ana ekranları arasında geçilecekse | [NavigationBar](navigation-bar.md) |
| [Tabs](tabs.md) | Aynı içeriğin görünüşü değişecekse | [SegmentedControl](segmented-control.md) |
| [Tabs](tabs.md) | Bölümler karşılaştırılacaksa | [Grid](grid.md) |
| [Tabs](tabs.md) | Adımlar sırayla yapılacaksa | [Stepper](stepper.md) |
| [Breadcrumbs](breadcrumbs.md) | Tek üst sayfa varsa | [PageHeader](page-header.md) |
| [Breadcrumbs](breadcrumbs.md) | Adımlar sırayla yapılıyorsa | [Stepper](stepper.md) |
| [Breadcrumbs](breadcrumbs.md) | Çocuk ekranında. Çocuk geri butonunu kullanır | [PageHeader](page-header.md) |
| [Pagination](pagination.md) | Sırayla geçilen kurulum adımlarında | [Stepper](stepper.md) |
| [Pagination](pagination.md) | Birkaç kart yana kayacaksa | [Carousel](carousel.md) |
| [Pagination](pagination.md) | Aynı sayfanın bölümleri arasında geçilecekse | [Tabs](tabs.md) |
| [Stepper](stepper.md) | Bir dersin soruları ilerliyorsa | [LessonProgress](lesson-progress.md) |
| [Stepper](stepper.md) | Yalnızca bir oran gösterilecekse | [ProgressBar](progress-bar.md) |
| [Stepper](stepper.md) | Bölümler arasında serbestçe geçilecekse | [Tabs](tabs.md) |
| [Stepper](stepper.md) | Dört becerinin ilerlemesiyse | [PawProgress](paw-progress.md) |
| [SkipLink](skip-link.md) | Uygulamada: ekran okuyucu başlıktan başlığa kendisi atlar | [PageHeader](page-header.md) |
| [SkipLink](skip-link.md) | Sayfanın içinde bir bölüme gidilecekse | [Link](link.md) |
| [SideNavigation](side-navigation.md) | Telefonda. Aynı öğe listesi alttaki menüye verilir | [NavigationBar](navigation-bar.md) |
| [SideNavigation](side-navigation.md) | Aynı sayfanın bölümleri arasında geçilecekse | [Tabs](tabs.md) |
| [SideNavigation](side-navigation.md) | Solda sayfalar değil kayıtlar listelenecekse | [SplitView](split-view.md) |
| [ActionBar](action-bar.md) | Cevabın sonucu gösterilecekse | [FeedbackBar](feedback-bar.md) |
| [ActionBar](action-bar.md) | Uygulamanın bölümleri arasında geçilecekse | [NavigationBar](navigation-bar.md) |
| [ActionBar](action-bar.md) | Birçok küçük iş varsa | [Toolbar](toolbar.md) |
| [ActionBar](action-bar.md) | İş kısa bir bölümün içindeyse | [Button](button.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [NavigationBar](navigation-bar.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [PageHeader](page-header.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [Tabs](tabs.md) | React ve React Native | Çocuk ve Yetişkin | `sm` `md` `lg` |
| [Breadcrumbs](breadcrumbs.md) | React ve React Native | Yetişkin | `sm` `md` |
| [Pagination](pagination.md) | React ve React Native | Yetişkin | `xs` `sm` `md` |
| [Stepper](stepper.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [SkipLink](skip-link.md) | Yalnızca React | Çocuk ve Yetişkin |  |
| [SideNavigation](side-navigation.md) | React ve React Native | Çocuk ve Yetişkin | `md` `lg` |
| [ActionBar](action-bar.md) | React ve React Native | Çocuk ve Yetişkin |  |
