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

| Ölçü | Pay | 117 bileşende |
|---|---|---|
| Kütüphanenin tamamı | Bileşen başına 1,63 KB | 190,7 KB |
| Bütün stiller, token'lar dahil | Bileşen başına 0,43 KB | 50,3 KB |

Paylar eski sınırların 117'ye bölünmüş hâlidir. Yeni bileşen kendi payını getirir. Var olan bileşen büyürse sınır yine düşer.

**Çocuğun cihazına inen sınırlar değişmedi:** Button 6 KB, tek ikon 1 KB, soru ekranı 55 KB, karakterin oynatıcısı 50 KB, marka başına token CSS'i 15 KB, fontlar 55 KB. Kütüphanenin tamamını hiçbir uygulama indirmez, kullanılmayan bileşen pakete girmez.

**Kitabın görselleri de aynı kurala uyar.** 120 bileşende hepsinin sınırı 24 MB'tı, yani bileşen başına 200 KB. Pay aynı kaldı (`apps/kitap/src/gorsel-siniri.ts`). Küçültme önce denendi: görseller zaten 48 renkli paletle yazılıyor. Rastgele 160 görselde öbür sıkıştırma ayarları yalnızca %0,5 kazandırdı. Bir sayfa yalnızca kendi görsellerini indirir.
