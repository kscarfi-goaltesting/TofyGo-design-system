# 0018. İki toplam sınır bileşen başına ölçülür

**Durum:** Geçerli (25 Aralık 2026). [0004](0004-web-davranis-katmani.md) içindeki "190 KB'ta dondu" satırının yerine geçer. Dayanağı [son tur dosyasının](../SON-TUR.md) 10. bölümüdür: "Aşan varsa küçültülür; küçülmüyorsa ölçümüyle karar kaydına yazılır."

## Sorun

Kütüphanenin toplamı 190 KB'ta, stillerin toplamı 50 KB'ta donmuştu. İki sınır da 117 web bileşenine göre konmuştu. Son tur sisteme yeni bileşenler ekliyor. Toplam sabit kalırsa her yeni bileşen, var olan birinden kod sökerek girer.

## Ölçüm

| Ölçü | Sınır donduğunda | Danger rolü ve hap biçimden sonra | Fark |
|---|---|---|---|
| Kütüphanenin tamamı | 189,5 KB | 190,6 KB | +1,1 KB, 20 bileşende yeni rol ve 15 bileşende ikinci biçim |
| Bütün stiller, token'lar dahil | 49,6 KB | 50,0 KB | +0,4 KB |
| Token CSS'i | 12,0 KB | 12,0 KB | Yeni renkler girdi, yalnızca kodun okuduğu 18 süre CSS'ten çıktı |

**Önce küçültmeye bakıldı.** Kütüphanenin yarıya yakını React Aria'dır ve yalnızca kullanılan dosyaları girer. Geliştirici uyarıları, iki dil dışındaki metinler, öbür takvimler, eski liste toplayıcısı ve gölge DOM desteği elenmiş durumda. Geriye bileşenlerin kendisi kalıyor.

## Karar

Donan şey toplam değil, bileşen başına paydır:

| Ölçü | Pay | 117 bileşende | 137 bileşende | 141 bileşende |
|---|---|---|---|---|
| Kütüphanenin tamamı | Bileşen başına 1,63 KB | 190,7 KB | 223,3 KB | 229,8 KB |
| Bütün stiller, token'lar dahil | Bileşen başına 0,47 KB | 55,0 KB | 64,4 KB | 66,3 KB |

Stil payı önce 0,43, sonra 0,44 KB'tı. Neden arttığı aşağıda iki bölümde durur.

Kütüphanenin payı eski sınırın 117'ye bölünmüş hâlidir. Yeni bileşen kendi payını getirir. Var olan bileşen büyürse sınır yine düşer.

## Stil payı neden 0,43 değil 0,44

Pay önce 0,43'tü: 137 bileşende 58,9 KB. Son turun sonunda stiller 60,2 KB geldi ve sınır düştü. Ölçüm (gzip 9):

| Parça | Sınır donduğunda | Son turda |
|---|---|---|
| Token'lar | 12,0 KB | 13,2 KB |
| Yeni bileşenlerin ve yeni ortak parçaların kuralları | yok | 6,3 KB |
| Eskiden beri olan kurallar | 37,6 KB | 40,7 KB |

Eski kuralların büyümesi dört yerden geliyor: geniş ekran düzeni, %200 yazıda bölünmeyen kelime, klavye odak halkası, yüksek karşıtlık. Dördü de erişilebilirlik için gerekli.

**Önce küçültmeye bakıldı:**

| Denenen | Sonuç |
|---|---|
| Stil dosyasının yalnızca kendi içinde kullandığı adları (`--_…`) derlemede kısaltmak | Uygulandı. Kazanç 825 bayt |
| CSS'in hiç okumadığı 8 token'ı çıkarmak | Uygulandı. Kazanç 54 bayt |
| Token'ı kullanan kuralın yanına taşımak | 1,2 KB büyüttü |
| Dosyaları en iyi sıkışan sıraya koymak | En çok 0,8 KB. Kuralların basamağını bozabilir, alınmadı |
| Yüksek karşıtlık kurallarını tek yerde toplamak | 28 bayt |
| Kullanılmayan sınıf, özel değişken ve hareket aramak | Yok |

Bu yüzden pay 0,01 KB arttı. Dosya bir kez iner ve önbellekte kalır.

**Ad kısaltma son düzeltmelerden sonra geldi.** Jüri gezisinin düzeltmeleri stilleri 60,5 KB'a çıkarınca sınır yeniden düştü. Sınır gevşetilmedi: kısaltmayla dosya 59,7 KB'a indi. JavaScript küçültücü yerel değişkenlere aynı şeyi yapar. Kodun `style` ile verdiği adlar kısalmaz, derleme de sonucu geri açıp aslıyla karşılaştırır (`packages/react/build/css.ts`). Bedeli: tarayıcının geliştirici araçlarında bu iç adlar kısa görünür. Dışa açık `--tg-…` token'larına dokunulmaz.

**Çocuğun cihazına inen sınırlar değişmedi:** Button 6 KB, tek ikon 1 KB, soru ekranı 55 KB, karakterin oynatıcısı 50 KB, marka başına token CSS'i 15 KB, fontlar 55 KB. Web'de kütüphanenin tamamını hiçbir uygulama indirmez, kullanılmayan bileşen pakete girmez.

## Stil payı neden 0,44 değil 0,47 (29 Aralık 2026)

Seçilen 23 öneri dört bileşen ve yeni düzenler getirdi. Pay 0,44 KB'ta kalırsa 141 bileşenin sınırı 62,0 KB'tır. Stiller 65,5 KB geldi.

**Büyüme nereden geldi.** 2.0.1'den beri dosya dosya, her biri tek başına sıkıştırılmış:

| Parça | Fark |
|---|---|
| Yeni bileşenler: `StampPress`, `PagePreview`, `SceneCard`, `FoldCard` | +3,1 KB |
| Yeni işi olanlar: `Table`, `ScreenTransition`, `PassportPage`, `ReportBars`, `PageHeader` ve damganın ortak kenarı | +3,2 KB |
| Tofy'nin yeri, kalan yeri dolduran soru ekranı ve %200 yazıda bölünmeyen kelime | +1,9 KB |
| Kalkan patiler ve eski boylar | −1,0 KB |

**Önce küçültmeye bakıldı:**

| Denenen | Sonuç |
|---|---|
| Yön adlarını kısa yazmak (`inset-block-start` yerine `top`) | Uygulandı, 210 bayt. Sağdan sola yazıda anlamı değişmeyen yerlerde |
| Aynı adımları taşıyan hareketleri tek ada toplamak | Uygulandı, 159 bayt |
| Kural içindeki satırları en iyi sıkışan sıraya koymak | Uygulandı, 1.095 bayt. Derleme, çizimi değiştiren sırayı reddeder |
| Hiç okunmayan token ve sınıf aramak | Yok |
| Token satırlarını başka sırayla dizmek | 80 bayt. Kaynağın okunurluğunu bozduğu için alınmadı |
| Dosyaların sırasını değiştirmek | 1.150 bayt. Kuralların basamağını bozabilir, alınmadı |

Sıralama değişikliği iki derlemede 873 hikâyenin 180.466 öğesinde karşılaştırıldı: hesaplanan stilde fark yok.

Bu yüzden pay 0,47 KB oldu, sınır 66,3 KB. Dosya bir kez iner ve önbellekte kalır.

**Kütüphanenin payı 1,63 KB'ta kaldı.** Orada küçültmeler yetti. React Aria'nın kullanılmayan dalları derlemede atıldı: 230,2 KB'tan 223,6 KB'a. Hatalar düzeldikçe 230,3 KB'a çıkınca bir tekrar bulundu: Tofy'nin cümleleri hem dil dosyalarında hem hareket listesinde iniyordu. Ayrılınca 229,4 KB oldu, sınır 229,8.

## 3.0.0: iki bileşen kalktı, mutlak sınır yükselmedi

Sınır bileşen sayısıyla çarpılır. `Footer` ve `CityWindow` kalkınca 141 bileşen 139'a indi, sınır da 229,8'den 226,6 KB'a düştü. Aynı sürümde kullanıcının istediği seçenekler var olan bileşenlere girdi; yeni bileşen sayılmadıkları için pay getirmezler.

| Ölçü | 2.1.0 | 3.0.0 | Eski payla sınır | Yeni pay ve sınır |
|---|---|---|---|---|
| Kütüphanenin tamamı | 229,4 KB | 228,4 KB | 226,6 KB | 1,65 KB, 229,4 KB |
| Bütün stiller | 65,5 KB | 66,2 KB | 65,3 KB | 0,477 KB, 66,3 KB |

Dosya dosya farkı yayımlanan 2.1.0 paketiyle ölçüldü (gzip 9). Kalkanlar 4,3 KB geri verdi. Süreyle kapanan haber 2,1 KB, takvimin ay ve yıl seçicisi 0,35 KB, renkli kutu 0,25 KB getirdi. Haber sırasının eski zamanlayıcısı ortak sayaca taşındı ve 0,3 KB kazandırdı.

Yeni sınırlar 2.1.0'ınkini aşmaz: kütüphane 229,8 yerine 229,4, stiller aynı 66,3 KB. Büyüyen yalnızca bileşen başına düşen paydır, çünkü kalanlar kalkanlardan daha çok iş yapar.

## Telefonda ve kitapta

**Telefonda hesap başkadır (29 Aralık 2026).** Metro kullanılmayan bileşeni atmaz, tek buton alan uygulamaya da kütüphanenin tamamı girer. Boş Expo projesinde ölçüldü, sıkıştırılmamış Android dosyaları:

| Uygulama | Kod | Çizim, hareket, font |
|---|---|---|
| Boş Expo uygulaması | 1,4 MB | 0 |
| İstenen paketlerle: Reanimated, SVG, Lottie ve öbürleri | 3,1 MB | 0 |
| README'deki tek butonla | 4,5 MB | 4,3 MB |

TofyGo'nun kendi payı 1,4 MB kod ve 4,3 MB çizimdir. 2.0.1'de kod payı 1,2 MB'tı; dört yeni bileşen ve seçilen önerilerin parçaları 0,2 MB ekledi. Çizimleri kütüphanenin kendi bileşenleri kullanır: kelime kartı, sahne, damga, şehir penceresi ve Tofy'nin duruşları. Bu yüzden ayrı kapıya bölmek bir şey kazandırmaz. Expo'nun deneysel budama ayarı da denendi: kod 0,2 MB indi, çizimler aynı kaldı. Deneysel olduğu için önerilmedi. Ölçüm `docs/boyut-telefon.json` içindedir. Kurulum denemesi her gönderimde yeniden ölçer, 0,1 MB'tan çok saparsa düşer.

**Kitabın görselleri de aynı kurala uyar.** 120 bileşende hepsinin sınırı 24 MB'tı, yani bileşen başına 200 KB. Pay aynı kaldı (`apps/kitap/src/gorsel-siniri.ts`). Küçültme önce denendi: görseller zaten 48 renkli paletle yazılıyor. Rastgele 160 görselde öbür sıkıştırma ayarları yalnızca %0,5 kazandırdı. Rengi komşusuna çok yakın piksel komşusunun rengini alınca 28,6 MB 27,3 MB'a indi. Bir sayfa yalnızca kendi görsellerini indirir.
