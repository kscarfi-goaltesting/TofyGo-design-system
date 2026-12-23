# Tofy'nin iskeleti

Marka deposundaki `kaynak/src/rig/` klasöründen alındı (dal `ogretim-cizimi`, commit `6942ec9`). **Değiştirilmez.** Tofy'nin oranı, rengi ve hareketleri buradan gelir.

| Dosya | İçinde ne var |
|---|---|
| `rig.mjs` | Tofy'nin ölçüleri, önden ve yandan çizimi, renkleri |
| `anim.mjs` | Markanın dört eğrisi, yumuşak ikincil hareket, pati izi |
| `clips.mjs` | 16 hareketin tarifi |
| `ekler.mjs` | İz, mürekkep damlası, konfeti ve ışın gibi ekler |

`pnpm --filter @tofygo/motion generate` bu iskeletten bütün dosyaları yeniden üretir. Marka iskeleti değişirse dört dosya yeniden kopyalanır ve komut bir kez çalışır.
