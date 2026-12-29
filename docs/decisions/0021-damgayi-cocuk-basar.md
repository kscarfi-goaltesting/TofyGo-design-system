# 0021. Damgayı çocuk basar

**Durum:** Geçerli (28 Aralık 2026). Öneriler sayfasındaki 1 ve 32 numaralı önerilerin kararıdır.

## Sorun

Çocuk bir şehri bitirince damga kendiliğinden iniyordu. Çocuk yalnızca izliyordu: pasaportundaki iz onun değil, ona verilmiş bir çıkartmaydı.

İkinci sorun açılmayan sayfaydı. İnternet varken pasaport gelmezse ekranda "No internet right now." yazıyordu. Cümle yanlıştı.

## Karar

**1. Damgayı çocuk basar.** Yeni bileşen `StampPress`: çocuk yer seçer, bastırır, bekler, bırakır. Bastıkça mürekkep yayılır. Kısa basış dokulu, uzun basış dolu bir iz bırakır.

**2. İz dört sayıdır.** Uygulama bunları saklar, sonra `PassportPage` içinde `mark` olarak geri verir.

| Sayı | Nereden gelir | Aralık |
|---|---|---|
| `x` | Soldan sağa yer | 0 ile 1 |
| `y` | Yukarıdan aşağı yer | 0 ile 1 |
| `turn` | Basılıyken parmağın yana kayması. Kaymazsa şehrin kendi açısı | -9 ile 9 derece |
| `ink` | Basılı kaldığı süre. 0,9 saniyede dolar | 0 ile 1 |

Sayfa her ekranda iki sütundur ve yer oran olarak saklanır. Telefonda basılan iz tablette ve masaüstünde aynı yerdedir.

**3. Kimse kaybetmez.** Her basış bir iz verir. Geri sayım, puan ve övgü yoktur. Dolu yere ya da sayfanın dışına bırakılan damga en yakın boş yere oturur. Titreyen parmak ve kısa dokunuş da basar. İz silinmez. Basmadan çıkan çocuğu damga bekler.

**4. Herkes basabilir.**

| Çocuk | Yolu |
|---|---|
| Parmakla | Damgayı sürükler ya da kâğıda dokunur, sonra tutar |
| Fareyle | Damga imleci izler, tuş basılı tutulur |
| Klavyeyle | Ok tuşları taşır, Boşluk ya da Enter basılı tutulur |
| Ekran okuyucuyla, anahtarla | "Stamp it" butonu yeri ve süreyi kendisi seçer |
| Hareketi azaltan | Damga kalkıp inmez, iz 150 ms içinde belirir. Tofy zıplamaz, şehrin eşyasıyla durur |

**5. Sayfanın tek işi vardır.** Damga basılana kadar "Stamp it", sonra aynı yerde "Go to Tokyo" durur. Pati aynı anda tek yerdedir: önce damganın üstünde, basılınca sıradaki şehrin boş yerinde ([0019](0019-amblemin-yeri.md)).

Tofy butonun yanındadır. Damga basılınca bir kez sevinir, sonra o şehrin eşyasını tutar: simit, şemsiye, basketbol topu, bohça. Karesi ekran boyunun telefonda yüzde 22'si, tablette yüzde 30'udur. İş sayfanın yanına geçince yüzde 45'idir ([0020](0020-karakterin-boyu.md)). Büyük yazıda butonun üstüne çıkar, kelime bölünmez.

Kâğıt bütün yerleri baştan tutar. İlk damgada da dokunulan yer ile inilen yer aynıdır, basınca sayfa kıpırdamaz. Geniş ekranda damgalar sayfanın bir kenarına, buton ile Tofy öbür kenarına yaslanır.

Ekran değişirken iki Tofy görünmez: gelen sayfanınki geçiş bitince belirir, gideninki hemen çekilir.

**6. İlk damga karşılamada basılır.** Karşılamanın son adımı aynı bileşendir. Çocuk uygulamayı açtıktan iki dakika sonra kendi eliyle bir iz bırakmış olur. İz saklanır, pasaportta aynı yerde durur.

**7. Açılmayan sayfa ayrı söylenir.** `OfflineState` nedeni alır: `reason="not-loaded"`. Pasaportun kâğıdında boş bir bank durur, "This page did not open." ve "Your stamps are safe." yazar. Tofy gelmez, alt menü yerinde kalır. Bankı çizilmemiş markada kesik çizgili yer ve ikon durur.

## Reddedilen seçenekler

| Seçenek | Neden olmadı |
|---|---|
| Kâğıdın her yerine serbestçe basmak | Bir damga öbür şehrin adını örtüyor, son damgaya yer kalmayabiliyor |
| Hazır kutulardan birine basmak | Yeri çocuk seçmiş olmaz, bütün pasaportlar birbirine benzer |
| Prototipteki 24 derecelik eğim | Çizim yan yatıyor. Damganın sınırı öbür sayfalarda da 9 derecedir |
| Taşırken durunca basmak | Yer düşünen çocuğun damgası istemeden basılıyor |
| Silmek ya da yeniden basmak | İlk izin yanlış olduğunu söyler |
| Dolma çubuğu ya da geri sayım | Basmayı sınava çevirir |
| `newStamp` prop'unu kaldırmak | 2.0.1 kullanan uygulamalar kırılır. Damganın kendiliğinden indiği sayfa duruyor |

## Boyut

| Ölçü | Önce | Sonra | Bir bileşenin payı |
|---|---|---|---|
| Kütüphanenin tamamı | 222,3 KB | 226,1 KB | 1,63 KB |
| Bütün stiller, token'lar dahil | 60,3 KB | 61,5 KB | 0,44 KB |

`StampPress` kütüphanede tek başına 2,4 KB tutar, payından 0,8 KB fazla. Kalan artış, iki bileşenin ortak kâğıdı ve açılmayan sayfadır.

Kod iki turda küçüldü. Bu bileşen girdiğinde toplam, [0018](0018-boyut-butcesi.md) sınırının kütüphanede 1,1 KB, stillerde 0,8 KB üstündeydi. Kütüphane sonraki küçültmelerle sınırın altına indi. Stillerin payı ölçümüyle 0,47 KB oldu, nedeni 0018'dedir.
