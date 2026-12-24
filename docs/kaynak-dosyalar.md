# Dosyalar nereden geldi

Marka dosyaları elle çizilmedi ve elle değiştirilmedi. Hepsi marka deposunun tek bir commit'inden okundu.

**Marka deposu:** `goal-testing-development/tofygo-branding-website`, dal `ogretim-cizimi`, commit `6942ec9` (23 Aralık 2026).

| Ne | Kaynaktaki yeri | Burada | Nasıl alındı |
|---|---|---|---|
| Renk ve ölçü değerleri | `site/kit/degerler/TofyGo-degerler.json` | [`packages/tokens/tokens/brand-source.json`](../packages/tokens/tokens/brand-source.json) | Değerlerin kopyası. Ham token’lar bununla karşılaştırılır |
| Logo, damga, sahne, kelime, komşu, desen | `site/kit/` | `packages/art/assets` | Dosya küçültüldü, görüntü ölçülerek karşılaştırıldı. Her dosyanın kaynağı, özeti ve farkı: [`sources.json`](../packages/art/sources.json) |
| Tofy'nin iskeleti ve 16 hareketi | `kaynak/src/rig/` | [`packages/motion/rig`](../packages/motion/rig/README.md) | Birebir kopya. Lottie ve canlı SVG dosyaları bundan üretilir |
| Sesler | `site/kit/ses/` | `packages/motion/assets/sound` | Birebir kopya |
| TofyGo'nun 19 ikonu | `site/kit/ikon/` | `packages/icons/source/tofygo` | Çizim aynı; 18'inin rengi token'a bağlandı |
| Baloo 2, Atkinson Hyperlegible Next | `site/kit/font/` | `packages/art/assets/font` | Yalnızca harf sayısı azaltıldı |

**Dışarıdan gelenler**

| Ne | Kaynak | Lisans |
|---|---|---|
| Genel ikonlar | Solar Icon Set, 480 Design; `@iconify-json/solar` paketinden | CC BY 4.0, [ayrıntı](../packages/icons/LICENSE-THIRD-PARTY.md) |
| İki font | Baloo 2 ve Atkinson Hyperlegible Next | SIL Open Font License 1.1, [ayrıntı](../packages/art/LICENSE-THIRD-PARTY.md) |
| Leeward | `kscarfi/leeward-design-system` | Yalnızca yapısı incelendi. Dosya, renk, font ya da çizim alınmadı |

Bu deponun herkese açık olması marka çizimlerine kullanım izni vermez.
