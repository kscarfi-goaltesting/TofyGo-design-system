# Dosyalar nereden geldi

Marka dosyaları elle çizilmedi ve elle değiştirilmedi. Hepsi marka deposunun tek bir commit'inden okundu.

**Marka deposu:** `goal-testing-development/tofygo-branding-website`, dal `ogretim-cizimi`, commit `6942ec9` (23 Aralık 2026).

| Ne | Kaynaktaki yeri | Burada | Nasıl alındı |
|---|---|---|---|
| Renk ve ölçü değerleri | `site/kit/degerler/TofyGo-degerler.json` | [`brands/tofygo/tokens/source.json`](../brands/tofygo/tokens/source.json) | Değerlerin kopyası. Ham token’lar bununla karşılaştırılır |
| Logo, damga, sahne, kelime, komşu, desen | `site/kit/` | `brands/tofygo/pictures`, `logo`, `character/pose`, `app-icon`, `emblem` | Dosya küçültüldü, görüntü ölçülerek karşılaştırıldı. Her dosyanın kaynağı, özeti ve farkı: [`sources.json`](../brands/tofygo/sources.json) |
| Tofy'nin iskeleti ve 16 hareketi | `kaynak/src/rig/` | [`brands/tofygo/tools/motion/rig`](../brands/tofygo/tools/motion/rig/README.md) | Birebir kopya. Lottie ve canlı SVG dosyaları bundan üretilir |
| Sesler | `site/kit/ses/` | `brands/tofygo/sounds` | Birebir kopya |
| TofyGo'nun 19 ikonu | `site/kit/ikon/` | `brands/tofygo/icons` | Çizim aynı; 18'inin rengi token'a bağlandı |
| Baloo 2, Atkinson Hyperlegible Next | `site/kit/font/` | `brands/tofygo/fonts` | Yalnızca harf sayısı azaltıldı |

**Dışarıdan gelenler**

| Ne | Kaynak | Lisans |
|---|---|---|
| Genel ikonlar | Solar Icon Set, 480 Design; `@iconify-json/solar` paketinden | CC BY 4.0, [ayrıntı](../packages/icons/LICENSE-THIRD-PARTY.md) |
| İki font | Baloo 2 ve Atkinson Hyperlegible Next | SIL Open Font License 1.1, [ayrıntı](../brands/tofygo/LICENSE-THIRD-PARTY.md) |
| Leeward | `kscarfi/leeward-design-system` | Yalnızca yapısı incelendi. Dosya, renk, font ya da çizim alınmadı |

Bu deponun herkese açık olması marka çizimlerine kullanım izni vermez.
