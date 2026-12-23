# İlerleme

Yeni oturum buradan devam eder.

**Şu an: DUR 1.** Faz 0 bitti. Üç sorunun yanıtı ve kararların onayı bekleniyor. Onay gelmeden Faz 1 kodu yazılmaz.

## Bekleyen yanıtlar

| Soru | Önerim | Ayrıntı |
|---|---|---|
| Mağazadaki uygulama sürecek mi? Expo mu, düz React Native mi, hangi sürümde? | Baştan yazılacaksa Expo 58 | [0005](decisions/0005-native-teknoloji-ve-kanit.md) |
| Paketler nereye, hangi adla? | GitHub Packages, `@tofygo/...` | [0010](decisions/0010-yayin-ve-paket-adi.md) |
| Native bileşenler nerede denenecek? | GitHub Actions | [0005](decisions/0005-native-teknoloji-ve-kanit.md) |

İlk yanıt Faz 1'den önce gerekir. Üçüncüsü DUR 2'den, ikincisi yayından önce.

Kararlar içinde en yakın seçim [0004](decisions/0004-web-davranis-katmani.md): React Aria ya da Radix. Faz 1 onu beklemez, Faz 3 bekler.

## Faz 0

| İş | Sonuç |
|---|---|
| Depo, erişim, `CLAUDE.md` | Bitti |
| Bileşen matrisi | [115 bileşen](bilesen-matrisi.md), görev dosyasıyla birebir |
| Duolingo karşılaştırması | [Bitti](benchmark-duolingo.md) |
| Radix ve React Aria ölçümü | [0004](decisions/0004-web-davranis-katmani.md): öneri React Aria, sınır 180 KB. Radix dersen 120 KB |
| Karar kayıtları | [12 kayıt](decisions/), hepsi onayını ya da yanıtını bekliyor |
| Hata günlüğü | [build-log](build-log.md) |
| Okuma notları | [Marka çelişkileri](arastirma/marka.md), [Leeward dersleri](arastirma/leeward.md), [paket sürümleri](arastirma/surumler.md) |

## Onaydan sonra: Faz 1

Dikey dilim. Token çekirdeği, 13 bileşen, web ve native, açık ve koyu; bir tam belge sayfası ve bir soru ekranı. Sonunda DUR 2.

Görev dosyası sekiz bileşen sayıyor. Bunlar Heading, Text, Icon, Stack ve Spinner olmadan kurulamadığı için sayı 13 oldu. Soru ekranının şık grubu, başlığı ve dinle butonu geçici koddur; bileşenleri Faz 4'te gelir.

## Henüz denenmeyenler

- Native: burada simülatör açılmıyor.
- Safari ve Firefox.
- Gerçek ekran okuyucu ve gerçek telefonda dokunma.
- Yeni renk tonlarının ve koyu modun ekrandaki görünüşü.
