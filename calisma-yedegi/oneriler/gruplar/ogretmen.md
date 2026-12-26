# Grup: ogretmen

Kapın: 6054. Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/on-ogretmen/`.

## `cubuk`

**Kurana not:** `kitle: "adult"`, `boy: "masaustu"`.

- **ad:** Çubuğa bas, adları gör
- **ekran:** ekranlar-ogretmen-paneli--default, Report bölümü, 1280×800, açık
- **sorun:** Çubuk ‘5’ diyor ama hangi beş çocuk olduğunu söylemiyor ve basılmıyor. Yanındaki yeşil kart 468×705 piksel; iki satır yazı taşıyor, gerisi boş.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-cubuk-once-1280.png
- **oneri:** ‘Good news’ üstte 952×88 piksel yeşil şerit olur; cümlesi 26 piksel Baloo 2 ile tek satırda durur. Altında 468×533 piksellik iki kart yan yana gelir. Soldaki beş satır basılır; seçili satır #eee7f9 zemin ve 2 piksel #8350da çerçeve alır. Sağ kartta seçili çubuğun adı 22 piksel yazar. Altında o çocuklar alfabe sırasıyla dizilir: satır 48 piksel, ad kalın 18, kelimeleri sağda. ‘Next step’ kutusu sağ kartın altına taşınır. Butonu ‘Give a task to these 5 children’ olur ve beş çocuk seçili gelir. Çubuk değişince yalnız sağ liste 150 ms solarak yenilenir. 390'da adlar basılan çubuğun altında açılır.
- **neden:** Öğretmenin grafikten sonraki ilk sorusu ‘kim?’. Adlar alfabe sırasında ve puansız durduğu için sıralama ya da kıyas doğmaz. Sayfa tek ekrana sığar.
- **bedel:** Her soru türü için çocuk kimlikleri gerekir. ReportBars satırına iki platformda basılabilir hâl eklenir. Altıdan çok ad iki sütuna geçmeli.
- **klon:** Önce: bugünkü Report bölümü. Sonra: aynı veri, üstte yeşil şerit, basılan beş satır, sağda değişen liste. Tarayıcıda denediğim taslak: /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-cubuk-taslak-1280.png
- **etki:** yüksek

## `gorev`

**Kurana not:** `kitle: "adult"`, `boy: "masaustu"`. Akış gerçekten çalışsın: iki çocuk seçili açılsın, pencere açık başlasın, görev verilince satırda iz kalsın.

- **ad:** Görev çocuğun kendi kelimeleriyle gider
- **ekran:** ekranlar-ogretmen-paneli--default, Bora ve Deniz seçili, görev penceresi ve sonrası, 1280×800, açık
- **sorun:** Pencere seçili çocukların ‘Words to look at again’ sütununu örtüyor ve kelimeleri hiç anmıyor. Görev verilince tabloda iz kalmıyor; hangi iki çocuğun aldığı görünmüyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-gorev-once-1280.png
- **oneri:** Pencere 556 piksel eninde kalır. Başlığın altına ‘Words they look at again’ ve üç hap gelir: ticket, museum, map. Hap 48 piksel yüksek, zemini #e1dbfa; basınca listeden çıkar. Açılır liste yerine dört seçenek açıkta durur, her biri 48 piksel. İlki seçilidir: ‘Cards with these 3 words’. Görev verilince iki çocuğun ‘Last task’ hücresi ‘Cards with 3 words’ olur. Yanında 32 piksel yüksek #c9efd2 ‘On its way’ etiketi 150 ms solarak belirir. Üstteki bildirim çıkmaz; aynı cümle ekran okuyucuya okunur.
- **neden:** Kelimeler zaten tabloda yazıyor; görev onlardan doğunca öğretmenin ezberlemesi gerekmez. Sonuç işin yapıldığı satırda kalır ve sayfa başlığını örtmez.
- **bedel:** Kelimelerden kart görevi üreten bir uç gerekir. Kelime çoksa ilk sekiz hap durur, kalanı ‘12 more’ hapında açılır.
- **klon:** Önce: iki çocuk seç, pencereyi aç, görevi ver. Sonra: aynı akış, haplar, açık seçenekler ve satırda kalan etiket. Taslaklar: /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-gorev-taslak-1-1280.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-gorev-taslak-2-1280.png
- **etki:** yüksek

## `kalabalik`

**Kurana not:** `kitle: "adult"`, `boy: "masaustu"`. 28 çocuk örnek veridir: yalnız ad, soyad yok.

- **ad:** Kalabalık sınıfta buton kaybolmaz
- **ekran:** ekranlar-ogretmen-paneli--default, 28 çocukla, 1280×800 ve 390×844, açık
- **sorun:** 28 çocukla aşağı inince ‘Give a task’, sütun adları ve seçim sayısı ekran dışında kalıyor. Telefonda bir çocuk 143 piksel yer tutuyor; ilk ekranda iki çocuk tam görünüyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-kalabalik-once-1280.png
- **oneri:** 1280'de kaydırınca üstte 64 piksellik şerit yapışır. Şeritte 24 piksel ‘Class 4B’, 18 piksel ‘3 children picked’ ve sağda 48 piksel buton durur. Altına 56 piksellik sütun başlığı yapışır; zemini beyaz, altında 2 piksel #d7cbf7 çizgi vardır. 390'da ayrı kartlar yerine tek beyaz kartta 72 piksellik satırlar gelir. Üst satırda ad kalın 18 piksel yazar. Alt satırda 16 piksel ‘The school trip · museum, map’ yazar; kelimeler kalındır. ‘Last task’ ve ‘Words to look at again’ etiketleri listenin üstünde bir kez durur.
- **neden:** Telefonda buton zaten altta sabit; masaüstü aynı sözü tutmuyor. 390'da ilk ekranda altı çocuk görünür, sayfa 4664 pikselden yaklaşık 2480 piksele iner.
- **bedel:** Table'a yapışan başlık ve sıkı dar hâl eklenir. Klavye odağı şeridin altında kalmasın diye 120 piksel pay gerekir. 600 pikselden kısa pencerede şerit yapışmaz.
- **klon:** Önce: 28 çocuk, sayfa yarıya kaydırılmış. Sonra: aynı yer, yapışan şerit; yanında telefonda sıkı liste. Taslaklar: /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-kalabalik-taslak-1280.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-kalabalik-once-taslak-390.png
- **etki:** yüksek

## `yazdir`

**Kurana not:** `kitle: "adult"`, `boy: "masaustu"`. Bugün "To print" basınca haber veriyor, o kısım düzeldi.

- **ad:** Yazdırmadan önce kâğıdı gör
- **ekran:** ekranlar-ogretmen-paneli--default, To print bölümü, 1280×800 ve 390×844, açık
- **sorun:** Üç sayfa aynı yazıcı ikonuyla ve yalnız adıyla duruyor. Öğretmen neyi basacağını göremiyor. 1280'de ekranın alt yarısı boş kalıyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-yazdir-once-1280.png
- **oneri:** Liste yerine 24 piksel arayla üç kart durur: 301×470 piksel, köşe 24. Üstte #eee7f9 zemin üstünde 170×240 piksel beyaz kâğıt görünür; bu, sayfanın gerçek ilk yüzüdür. Altında ad kalın 18, sayfa sayısı 14 piksel ve 48 piksel ‘Print’ butonu vardır. İlk kart ‘Word cards: this week’s words’ olur ve sınıfın o haftaki kelimeleriyle dolar. Yalnız onun butonu mordur, öbür ikisi #e1dbfa. Basınca buton ‘Sent to the printer’ sözüne döner. 390'da kart 342×175 piksel olur; kâğıt solda 84×119 piksel küçülür ve kartın tamamı basılır.
- **neden:** Kâğıt görününce ekran kendini anlatır ve sistemdeki resimler yetişkin tarafında da işe yarar. Basılan sayfa o sınıfa özel olur.
- **bedel:** Üç önizleme çizilmeli; küçük HTML ya da SVG yeter. Resmi olmayan kelimede yalnız yazı durur.
- **klon:** Önce: bugünkü üç satır. Sonra: aynı üç sayfa, görünen kâğıtlar ve sonuç veren buton. Taslak: /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-yazdir-taslak-1280.png. Taslakta ‘ticket’ resmi geçicidir.
- **etki:** orta
