# Öneriler

Görsel ve deneyim önerileri. Hepsi burada çalışır. 32 önerinin 23'ü seçildi ve ana sisteme girdi, sayfada “Sistemde” etiketiyle durur.

Canlı sayfa: https://kscarfi-goaltesting.github.io/TofyGo-design-system/oneriler/

| Yer | İçinde ne var |
| --- | --- |
| `src/damga`, `src/sokak`, `src/ezgi` | Üç büyük fikir |
| `src/oneri/` | Öbür öneriler, her biri kendi klasöründe |
| `src/sayfa/` | Numaralı liste, puanlar, ödüllü örneklerle karşılaştırma |
| `yayin/` | Derlenmiş sayfa. Site yayımlanırken `/oneriler/` klasörüne kopyalanır |

Kendi bilgisayarında açmak için depo kökünde `pnpm install` ve `pnpm build` yeter. Sonra bu klasörde:

```bash
npm run dev
```

Bir şeyi değiştirdikten sonra `npm run build` sayfayı `yayin/` içine yeniden derler. Bu dalı gönderip `main` dalında "Denetim ve yayın" iş akışını başlatınca canlı sayfa da yenilenir.

Seçilen öneri ana sisteme kendi commit'iyle, iki platformda ve testleriyle eklenir. Buradaki kod o işin taslağıdır.
