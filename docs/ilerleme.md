# İlerleme

Yeni oturum buradan devam eder.

**Şu an:** Durma noktaları kalktı (kullanıcı, 23 Aralık 2026). Bütün sistem tek seferde yapılıyor, yapılamayanlar en sonda raporlanacak. İsteklerin tamamı ve sonuçları: [kabul listesi](kabul-listesi.md).

| İş | Durum |
|---|---|
| Kararlar | [13 kayıt](decisions/), hepsi onaylı |
| Token'lar: üç katman, açık ve koyu, iki kitle, yüksek kontrast | Bitti |
| Ortak çekirdek (`core`): prop tipleri, mantık, metinler | Bitti |
| İkonlar: 225 ikon, üretici ve denetleyici | Bitti, [ikonlar](ikonlar.md) |
| Çizimler ve fontlar | Bitti, [çizimler](cizimler.md) |
| Tofy'nin 16 hareketi, üç pati hareketi, 44 ses dosyası | Bitti, [0013](decisions/0013-tofy-oynatici.md) |
| 120 bileşen: web, native, test, belge | Bitti, [matris](bilesen-matrisi.md) |
| Storybook'un görünümü ve temel sayfaları | Bitti: 142 belge sayfası, denetimi `scripts/audit-docs.ts` |
| Altı örnek ekran | Bitti: `apps/docs/src/screens/` |
| Kitap sitesi ve GitHub Pages | Sürüyor |
| Yapay zekâ katmanı ve lint kuralları | Bitti: `AGENTS.md`, `DESIGN.md`, `llms.txt`, `packages/mcp-server`, `packages/lint` |
| Kurulabilir paketler | Bitti: `pnpm pack:all`, boş projede deneyen `pnpm test:install` |
| Kalite kapıları (`pnpm verify`) | Sürüyor: 20 adım kuruldu, görsel referanslar eksik |
| Android ve iOS simülatörü | Sürüyor, `native-kanit` dalında |
| Son denetim ve rapor | En sonda |

## Bir sonraki oturum için

- Bileşen nasıl yazılır: [yazım kılavuzu](bilesen-yazimi.md). Bir bileşeni denetleyen komut: `node scripts/check.ts Button`.
- Kurulum: `pnpm install && pnpm tokens`. Token çıktıları depoda durmaz, kurulumdan sonra üretilir.
- Kalite kapısı: `pnpm verify`. Tek adım için `pnpm verify --only lint,tip`, adımların listesi için `pnpm verify --list`.
- Adresler ve ortak sürüm tek yerde: `docs/yayin.json`.
- `node scripts/index.ts` dizin dosyalarını yeniler; bitmemiş bileşen dışa aktarılmaz.

## Bu ortamda denenemeyenler

- Gerçek telefon ve tablet, elle VoiceOver ve TalkBack.
- Orta seviye bir telefonda akıcılık ölçümü.
