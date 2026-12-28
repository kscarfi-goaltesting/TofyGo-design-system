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

**Önce küçültmeye bakıldı.** Kütüphanenin yarıya yakını React Aria'dır ve yalnızca kullanılan dosyaları girer. Geliştirici uyarıları, iki dil dışındaki metinler, öbür takvimler ve gölge DOM desteği zaten elenmiş durumda. Geriye bileşenlerin kendisi kalıyor.

## Karar

Donan şey toplam değil, bileşen başına paydır:

| Ölçü | Pay | 117 bileşende | 137 bileşende |
|---|---|---|---|
| Kütüphanenin tamamı | Bileşen başına 1,63 KB | 190,7 KB | 223,3 KB |
| Bütün stiller, token'lar dahil | Bileşen başına 0,44 KB | 51,5 KB | 60,3 KB |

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

**Çocuğun cihazına inen sınırlar değişmedi:** Button 6 KB, tek ikon 1 KB, soru ekranı 55 KB, karakterin oynatıcısı 50 KB, marka başına token CSS'i 15 KB, fontlar 55 KB. Kütüphanenin tamamını hiçbir uygulama indirmez, kullanılmayan bileşen pakete girmez.

**Kitabın görselleri de aynı kurala uyar.** 120 bileşende hepsinin sınırı 24 MB'tı, yani bileşen başına 200 KB. Pay aynı kaldı (`apps/kitap/src/gorsel-siniri.ts`). Küçültme önce denendi: görseller zaten 48 renkli paletle yazılıyor. Rastgele 160 görselde öbür sıkıştırma ayarları yalnızca %0,5 kazandırdı. Rengi komşusuna çok yakın piksel komşusunun rengini alınca 28,6 MB 27,3 MB'a indi. Bir sayfa yalnızca kendi görsellerini indirir.
