# Aile C1: QRCode, Timestamp, Timeline

Örnek bileşenler: `ReportBars`, `DescriptionList`, `ActivityRow`, `VisitedDays` (veri), `Text` (Timestamp onun üstüne kurulur), `Skeleton` (boş hâl), `Stepper` (dikey çizgi ve nokta).

## QRCode (yalnız yetişkin)
- `qrCode(value, level)` ve `qrPath(code, { skipCorners: true })` (`packages/core/src/logic/qr.ts`; testte jsqr ile geri okunuyor). Kod tek `path`; üç köşe karesi ayrı çizilir: dış köşesi yuvarlak, içi dolu yuvarlak kare (markanın yumuşaklığı). Yuvarlaklık okunmayı bozmamalı: kendi testinde çizdiğin SVG'yi PNG'ye çevirip `jsqr` ile OKU (web testinde canvas'a çiz; üç boy, iki seviye, açık ve koyu tema).
- Zemin her temada beyaz, kod Night Train eşdeğeri anlamsal renk (`token`: qr-code.fill / qr-code.ink; ikisi de temayla DEĞİŞMEZ, kontrast.json'a çift ekle). Çevresinde en az 4 modül boşluk (standart), kartın köşesi yuvarlak.
- `size` 128/192/256; dar kapta `max-inline-size: 100%`, kare kalır. Modül kenarları bulanıklaşmasın: `shape-rendering: crispEdges` köşelerin yuvarlağını bozar; modülleri `crispEdges`, köşeleri normal çiz.
- `caption`: kodun altında, büyük ve aralıklı, seçilebilir yazı (elle yazılacak). Yanına `CopyButton` konacağı belgede örnek olarak (`<Stack>`), bileşenin içinde değil.
- `role="img"` + `label`. Sığmayan uzun değer: `messages.tooLong` satırı, geliştirme uyarısı; boş değer: yer tutucu, hiçbir zaman bozuk kod yok.
- Hareket yok.

## Timestamp (yalnız yetişkin)
- `instantOf`, `relativeTime`, `useNow(live)` (`packages/core/src/logic/relative-time.ts`), `useFormat`/`Intl` ne kullanılıyorsa. Web `<time dateTime={ISO} title={tam tarih}>`; ekran okuyucuya tam tarih `ds-hidden` ile değil, `title` + `aria-label` çelişmeden: görünen yazı okunur, tam tarih açıklama olarak. Üzerine gelince görünen bilgi tek yol olmasın: `format="full"` belgede anlatılır.
- Sunucuda çizim: ilk çizimde göreli zaman sunucu ile tarayıcıda farklı çıkarsa hidrasyon uyarısı verir. Çözümü yaz ve test et (sunucuda tarih, tarayıcıda göreliye geçiş ya da `suppressHydrationWarning` + ilk etkide tazeleme).
- Kendisi tazelenir (`useNow`): görünür değilken durur, dakikada bir. 
- `size`, `tone` Text'inki. Native `Text`.
- Geçersiz değer: boş metin + geliştirme uyarısı, asla "Invalid Date".

## Timeline (yalnız yetişkin)
- `ol`; aynı günün olayları tek gün başlığı altında (`Heading` değil, küçük kalın yazı; ekran okuyucuda grup adı). Solda dikey yol: nokta (ikon varsa ikonlu daire, yoksa küçük dolu nokta) ve noktalar arasında 2 px'lik düz bağ (token). Son olayda bağ biter. Saat `Timestamp format="time"`.
- Ton: `MessageTone` (danger yalnız yetişkinde ve ikon ister). Renk tek başına anlam taşımaz: ikon + yazı.
- `sm`: tek satır (saat solda ya da sağda), `md`: başlık + açıklama. Dar kapta saat başlığın altına iner.
- `empty`: ilk olay gelmeden önce sakin bir cümle (karakter yok, yetişkin ekranı).
- Yazıyla verilen `at` ("Week 1") olduğu gibi yazılır, gün başlığı olmaz.
- Hareket yok; yeni olay gelince yalnız o satır belirir (`ds-rise` + `ds-fade`), ötekiler zıplamaz.
