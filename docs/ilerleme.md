# İlerleme

Yeni oturum buradan devam eder.

**Şu an:** Sistem bitti ve yayında. Durma noktaları kullanıcının isteğiyle kalktı (23 Aralık 2026). Ne istendi, nasıl denendi, sonuç ne: [kabul listesi](kabul-listesi.md). Yapılamayanlar ve elinizde bakılacaklar: [rapor](rapor.md).

| İş | Durum |
|---|---|
| Kararlar | [13 kayıt](decisions/), hepsi onaylı |
| Token'lar: üç katman, açık ve koyu, iki kitle, yüksek kontrast | Bitti |
| Ortak çekirdek (`core`): prop tipleri, mantık, metinler | Bitti |
| İkonlar: 225 ikon, üretici ve denetleyici | Bitti, [ikonlar](ikonlar.md) |
| Çizimler ve fontlar | Bitti, [çizimler](cizimler.md) |
| Tofy'nin 16 hareketi, üç pati hareketi, 44 ses dosyası | Bitti, [0013](decisions/0013-tofy-oynatici.md) |
| 120 bileşen: web, native, test, belge | Bitti, [matris](bilesen-matrisi.md) |
| Storybook'un görünümü ve temel sayfaları | Bitti: 143 belge sayfası, denetimi `scripts/audit-docs.ts` |
| Altı örnek ekran | Bitti: `apps/docs/src/screens/` |
| Kitap ve iki Storybook | Yayında, `main` dalına her gönderimde yenilenir |
| Yapay zekâ katmanı ve lint kuralları | Bitti: `AGENTS.md`, `DESIGN.md`, `llms.txt`, `packages/mcp-server`, `packages/lint` |
| Kurulabilir paketler | Yayında: GitHub'daki v1.0.0 sürümü. Boş projede deneyen komut `pnpm test:install` |
| Kalite kapıları (`pnpm verify`) | Bitti: 22 adım, GitHub'da her gönderimde koşar |
| Android emülatörü | 636 hikâye hatasız çizildi, 14 dokunma senaryosu geçti: [koşu](https://github.com/kscarfi-goaltesting/TofyGo-design-system/actions/runs/51675351325) |
| iPhone simülatörü | 636 hikâyenin 472'si çizildi, hepsi hatasız; 14 dokunma senaryosunun 9'u geçti. Düşen beşi düzeltildi, iPhone'da yeniden koşmadı; ayrıntı [raporda](rapor.md) |

## Bir sonraki oturum için

- Bileşen nasıl yazılır: [yazım kılavuzu](bilesen-yazimi.md). Bir bileşeni denetleyen komut: `node scripts/check.ts Button`.
- Kurulum: `pnpm install`. Üretilen dosyalar depoda durmaz, kurulum onları kendisi üretir. Markayı ya da tokenları değiştirince `pnpm marka`.
- Kalite kapısı: `pnpm verify`. Tek adım için `pnpm verify --only lint,tip`, adımların listesi için `pnpm verify --list`.
- Adresler ve ortak sürüm tek yerde: `docs/yayin.json`.
- `node scripts/index.ts` dizin dosyalarını yeniler; bitmemiş bileşen dışa aktarılmaz.
- Belge, prop ya da token değişince `node scripts/ai.ts` ve `node scripts/kitap.ts` koşulur. Kitabın görselleri `node apps/kitap/src/gorseller.ts` ile yeniden çekilir.
- Görünüş bilerek değişince görsel karşılaştırma düşer. Yeni referansı "Görsel referans" iş akışı alır.
- Kütüphanenin ve stillerin toplam sınırı bileşen sayısıyla büyür, bileşen başına pay büyümez ([0018](decisions/0018-boyut-butcesi.md)). Var olan bileşene giren kod, yerine bir şey kısalınca girer.
- Paketleri son kodla yenileyen iş akışı "Sürüm"dür, `yenile` seçeneğiyle başlatılır.

## Bu ortamda denenemeyenler

Gerçek telefon, elle ekran okuyucu, orta seviye telefonda akıcılık ve gerçek mikrofon. Tam liste ve adımlar [raporda](rapor.md).
