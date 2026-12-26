# Grup: gun

Kapın: 6053. Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/on-gun/`.

## `gece`

**Kurana not:** `oynar: true`.

- **ad:** Gece patiden iner
- **ekran:** ekranlar-gun-sonu--default, 390×844, açık
- **sorun:** "Finish the day" denince krem ekran tek karede koyu mora kesiliyor. Veda ekranı var, vedaya geçiş yok.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/gunsonu-bitir.png
- **oneri:** İki ekranın dev patisi zaten aynı yerde: 132,35 konumunda, 352×269 px. Basınca pati 100 ms'de #FFE7BF renginden #3A2462 rengine döner. 60. ms'den sonra 308,170 noktasından 360 ms `flow` ile 10 katına büyür ve ekranı kaplar. Gece ekranı altından çıkar, Tofy 150 ms'de belirir. Azaltılmış harekette yalnız 150 ms'lik belirme kalır.
- **neden:** Gün, çocuğun kendi iziyle kapanır ve iz ekranda zaten duruyor. Perde eski yazıyı örttüğü için iki cümle üst üste binmez. Ekranda tek büyük hareket olur.
- **bedel:** İki platforma ortak bir perde parçası ve testi. Yalnız transform ve opacity oynar, yeni çizim ya da token yok. Toplam 420 ms sürer, 280 ms'lik ekran bütçesine yazılı istisna gerekir.
- **klon:** Hikâyeyi klonla, `.ds-surface__emblem` kopyasını en üste koyup büyüt. Denemenin kareleri: /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/deneme-gece.png. 7 kat köşeyi açık bırakıyor, 10 kat örtüyor.
- **etki:** yüksek

## `pati`

**Kurana not:** Açılış anı da oynar: `oynar: true`.

- **ad:** Patinin içi konuşsun
- **ekran:** ekranlar-gun-sonu--default, 390, 820 ve 1280, açık
- **sorun:** Pati boş: hangi parmak hangi beceri, belli değil. Öğrenilen kelimeler ekranda yok. Pati 820’de büyümüyor, 1280’de 160×128’e küçülüyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/pati-390.png
- **oneri:** Dört parmağa beceri ikonu gelsin: 390’da 28 px, dolu parmakta beyaz, boşta #5b4386. Patinin içine günün üç kelime çizimi 52 px dizilsin. 820’de pati 560×448, ikon 56, kelime 104 px. 1280’de pati 544×435 olup sağ yarıya geçsin, şehir pencereleri kalksın. Yalnız bugünün parmakları açılışta sırayla, 240 ms’de dolsun.
- **neden:** Çocuk gününü okumadan görür, evde gösterecek bir resmi olur. İki iş yazıp üç parmak doldurma karışıklığı da çözülür.
- **bedel:** Küçük. İkonlar ve 24 kelime çizimi hazır; şemsiye sıkıştırılmış 1,4 KB. Ekran okuyucuda pati tek cümleyle anlatılmalı.
- **klon:** ekranlar-gun-sonu--default kopyalansın. SkillProgress içine dört Icon ve cizim/word altından umbrella, hat, key konsun. Denenmiş hali: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-gunsonu-390.png, /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-gunsonu-820.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-gunsonu-1280.png
- **etki:** orta

## `yol`

**Kurana not:** `oynar: true`. Dar kapta (600 px altı) Tofy yürür; geniş ekranda sayfa kayar. Büyük ekranda ne olacağına sen karar ver.

- **ad:** Yolun iki ucu görünür
- **ekran:** screen-transition--city, 390×844, açık
- **sorun:** Yeni şehre geçerken Tofy 2,4 saniye boş lila ekranda yürüyor. Nereden nereye gittiği görünmüyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/gecis-city.png
- **oneri:** Çıkılan şehrin damgası solda durur: 24,176 konumunda, 144 px. Gidilen şehrin noktalı boş yeri sağda durur: 222,176, yine 144 px. Şehir adları 328. pikselde, Baloo 2, 28 px, #3A2462. İkisi ilk 150 ms'de belirir ve kıpırdamaz, yalnız Tofy yürür. Süre ve Tofy'nin izleri bugünkü gibi kalır.
- **neden:** Yolculuk ilk kez bir yol gibi görünür. Bekleme, gidilen şehri tanıtan bir ana döner.
- **bedel:** `ScreenTransition`e isteğe bağlı iki şehir prop'u, iki platformda. `Stamp` ve boş hâli hazır, yeni çizim yok, süre uzamaz.
- **klon:** `.ds-screen-transition__walk` içine iki `Stamp` ve iki ad ekle. Denemenin kareleri: /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/deneme-yol.png. Adlar daha aşağıda olunca Tofy'nin başı üstlerine biniyor.
- **etki:** yüksek

## `kagit`

**Kurana not:** Yalnızca koyu temada görünür: `Once` ve `Sonra` temayı `tema=` ne derse desin koyu çizsin (iç içe `AppProvider theme="dark"`).

- **ad:** Damga geceye kendi kâğıdıyla gelsin
- **ekran:** ekranlar-pasaport--default, 390 ve 1280, koyu
- **sorun:** Koyu temada krem sayfa kayboluyor. Damgaların koyu halkası zeminle 1,13:1 kalıyor, kenar görünmüyor. Pasaport gece sıradan bir listeye dönüyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/gece-damga-390.png
- **oneri:** Her basılı damganın altına aynı biçimde, her yandan yüzde 7 taşan düz #fff4e0 kâğıt konsun. 143 px damgada kâğıt yaklaşık 163 px olur. Adlar 8 px aşağı insin. Yeni damganın sarı halkası kâğıdın dışına alınsın. Boş Tokyo yeri olduğu gibi kalsın.
- **neden:** Damgalar da Tofy ve kelime çizimleri gibi krem kenarla geceden ayrılır. Ortalama ekran ışığı 0,12’den yalnız 0,15’e çıkar; göz yorulmaz.
- **bedel:** Küçük. Damga yeniden boyanmıyor, altına tek bir biçim geliyor. Yalnız koyu temada çalışır; açık temada sayfa zaten krem.
- **klon:** ekranlar-pasaport--default koyu temada kopyalansın, Stamp gövdesinin altına krem biçim eklensin. Denenmiş hali: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-gece-kesik-390.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/gece-damga-1280.png
- **etki:** orta

## `pencere`

**Kurana not:** `oynar: true`. Buton bugün "Go to Tokyo" diyor, o kısım düzeldi.

- **ad:** Damga yeri pencereye büyür
- **ekran:** ekranlar-pasaport--default, 390×844, açık
- **sorun:** "Open Tokyo" denince sayfa tek karede değişiyor. Pasaporttaki noktalı yer ile açılan şehir resmi arasında bağ kurulmuyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/pasaport-ac.png
- **oneri:** Eski sayfa 80 ms'de söner, alt çubuk yerinde durur. Şehir resmi noktalı yerin merkezinde (289,497) 0,42 boyda belirir. 60. ms'den sonra 360 ms `flow` ile asıl yerine büyür: 24,88 konumu, 342×192 px, köşe 24. Başlık ve kartlar 180. ms'de başlayıp 150 ms'de belirir. Butonun sözü "Go to Tokyo" olur. Azaltılmış harekette 150 ms'lik belirme kalır.
- **neden:** Çocuk boş duran yerin içine girer. Geniş ekrandaki pati parmağından giriş bu hissi veriyor, telefonda karşılığı yok.
- **bedel:** Örnek ekranda bir geçiş, iki platformda. Yeni çizim yok. Toplam 420 ms sürer, ekran bütçesine yazılı istisna gerekir.
- **klon:** İki ekranı üst üste koy, resmi ayrı katmanda büyüt. Denemenin kareleri: /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/deneme-tokyo.png
- **etki:** orta

## `bank`

**Kurana not:** `Once` bugünkü en yakın karşılıktır: aynı durumda geliştiricinin elindeki `Alert`li ya da `OfflineState`li ekran. Belgedeki `ErrorState` adı düzeldi.

- **ad:** Açılmayan sayfaya mola bankı
- **ekran:** offline-state--default iskeleti, 390×844, açık ve koyu
- **sorun:** İnternet varken sayfa açılmazsa gösterilecek ekran yok. İki belge sayfası geliştiriciyi olmayan `ErrorState` bileşenine yolluyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/kusur-errorstate.png
- **oneri:** Çevrimdışı ekranın iskeleti kalır, Tofy'nin yerine hazır `bench` çizimi gelir. Bankın görünen boyu 208×124 px, ortada, üst kenarı 340. pikselde. Zemin #FFF4E0, dev pati #FFE7BF olur; koyuda çevrimdışının zemini kalır. Başlık "This page did not open.", altı "Your stamps are safe.", tek buton "Try again". Buton denerken bekler, ekran yerinden oynamaz.
- **neden:** Çocuk suçlanmaz, korkusu giderilir. Marka Tofy'yi hata ekranında istemiyor, bank bunu doğal gösterir. Ekran çevrimdışından bir bakışta ayrılır.
- **bedel:** Bir bileşen, iki platform, belge ve test. Yerleşimi ve deneme hâli `OfflineState` ile ortak. Çizim marka paketinde hazır.
- **klon:** `offline-state--default` hikâyesini klonla; çizimi, zemini ve iki sözü değiştir. Bugün ve deneme yan yana, açık ve koyu: /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/deneme-hata.png
- **etki:** orta
