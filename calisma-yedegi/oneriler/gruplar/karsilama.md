# Grup: karsilama

Kapın: 6051. Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/on-karsilama/`.

## `pasaport`

**Kurana not:** İki üye aynı fikri iki ayrı süreyle denedi. İkisinin karelerine bak, birini seç: hedef 760 ms ya da daha kısa, kapak Tofy'nin elindeki pasaportun yerinden doğar. `oynar: true`.

- **ad:** “Open it” pasaportu gerçekten açsın
- **ekran:** ekranlar-karsilama--default, “Open it” basışı, 390, açık
- **sorun:** Tofy “I have a passport for you” diyor, düğme “Open it” diyor. Basınca sayfa yana kayıyor, pasaport hiç açılmıyor. Yeni zemin de pasaport kremi değil, #f7f5ff.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/an-karsilama-ac.png
- **oneri:** Tofy’nin elindeki mor kapak 340 ms’de büyüyüp ekranı kaplasın. Çıkış yeri x 206, y 538, 101×111 px. Kapak düz #8350da; solda 6 px krem sırt, ortada 150 px krem pati. Sonra sol kenarından 480 ms’de 92 derece dönsün. Altından #fff4e0 sayfa ve “Where first?” çıksın. Azaltılmış harekette 150 ms solma yeter.
- **neden:** Ürünün bütün fikri pasaport; çocuk onu ilk dakikada eliyle açar. Söz tutulur. Liladan kreme geçiş renge de nefes verir.
- **bedel:** Orta. Yeni çizim yok; düz bir yüzey ve tek dönüşüm hareketi var. Native tarafta perspektifli dönüş ayrıca denenmeli.
- **klon:** ekranlar-karsilama--default kopyalansın, ScreenTransition yerine kapak katmanı konsun. Kare kare deneme: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-pasaport-acilir.png. Betik: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/son8b.mjs
- **etki:** yüksek

- **ad:** Pasaport gerçekten açılır
- **ekran:** ekranlar-karsilama--default, 390×844, açık
- **sorun:** Buton "Open it" diyor, ama pasaport açılmıyor ve sayfa yana kayıyor. `passport-open` anının sesi var, görüntüsü yok.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/karsilama-ac.png
- **oneri:** Kapak Tofy'nin elindeki pasaportun üstünde başlar: merkez 257,594, boy 102×112 px, eğim eksi 8 derece, renk #8350DA. İlk 120 ms'de 10 px kalkar, 480. ms'de düzelmiş ve ekranı kaplamış olur. 360. ms'de sol kenarından dönmeye başlar, 400 ms'de açılır, altından "Where first?" çıkar. 170 px krem pati (#FFF4E0) büyüme biterken 100 ms'de belirir. Kâğıt sesi dönüşle birlikte başlar. Azaltılmış harekette 150 ms'lik belirme kalır.
- **neden:** Söz, ses ve hareket aynı şeyi söyler. Pasaport ürünün ana fikri ve çocuk onu ilk kez burada açıyor.
- **bedel:** İki platformda bir kapak parçası; çocuk onu bir kez görür. An ve ses hazır. Toplam 760 ms sürer, ekran bütçesine yazılı istisna gerekir.
- **klon:** Karşılama ve "Where first?" ekranlarını üst üste koy, kapağı araya yerleştir. Denemenin kareleri: /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/deneme-pasaport.png
- **etki:** yüksek

## `sehirler`

**Kurana not:** Sahnelerin kendisi `@cizim/scene/`de; ekranda `LearningImage` ya da kitaplığın sahne bileşeni nasıl kullanıyorsa öyle kullan. Damga ilk kez basma anında görünür.

- **ad:** Şehirler kendi sahnesiyle karşılasın
- **ekran:** ekranlar-karsilama--default, ikinci adım (“Where first?”), 390, 820 ve 1280, açık ve koyu
- **sorun:** Dört beyaz kartta 96 px’lik bitmiş damgalar duruyor. Çocuk ödülü kazanmadan görüyor. Kartların altı telefonda yüzde 43, tablette yüzde 76 boş.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sehir-sahne-820.png
- **oneri:** Damgalar kalksın, yerine dört sahne alt alta gelsin. 390’da her biri 342×160, aralık 12, ilk kart y 96. 820’de 680×246, aralık 16. 1280’de 2×2, her biri 600×316; sol üst köşe x 32, y 112, aralık 16. Köşeler 24 px yuvarlak. Şehir adı sol altta beyaz etikette dursun: 12 px içeride, köşesi 16, Baloo 2 700. Yazı telefonda 22, tablette 28 px. Damga ilk kez “Press” anında görünsün.
- **neden:** Çocuk bir rozet değil, gideceği yeri seçer. Her sahnenin kendi saati ve rengi var: sarı, lila, krem, gece. Damga sürpriz kalınca basma anı büyür.
- **bedel:** Küçük. Sahneler hazır, sıkıştırılmış hali 40 ile 48 KB. Dördü yaklaşık 180 KB; karşılama açıkken önceden yüklenmeli.
- **klon:** ekranlar-karsilama--default ikinci adımı kopyalansın. Dört karttaki Stamp yerine cizim/scene altındaki istanbul, london, new-york ve tokyo konsun. Denenmiş hali: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-sehir-390.png, /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-sehir-820.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-sehir-1280.png
- **etki:** yüksek

## `kahraman`

**Kurana not:** En iyi göründüğü boy tablet: `boy: "tablet"`. Sol kenar bugün 32 px oldu, o kısım düzeldi.

- **ad:** Kahraman ekranla büyüsün
- **ekran:** ekranlar-karsilama--default, 820 ve 1280, açık ve koyu
- **sorun:** Tofy’nin sahnesi 390’dan 1024’e kadar hep 326×384. 1280’de 272×320’ye iniyor. 820’de üstünde yaklaşık 610 px boş lila kalıyor, başlık 36 px.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/kahraman-820.png
- **oneri:** Sahne 600 ile 1023 px arasında kabın yüzde 80’i olsun. 820’de bu 652×768 eder; ayaklar düğmenin 24 px üstünde durur. 1280’de 517×608 olsun, sağ yarının ortasında. Başlığa ara basamak gelsin: 600 ile 839 px arası 56/1,1. Sol kenar tablette belgedeki gibi 32 px olsun.
- **neden:** İlk karşılaşmada yüz büyük olunca çocuk boşluğa değil ayıya bakar. Dikey tabletlerin çoğu bu aralıkta; bugün onlara büyütülmüş telefon gidiyor.
- **bedel:** Küçük. Çizim vektör, yeni dosya yok. Yeni yazı basamağı 600 ile 839 px arasındaki bütün başlıkları etkiler; hepsine yeniden bakılmalı.
- **klon:** ekranlar-karsilama--default 820 ve 1280 genişlikte kopyalansın; yalnız CharacterStage boyu ve başlık değişsin. Denenmiş hali: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-karsilama-820.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-karsilama-1280.png
- **etki:** yüksek

## `acilis`

**Kurana not:** `oynar: true`. Bugün açılışın ardından gelen ilk ekran karşılamadır.

- **ad:** Açılış kapıyı açar
- **ekran:** app-opening--ended, 390×844, açık, web ve native
- **sorun:** Pati basıyor, harfler iniyor, sonra mor ekran tek karede beyaza kesiliyor. En özenli an ilk ekrana bağlanmıyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/acilis-bitis-storybook.png
- **oneri:** Logo 120 ms'de söner. Ekrandaki dev pati (542×413 px) 100 ms'de #F7F5FF rengine döner. 60. ms'den sonra 225,527 noktasından 360 ms `flow` ile 4,6 katına büyür. Yaklaşık 300. ms'de ekranı kaplamış olur. İlk ekranın içeriği 380. ms'de başlayıp 150 ms'de belirir. Azaltılmış harekette yalnız belirme kalır.
- **neden:** İlk basan iz, ilk ekranın zemini olur. Açılış ile ürün arasında kesik kalmaz.
- **bedel:** `AppOpening`e bir çıkış; gece perdesiyle aynı parçayı kullanır. Açılış yaklaşık yarım saniye uzar, uygulama bu sırada altta çizilir. Dokunuş yine atlar.
- **klon:** `app-opening--default` son karesinde dursun, `.ds-app-opening__print` kopyası büyüsün. Denemenin kareleri: /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/deneme-acilis.png. 3,4 kat köşeyi açık bırakıyordu.
- **etki:** orta
