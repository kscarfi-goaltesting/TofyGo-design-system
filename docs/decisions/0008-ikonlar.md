# 0008. İkonlar

**Durum:** Öneri, DUR 1 onayı bekliyor · 23 Aralık 2026

## Karar

- Genel ikonlar Solar'ın yalnızca **Bold** stilinden gelir. Kaynak `@iconify-json/solar`, lisans CC BY 4.0. 480 Design `LICENSE-THIRD-PARTY.md` içinde anılır.
- Beceriler, oyunlar, pasaport ve mürekkep TofyGo'nun kendi 19 ikonunu kullanır. Solar karşılığıyla değiştirilmez.
- Bütün set alınmaz. Yaklaşık 150 ikonla başlanır, yenisi tek komutla eklenir.
- `solar-icon-set` paketi kullanılmaz: lisansı GPL-3.0.
- Her ikon ayrı bir bileşendir ve kendisi verilir: `icon={ListenIcon}`. `icon="listen"` gibi adla çağırma yoktur.

## Neden

Marka ince çizgi ikonu yasaklıyor. Linear, Outline ve Broken stilleri bu kurala takılır; Bold dolu leke olduğu için takılmaz.

**Neden adla çağrılmıyor:** Leeward'da ikon adla seçiliyor. Bu yüzden yalnızca `Button` alan uygulamaya bütün ikonlar geliyor: 62,8 KB (gzip). Aynı buton, modüller ayrı derlenip çizimler çıkarılınca 1,3 KB. Her ikon ayrı bileşen olunca pakete yalnızca kullanılan çizim girer. Native'de de aynı yazılır.

## Dikkat

- TofyGo ikonlarının SVG'leri rengi sabit taşıyor (`#3A2462`). Pakete girerken `currentColor` olur; çizim değişmez.
- Marka ızgarası 96 birim, Solar'ınki 24. Marka kuralı (kenar payı 8, iç boşluk en az 6) 24'lük ızgarada 2 ve 1,5 birime denk gelir. İki kural çelişmiyor.
- İki setin ağırlığı Faz 2'de yan yana basılıp ölçülür. Fark görünürse düzeltme önerilir.
- Çocuk ekranında kilit simgesi kullanılmaz.
