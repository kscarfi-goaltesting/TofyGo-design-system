# İlerleme

Yeni oturum buradan devam eder.

**Şu an: DUR 1.** Faz 0 bitti. Üç sorunun yanıtı ve kararların onayı bekleniyor. Onay gelmeden Faz 1 kodu yazılmaz.

## Bekleyen yanıtlar

| Soru | Önerim | Ayrıntı |
|---|---|---|
| Uygulama Expo mu, düz React Native mi, hangi sürümde? | Uygulama yoksa Expo 58 | [0005](decisions/0005-native-teknoloji-ve-kanit.md) |
| Paketler nereye, hangi adla? | GitHub Packages, `@tofygo/...` | [0010](decisions/0010-yayin-ve-paket-adi.md) |
| Native bileşenler nerede denenecek? | GitHub Actions | [0005](decisions/0005-native-teknoloji-ve-kanit.md) |

## Faz 0

| İş | Sonuç |
|---|---|
| Depo, erişim, `CLAUDE.md` | Bitti |
| Bileşen matrisi | [115 bileşen](bilesen-matrisi.md), görev dosyasıyla birebir |
| Duolingo karşılaştırması | [Bitti](benchmark-duolingo.md) |
| Radix ve React Aria ölçümü | [0004](decisions/0004-web-davranis-katmani.md) |
| Karar kayıtları | [12 kayıt](decisions/), hepsi öneri |
| Hata günlüğü | [build-log](build-log.md) |

## Onaydan sonra: Faz 1

Dikey dilim. Token çekirdeği, 13 bileşen, web ve native, açık ve koyu; bir tam belge sayfası ve bir soru ekranı. Sonunda DUR 2.

## Henüz denenmeyenler

- Native: burada benzetici açılmıyor.
- Safari ve Firefox.
- Gerçek ekran okuyucu.
- Yeni renk tonlarının ve koyu modun ekrandaki görünüşü.
