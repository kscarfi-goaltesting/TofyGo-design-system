from tok import *
tok('navigation','NavigationBar ve SideNavigation: ortak öğe ve seçili öğenin yastığı',{
 'radius':(D,'radius.control.lg','Yastığın köşesi'),
 'pillow':(C,'fill.primary.subtle','Seçili öğenin altındaki yumuşak zemin'),
 'pressed.default':(C,'fill.neutral.default'),
 'pressed.selected':(C,'fill.secondary.pressed'),
 'text.default':(C,'text.soft'),
 'text.selected':(C,'text.on-primary-subtle','Yazı koyulaşır, kalınlaşmaz: satır yerinden oynamaz'),
 'icon.default':(C,'icon.soft'),
 'icon.selected':(C,'icon.primary'),
 'fill':(C,'surface.default','Çubuğun ve yan menünün zemini'),
 'border':(C,'border.divider','İçerikle arasındaki çizgi'),
})
tok('navigation-bar','NavigationBar: alttaki ana menü',{
 'height.md':(D,64),'height.lg':(D,80),
 'padding':(D,8,'Çubuğun kenar payı'),
 'gap':(D,4,'İki öğe arası'),
 'item-padding':(D,2,'Kelimenin yastığın yan kenarına payı: beş öğede de kelime sığar'),
 'item-inset.md':(D,8,'Üstteki pay. İki satıra inen kelime ikonların hizasını bozmaz'),'item-inset.lg':(D,12),
 'icon-gap':(D,4,'İkon ile kelime arası'),
 'type.md':(T,'type.control.xs'),'type.lg':(T,'type.control.sm'),
})
tok('side-navigation','SideNavigation: iPad ve masaüstünün yan menüsü',{
 'width':(D,280),
 'height.md':(D,'size.control.md'),'height.lg':(D,'size.control.lg'),
 'padding':(D,'space.sm','Menünün kenar payı'),
 'item-inset':(D,4,'İki satırlık kelimenin üst ve alt payı'),
 'item-padding.md':(D,12,'Daralınca ikon karenin tam ortasında kalır, yerinden oynamaz'),'item-padding.lg':(D,'space.sm'),
 'icon-gap.md':(D,12),'icon-gap.lg':(D,16),
 'gap':(D,4,'İki satır arası'),
 'section-gap':(D,'space.md','Logo, öğeler ve alt bölüm arası'),
 'type.md':(T,'type.control.md'),'type.lg':(T,'type.control.lg'),
 'toggle-type':(T,'type.control.sm','Daraltma butonu öğelerden sakindir'),
})
tok('page-header','PageHeader: ekranın başlığı',{
 'control':(D,'size.control.md','Geri butonunun boyu. Başlığın ilk satırı bunun ortasındadır'),
 'pull':(D,12,'Geri okunun kendi kutusundaki boşluk: bu kadar dışarı çekilince ok sayfanın kenarına hizalanır'),
 'gap':(D,4,'Geri butonu ile başlık arası'),
 'action-gap':(D,'space.sm','Başlık ile sağdaki iş arası'),
 'description-gap':(D,'space.xs'),
 'text-basis':(D,160,'Başlığın istediği en dar yer. Sığmazsa sağdaki iş alt satıra iner'),
 'description':(T,'type.body'),
 'text':(C,'text.soft'),
})
tok('breadcrumbs','Breadcrumbs: bulunulan yerin yolu',{
 'height.sm':(D,'size.control.xs'),'height.md':(D,'size.control.sm'),
 'type.sm':(T,'type.helper'),'type.md':(T,'type.body'),
 'current.sm':(T,'type.helper-strong'),'current.md':(T,'type.body-strong'),
 'padding':(D,8,'Basılı tonun yazıdan taşan payı'),
 'gap':(D,4,'Ok ile yazı arası'),
 'arrow-size':(D,16,'İki sayfa arasındaki ok'),
 'radius':(D,'radius.control.xs'),
 'pressed':(C,'fill.neutral.default'),
 'text.link':(C,'text.link'),'text.current':(C,'text.default'),
 'arrow':(C,'icon.soft'),
})
tok('split-view','SplitView: liste ve ayrıntı',{
 'list.sm':(D,280),'list.md':(D,360),
 'gap':(D,'space.md','Çizginin iki yanındaki boşluk'),
 'back-gap':(D,'space.sm','Geri butonu ile ayrıntı arası'),
})
tok('safe-area-screen','SafeAreaScreen: ekranın dış kabı. Yalnızca native',{
 'padding':(D,'space.md','Güvenli paya eklenen kenar boşluğu'),
 'gap':(D,'space.md','Ekranın bölümleri arası'),
 'width':(D,'size.content.default','Tablette içeriğin en çok genişliği'),
 'room':(D,12,'Kendi kayan kutunun kenarında odak halkasına ve satırın basılı tonuna kalan yer'),
})
tok('keyboard-aware-form','KeyboardAwareForm. Yalnızca native',{
 'gap':(D,'space.md','Alanlar arası'),
 'clearance':(D,'space.md','Odaktaki alan ile klavye ya da ana buton arasında kalan en az boşluk'),
})
tok('pull-to-refresh','PullToRefresh. Yalnızca native',{
 'reach':(D,80,'Sayfa bu kadar inince dördüncü parmak dolar ve bırakınca yenilenir'),
 'most':(D,96,'Sayfanın inebileceği en çok yer'),
 'height':(D,120,'Patinin ve kelimenin durduğu alan. Yenileme satırının üstüne kadar uzanır'),
 'paw':(D,48),
 'gap':(D,8,'Pati ile kelime arası'),
 'bar':(D,'size.control.sm','Yenileme butonunun satırı'),
 'type':(T,'type.helper-strong'),
 'text':(C,'text.soft'),
})
tok('swipe-actions','SwipeActions. Yalnızca native',{
 'width':(D,80,'Bir işin genişliği'),
 'gap':(D,8,'İki iş arası ve satır ile iş arası'),
 'icon-gap':(D,4,'İkon ile kelime arası'),
 'padding':(D,4),
 'bleed':(D,'list-item.bleed','Satırın basılı tonu kesilmesin diye kabın iki yana taşması'),
 'radius':(D,'list-item.radius'),
 'type':(T,'type.control.xs'),
 'fill.default':(C,'fill.secondary.default'),'fill.critical':(C,'fill.critical.default'),
 'pressed.default':(C,'fill.secondary.pressed'),'pressed.critical':(C,'fill.critical.pressed'),
 'text.default':(C,'text.on-secondary'),'text.critical':(C,'text.on-critical'),
})
