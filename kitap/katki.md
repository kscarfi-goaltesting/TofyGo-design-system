---
description: "Yeni bir ize yer var. Önce var olana bakın, sonra ekleyin."
icon: code-branch
tone: record
keywords:
  - "yeni bileşen"
  - "commit"
  - "pull request"
---

# Katkı

[Bu sayfayı Storybook'ta açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/katki--belge)

## Eklemeden önce üç soru

1. Var olan bir bileşen bir prop ile bunu yapabilir mi?
2. En az iki ekranda gerekiyor mu? Tek ekranlık parça uygulamada kalır.
3. Çocuğun işini kolaylaştırıyor mu, yoksa yalnızca süslüyor mu?

## Yeni bileşen, yedi adım

<figure><img src=".gitbook/assets/sema/katki/yol.svg" alt="Yedi adım: matris, tip, token, kod, belge, denetim, göz"></figure>

{% stepper %}
{% step %}

### Matrise yazın

Adını, kitlesini ve grubunu `docs/bilesen-matrisi.json` dosyasına ekleyin.

{% endstep %}

{% step %}

### Tipini yazın

Prop tipi `packages/core/src/components` içinde bir kez yazılır. İki kütüphane de onu okur.

{% endstep %}

{% step %}

### Token’ını açın

Kendi dosyasını `packages/tokens/tokens/component` içine koyun, `pnpm marka` çalıştırın.

{% endstep %}

{% step %}

### İki platformu birlikte yazın

Prop adları ve varsayılanlar aynı olur.

{% endstep %}

{% step %}

### Belgesini ekleyin

Hikâye, belge, doğru ve yanlış örneği `apps/docs/src/components` içindedir. Bu kitabın sayfası oradan üretilir.

{% endstep %}

{% step %}

### Denetleyin

```bash
node scripts/check.ts BileşenAdı
```

Tip, test, erişilebilirlik ve taşma birlikte denetlenir.

{% endstep %}

{% step %}

### Gözünüzle bakın

Açık, koyu, 390 px ve 1280 px. Testten geçmek yetmez.

{% endstep %}
{% endstepper %}

## Komutlar

| Komut | Ne yapar |
| --- | --- |
| `pnpm install` | Depoyu ilk indirince: bağımlılıkları kurar, markanın çıktılarını üretir |
| `pnpm storybook` | Bileşenleri yerelde açar |
| `pnpm storybook:native` | React Native bileşenlerinin tarayıcı önizlemesini açar |
| `pnpm marka` | Marka ya da token değişince CSS, TypeScript, native ve Figma dosyalarını, çizimleri ve sesleri yeniden üretir |
| `pnpm kitap` | Bu kitabın üretilen sayfalarını yazar ve siteyi derler |
| `pnpm verify` | Bütün kalite kapılarını koşar. Göndermeden önce yeşil olmalı |

## Bu kitabı değiştirmek

- Bileşen sayfaları üretilir. Metni düzeltmek için `X.doc.ts` dosyasını değiştirin.
- Öteki sayfalar `kitap/` klasöründe düz Markdown’dır. Doğrudan düzeltin.
- Bir sayfanın üretilip üretilmediği dosyanın başındaki `uretildi` satırında yazar.
- Yeni hikâyenin kapağı önizleme açıkken çekilir: `node apps/kitap/src/gorseller.ts button --eksik --onizleme`.
- Yeni bileşenin duvardaki kesimini `node scripts/kitap.ts --check` ölçer ve yazar. O satırı `apps/kitap/src/kesimler.ts` dosyasına ekleyin.

## Göndermek

- Bir bileşen tek commit: kod, test, hikâye ve belge birlikte.
- Yaşanan her hata `docs/build-log.md` dosyasına nedeniyle yazılır.
- Kalıcı kararlar `docs/decisions` klasörüne kısa bir kayıtla eklenir.
