# 0025. Deponun yeni adresi

**Durum:** Geçerli (30 Aralık 2026). Kararı kullanıcı verdi: "Adresleri çevir".

## Karar

Depo `kscarfi-goaltesting` hesabından `kscarfi` hesabına aktarıldı. Bütün bağlantılar yeni adresi gösterir.

- Depo: `https://github.com/kscarfi/TofyGo-design-system`
- Site: `https://kscarfi.github.io/TofyGo-design-system`
- Tek kaynak `docs/yayin.json` dosyasıdır. README, kitap, Storybook, `llms.txt` ve Figma notları adresi oradan alır.

## Neden

GitHub aktarımdan sonra depo ve sürüm bağlantılarını yönlendirir, GitHub Pages adresini yönlendirmez. Eski site adresini gösteren bağlantı bir gün kırılabilir.

## Bilinen sonuç

3.0.1 paketlerinin içindeki belge bağlantıları eski adresi gösterir. Yayımlanmış paket değiştirilmez, sıradaki sürüm yenisini taşır.
