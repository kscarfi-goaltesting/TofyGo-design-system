# Grup: belge-kitap

Kapın: 6057. Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/on-belge-kitap/`.

## `duvar`

**Kurana not:** `boy: "masaustu"`. Önizleme görselleri `kitap/.gitbook/assets/kapak/` altında.

- **ad:** Görerek bul
- **ekran:** Kitap, /bilesenler/, 1280x800 ve 390x844, açık
- **sorun:** 140 bileşenin dizini resimsiz bir yazı tablosu. Adını bilmeyen kişi görünüşünden bulamıyor, süzgeç de yok. Sayfa 1280'de 13.070, 390'da 27.064 piksel; sağdaki 264 piksel boş.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/belge/kbil-liste-1280.png
- **oneri:** Tablo yerine önizleme duvarı gelir. 1280'de içerik 328'den 1256'ya genişler: dört sütun, 220x204 px beyaz kart, 16 px ara. Kartın üstünde 204x136 px önizleme, altında 18 px kalın ad durur. 390'da iki sütun, 163x164 px kart olur. Üstte yapışkan bir satır durur: SegmentedControl 'Hepsi 140, Çocuk ekranı 104, Yetişkin ekranı 116' ve 240 px arama alanı. On üç büyük pati kartı kalkar; yerlerini 28 px Baloo grup başlıkları alır. Bugünkü tablo 'Liste' görünüşü olarak kalır. Süzünce duvar 150 ms'de yenilenir; uçuşan kart yok.
- **neden:** İnsan bir bileşeni adıyla değil, şekliyle hatırlar. Sayfa 1280'de yaklaşık 10.000, 390'da 14.500 piksele iner.
- **bedel:** Önizleme görselleri grup sayfalarında hazır. Görseller ekrana yaklaşınca inmeli, yoksa ilk yük artar. Risk: Table ve Footer gibi geniş parçalar küçükte okunmaz; onlara yakın kesim gerekir.
- **klon:** Önce: bugünkü dizin. Sonra: aynı kapak, altında süzgeç satırı ve grup sayfalarındaki önizlemelerden kurulan duvar. Süzgeç ve arama gerçekten çalışır.
- **etki:** yüksek

## `kurulur`

**Kurana not:** `boy: "masaustu"`. Kod satırları artık alta iniyor, o kısım düzeldi.

- **ad:** Ekran okudukça kurulur
- **ekran:** Kitap, /baslangic/ilk-ekran/, 1280x800 ve 390x844, açık
- **sorun:** Dört adım yalnızca kod gösteriyor; okuyan o adımda ne kurduğunu görmüyor. 3. ve 4. adımın kodu sağdan kesik. Sağ sütunda yalnızca üç satırlık içindekiler var.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/belge/kilk-1280-03.png
- **oneri:** Sağ sütuna yapışkan bir telefon gelir: x 1016 ile 1256 arası, 240x480 px, üstten 96 px. Ekran 320 piksel en için dizilir ve 0,75 ölçekte çizilir. 1. adımda boş ekran durur. 2. adımda LessonProgress, soru ve şıklar gelir. 3. adımda 'dog' seçilir, şık yeşile döner ve onay gelir. 4. adımda FeedbackBar alttan çıkar. Adım başlığı ekranın üst yarısına girince o parça 280 ms'de yerine kayar; geri çıkınca parça kalkar. Kodda yeni satırların solunda 4 px açık mor çubuk durur. Kod satırları kesilmez, alta iner. İçindekiler telefonun altına geçer. 390'da yapışkan telefon yoktur; her kodun altında 342x240 px 'Şimdi böyle' resmi durur. Azaltılmış harekette parçalar 150 ms'de belirir.
- **neden:** Geliştirici her adımın sonucunu kodun yanında görür ve yanlış adımı hemen fark eder. Kod ile ekran arasındaki bağ gözle kurulur.
- **bedel:** Dört duraklı bir örnek ekran ve kaydırmayı izleyen küçük bir betik. Risk: kod değişince resimler eskir; dört durak aynı koddan üretilmeli.
- **klon:** Önce: bugünkü sayfanın dört adımı. Sonra: aynı metin ve kod, sağda dört duraklı telefon. Kaydırınca duraklar gerçekten değişir.
- **etki:** yüksek

## `arama`

**Kurana not:** `boy: "masaustu"`. Eş adlar, token adları, renk kodları ve "en yakın üç ad" bu turda geldi. Öneride kalan: sonuç satırında gerçek önizleme, tür rozeti, aynı adlı sonuçların tek satırda toplanması. Pencere açık ve "toast" yazılı başlasın; üç hazır deneme düğmesi olsun.

- **ad:** Arama cevabı gösterir
- **ekran:** Kitap, her sayfadaki arama penceresi, 1280x800 ve 390x844, açık
- **sorun:** 'modal', 'snackbar', '#8350da' ve 'fill.primary.default' boş dönüyor. 'toast' üç satırda aynı adı veriyor, hepsinde aynı pati. 'can' yazınca ilk on sonuç 'Canlı ekran'.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/belge/ara2-toast.png
- **oneri:** Pencere 672 px kalır. Her sonuç 72 px satır olur; solda 64x48 px gerçek önizleme durur. Bileşende kendi görseli, renkte dolu kare, ikonda ikonun kendisi, ekranda ekranın küçüğü çıkar. Sağ uçta 14 px Badge türü yazar: Bileşen, Renk, İkon, Ekran, Rehber. Aynı adlı üç sonuç tek satırda toplanır; altında 'Hazır metinler' ve 'Ekran okuyucu' bağlantıları durur. Eş ad sözlüğü eklenir: modal Dialog'u, snackbar Toast'ı, takvim Calendar'ı bulur. '#8350da' yazınca mor kare, fill.primary.default adı ve Kopyala gelir. Beşten çok sayfada geçen başlık tek başına sonuç sayılmaz. Boş hâlde 'Bunu mu aradınız?' ve en yakın üç ad çıkar. 390'da pencere tam en olur, satır boyu değişmez.
- **neden:** Başka sistemden gelen kişi kendi bildiği adla arar. Kod ya da renk değeriyle arayan geliştirici de doğru token'a iner.
- **bedel:** Arama dizini bugün 122 KB ve yalnızca arama açılınca iniyor. 320 anlamsal token ve 227 ikon onu büyütür; yük yalnızca arayana biner. Eş adlar elle yazılır.
- **klon:** Önce: 'modal' ve 'toast' yazılmış bugünkü pencere. Sonra: aynı pencere, yeni satırlar. Altında üç hazır deneme durur: modal, toast, #8350da.
- **etki:** yüksek

## `atolye`

**Kurana not:** `boy: "masaustu"`. En az Ses, Markalar ve Token kartı gerçekten çalışır.

- **ad:** Atölyenin kapısı
- **ekran:** Kitap ana sayfası, Bölümler'in sonu, 1280x800 ve 390x844, açık
- **sorun:** Sitenin en iyi araçları yalnızca Storybook'ta: ses stüdyosu, Markalar, Token gezgini, Harita, ikon bulma, Koyu mod. Ana sayfa hiçbirini anmıyor. Aynı sayfada 580x787 piksellik Metin kartı tek küçük balonla boş duruyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/belge/kana-1280-05.png
- **oneri:** Son sıra daralır: Örnek ekranlar 781x518, Metin 379x518 px olur. Altına 'Kendiniz deneyin' başlığı ve altı araç kartı gelir: üç sütun, iki sıra, 379x280 px, 24 px ara. Kartta resim değil, çalışan küçük parça durur. Ses kartında 64 px oynat butonu damga sesini çalar. Markalar kartında aynı buton her dokunuşta öbür markaya geçer. Token kartında #8350da, fill.primary.default ve Button üç kutuda çizgiyle bağlanır. Harita'da beş ad, İkon bul'da 12 ikon, Koyu mod'da yarısı koyu bir kart durur. Ad 22 px, cümle 16 px; başlığa basınca Storybook'taki sayfa açılır. Hiçbir kart kendiliğinden oynamaz. Üst çubukta aramanın soluna 48 px yüksek 'Kitap, Atölye' seçimi gelir; bileşen sayfasında öbür sitedeki aynı bileşeni açar. 390'da kartlar iki sütun, 163x176 px olur.
- **neden:** Bu siteyi benzerlerinden ayıran şey bu araçlar. İlk gelen kişi onları aramadan bulur ve kaydırırken dener.
- **bedel:** Altı küçük örnek, hepsi var olan parçalardan. İlk yük büyümesin diye kartlar ekrana yaklaşınca yüklenir. Ses yalnızca basınca çalar.
- **klon:** Önce: ana sayfanın 3437 ile 4223. pikselleri arası. Sonra: daralan iki kart ve altında altı araçlık iki sıra. En az Ses, Markalar ve Token kartı gerçekten çalışır.
- **etki:** yüksek
