# Tofy'nin iskeleti

Marka deposundaki `kaynak/src/rig/` klasöründen alındı (dal `ogretim-cizimi`, commit `6942ec9`). **Değiştirilmez.** Tofy'nin oranı, rengi ve hareketleri buradan gelir.

| Dosya | İçinde ne var |
|---|---|
| `rig.mjs` | Tofy'nin ölçüleri, önden ve yandan çizimi, renkleri |
| `anim.mjs` | Markanın dört eğrisi, yumuşak ikincil hareket, pati izi |
| `clips.mjs` | 16 hareketin tarifi |
| `ekler.mjs` | İz, mürekkep damlası, konfeti ve ışın gibi ekler |

`pnpm --filter @brand/tofygo-tools generate:motion` bu iskeletten markanın hareket dosyalarını yeniden üretir, ardından `pnpm marka` paketin dosyalarını yazar. Marka iskeleti değişirse dört dosya yeniden kopyalanır ve iki komut bir kez çalışır.
