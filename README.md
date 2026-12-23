# TofyGo Design System

TofyGo'nun tasarım sistemi: tek token kaynağı, React ve React Native için aynı adlarla iki bileşen kütüphanesi, tek Storybook ve Tofy'nin hareketleri.

**Durum:** Faz 0 (keşif) bitti, DUR 1 onayı bekleniyor. Henüz kurulacak bir paket yok.

## Nereden başlamalı

| Aradığın | Yer |
|---|---|
| Nerede kaldık, sırada ne var | [docs/ilerleme.md](docs/ilerleme.md) |
| Alınan kararlar ve nedenleri | [docs/decisions/](docs/decisions/) |
| 115 bileşen: platform, kitle, boy, durum, hareket | [docs/bilesen-matrisi.md](docs/bilesen-matrisi.md) |
| Duolingo'dan öğrendiklerimiz ve almadıklarımız | [docs/benchmark-duolingo.md](docs/benchmark-duolingo.md) |
| Görevin tamamı | [docs/BRIEF.md](docs/BRIEF.md) |
| Kuralların özeti | [CLAUDE.md](CLAUDE.md) |

## Komutlar

Bileşen matrisini JSON'dan üretir ve görev dosyasıyla karşılaştırır:

```bash
node scripts/matris.mjs
```

Renk kararındaki sayıları yeniden hesaplar:

```bash
node docs/olcumler/renk.mjs
```

İç içe tema denemesini yeniden koşturur (Playwright ve Chromium ister, yaklaşık 15 saniye):

```bash
node docs/olcumler/ic-ice-mod.mjs
```

Şık grubunun klavye denemesini yeniden koşturur (Playwright ve Chromium ister, birkaç saniye):

```bash
node docs/olcumler/sik-klavyesi.mjs
```

Radix ve React Aria ölçümünü yeniden koşturur (Playwright ister, yaklaşık yedi dakika; ayrıntı [kendi belgesinde](docs/olcumler/davranis-katmani/README.md)):

```bash
cd docs/olcumler/davranis-katmani && npm ci && NODE_PATH=$(npm root -g) npm run olc
```

Bu depo özeldir. Paketler onaysız yayınlanmaz.
